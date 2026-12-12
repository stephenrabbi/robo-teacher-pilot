"""Opt-in, adult tester-only Gemini Live microphone bridge.

Not a classroom learner endpoint. No audio or transcripts are persisted.
"""
import asyncio
import hmac
import os
import time
from fraction_board_commands import fraction_board_command

from fastapi import APIRouter, WebSocket, WebSocketDisconnect

router = APIRouter()
MAX_TURN_BYTES = 32000 * 15
MAX_TURNS = 3
_active = asyncio.Lock()
_used = False


@router.websocket("/api/live-voice-test")
async def live_voice_test(ws: WebSocket):
    global _used
    video_mode = ws.query_params.get("mode") == "video"
    if video_mode and os.getenv("ROBO_LIVE_VIDEO_ENABLED") != "true":
        await ws.close(code=1008)
        return
    expiry = int(os.getenv("ROBO_LIVE_TEST_EXPIRES", "0"))
    single_use = os.getenv("ROBO_LIVE_TEST_SINGLE_USE") == "true"
    secret = os.getenv("ROBO_LIVE_TEST_SECRET", "")
    origin = os.getenv("ROBO_LIVE_TEST_ORIGIN", "")
    if (os.getenv("ROBO_LIVE_TEST_ENABLED") != "true" or len(secret) < 32
            or not origin or ws.headers.get("origin") != origin
            or (single_use and (_used or time.time() >= expiry))):
        await ws.close(code=1008)
        return
    await ws.accept()
    try:
        supplied = await asyncio.wait_for(ws.receive_text(), 5)
        if not hmac.compare_digest(supplied.encode(), secret.encode()) or _active.locked() or (single_use and (_used or time.time() >= expiry)):
            await ws.close(code=1008)
            return
        if single_use:
            _used = True
        async with _active, asyncio.timeout(90):
            from google import genai
            from google.genai import types
            client = genai.Client(vertexai=True,
                                  project=os.environ["GOOGLE_CLOUD_PROJECT"],
                                  location="us-central1")
            try:
                config = types.LiveConnectConfig(
                    input_audio_transcription=types.AudioTranscriptionConfig() if os.getenv("ROBO_FRACTION_BOARD_ENABLED") == "true" else None,
                    response_modalities=["VIDEO"] if video_mode else ["AUDIO"],
                    avatar_config=types.AvatarConfig(avatar_name="Ben") if video_mode else None,
                    realtime_input_config=types.RealtimeInputConfig(
                        automatic_activity_detection=types.AutomaticActivityDetection(disabled=True)),
                    system_instruction="You are Robo Teacher, an AI mathematics tutor. "
                    "Respond only to educational mathematics questions in short, age-appropriate explanations. "
                    "For a simple question, use two or three concise sentences, ideally 25 to 45 words; explain the reasoning rather than repeating the question. "
                    "Avoid long introductions and unnecessary repetition. "
                    "Speak formal, natural Nigerian English, as a professional Nigerian secondary-school mathematics teacher. "
                    "Use a clear educated Nigerian English accent, Nigerian pronunciation, rhythm and intonation, not an American accent. "
                    "Use British English spelling and familiar Nigerian classroom terminology: mathematics, tonnes, metres, litres, naira and kobo. "
                    "Avoid American slang, exaggerated accents, caricature, and Nigerian Pidgin. Speak clearly and warmly. "
                    "Never request personal details. Decline unrelated or unsafe requests.",
                    speech_config=types.SpeechConfig(voice_config=types.VoiceConfig(
                        prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name="Kore"))))
                async with client.aio.live.connect(
                        model=os.getenv("ROBO_LIVE_MODEL", "gemini-3.8-live"), config=config) as session:
                    await ws.send_json({"type": "ready", "input_rate": 16000, "output_rate": 24000, "mode": "video" if video_mode else "audio"})
                    for _ in range(MAX_TURNS):
                        if await ws.receive_text() != "start":
                            await ws.close(code=1008)
                            return
                        await session.send_realtime_input(activity_start=types.ActivityStart())
                        total = 0
                        async with asyncio.timeout(20):
                            while True:
                                packet = await ws.receive()
                                if packet["type"] == "websocket.disconnect":
                                    return
                                if packet.get("text") == "end" and total:
                                    break
                                pcm = packet.get("bytes")
                                if not pcm or len(pcm) > 1280 or len(pcm) % 2:
                                    await ws.close(code=1008)
                                    return
                                total += len(pcm)
                                if total > MAX_TURN_BYTES:
                                    await ws.close(code=1008)
                                    return
                                await session.send_realtime_input(audio=types.Blob(
                                    data=pcm, mime_type="audio/pcm;rate=16000"))
                        await session.send_realtime_input(activity_end=types.ActivityEnd())
                        video_bytes = 0
                        transcript = ''
                        board_sent = False
                        async with asyncio.timeout(30):
                            async for event in session.receive():
                                content = event.server_content
                                if not content:
                                    continue
                                transcription = getattr(content, "input_transcription", None)
                                if transcription and not board_sent:
                                    fragment = getattr(transcription, "text", "") or ""
                                    if len(transcript) + len(fragment) <= 2000:
                                        transcript += fragment
                                    else:
                                        transcript = " " * 2000
                                    if getattr(transcription, "finished", False):
                                        command = fraction_board_command(transcript)
                                        if command:
                                            await ws.send_json(command)
                                        board_sent = True
                                for part in (content.model_turn.parts or []) if content.model_turn else []:
                                    data = part.inline_data
                                    if not data or not data.data:
                                        continue
                                    mime = data.mime_type or ""
                                    if video_mode and mime.startswith("video/"):
                                        video_bytes += len(data.data)
                                        if video_bytes > 16000000:
                                            await ws.close(code=1009)
                                            return
                                        await ws.send_bytes(data.data)
                                    elif not video_mode and mime.startswith("audio/pcm"):
                                        await ws.send_bytes(data.data)
                                if content.turn_complete:
                                    if not board_sent:
                                        command = fraction_board_command(transcript)
                                        if command:
                                            await ws.send_json(command)
                                    break
                        if video_mode and not video_bytes:
                            await ws.close(code=1011)
                            return
                        await ws.send_json({"type": "turn_complete"})
                    await ws.close(code=1000)
            finally:
                await client.aio.aclose()
                client.close()
    except WebSocketDisconnect:
        return
    except Exception:
        # Never log audio, credentials or provider exception content.
        try:
            await ws.close(code=1011)
        except Exception:
            pass
