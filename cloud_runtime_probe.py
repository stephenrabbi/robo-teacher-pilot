"""Isolated Render smoke test: no learner endpoints and no request-triggered AI calls."""
import logging
import os
import re
import struct
import zlib
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from google.genai import types
from cloud_ai_provider import create_ai_client, stream_cloud_speech

logger = logging.getLogger('robo-cloud-probe')


def triangle_image():
    """Generate a synthetic triangle PNG without files or extra dependencies."""
    size = 96
    pixels = [bytearray([255] * size) for _ in range(size)]
    for y in range(16, 81):
        left = 48 - (y - 16) // 2
        right = 48 + (y - 16) // 2
        for x in (left, left + 1, right - 1, right):
            pixels[y][x] = 0
    pixels[80][16:81] = bytes(65)
    def chunk(kind, data):
        return struct.pack('!I', len(data)) + kind + data + struct.pack('!I', zlib.crc32(kind + data))
    return (b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('!2I5B', size, size, 8, 0, 0, 0, 0))
            + chunk(b'IDAT', zlib.compress(b''.join(b'\0' + row for row in pixels))) + chunk(b'IEND', b''))


def run_extended_probe():
    """Exercise real tutoring entry points with synthetic content only."""
    import tutor
    result = {}
    checks = {
        'image_question': lambda: tutor.get_tutor_image_reply(
            'TEST-CLOUD-MEDIA', triangle_image(), 'image/png',
            'How many sides does the shape have?')[0],
        'audio_question': lambda: tutor.get_tutor_audio_reply(
            'TEST-CLOUD-MEDIA', tutor.generate_tutor_speech('What is two plus three?'), 'audio/wav')[0],
    }
    for name, action in checks.items():
        try:
            answer = action()
            expected = r'\b(3|three)\b' if name == 'image_question' else r'\b(5|five)\b'
            result[name] = bool(re.search(expected, answer, re.I))
        except Exception as exc:
            result[name] = {'error_type': type(exc).__name__}
    for language in ('Yoruba', 'Igbo', 'Hausa'):
        try:
            answer = tutor.translate_tutor_text('Add the numbers: 2 + 3 = 5.', language)
            result['translation_' + language.lower()] = bool(answer.strip() and '2 + 3 = 5' in answer)
        except Exception as exc:
            result['translation_' + language.lower()] = {'error_type': type(exc).__name__}
    return result


def run_classroom_probe():
    """Call classroom HTTP routes locally; never publish learner endpoints."""
    from fastapi.testclient import TestClient
    from classroom_api import router
    import tutor
    classroom = FastAPI()
    classroom.include_router(router)
    result = {}
    with TestClient(classroom) as http:
        session = http.post('/api/classroom/session', json={
            'nickname': 'SyntheticCloudQA', 'class_level': 'JSS2'})
        session.raise_for_status()
        token = session.json()['session_token']
        result['session'] = True
        for name, message in (
            ('question', 'Explain why equivalent fractions represent the same amount.'),
            ('follow_up', 'Use a different example to explain that same idea.')):
            response = http.post('/api/classroom/chat', json={
                'session_token': token, 'message': message, 'language': 'English'})
            reply = response.json().get('reply', '')
            result[name] = bool(response.status_code == 200 and reply.strip()
                and reply not in (tutor.TECHNICAL_FALLBACK_RESPONSE, tutor.RATE_LIMIT_RESPONSE,
                                  tutor.ESCALATION_RESPONSE))
        voice = http.post('/api/classroom/speech', json={
            'session_token': token, 'text': 'Two plus three equals five.', 'language': 'English'})
        result['read_aloud'] = bool(voice.status_code == 200 and voice.content
            and voice.headers.get('x-audio-sample-rate') == '24000'
            and 'audio/l16' in voice.headers.get('content-type', ''))
        result['reject_invalid_session'] = http.post('/api/classroom/speech', json={
            'session_token': 'invalid-synthetic-token-value', 'text': 'Do not generate audio.'}).status_code == 401
    return result


def run_probe():
    if os.getenv('ROBO_CLOUD_PROBE_ENABLED') != 'true':
        return {'status': 'disabled'}
    credential_path = os.getenv('GOOGLE_APPLICATION_CREDENTIALS', '')
    if not credential_path or not Path(credential_path).is_file():
        return {'status': 'waiting_for_secret'}
    client = create_ai_client()
    try:
        text = client.models.generate_content(
            model=os.environ['GEMINI_MODEL'],
            contents='Reply with only READY.',
            config=types.GenerateContentConfig(max_output_tokens=128,
                thinking_config=types.ThinkingConfig(thinking_budget=0)))
        if not text.text or not text.text.strip():
            raise ValueError('empty text')
        voice_config = types.GenerateContentConfig(response_modalities=['AUDIO'],
            speech_config=types.SpeechConfig(voice_config=types.VoiceConfig(
                prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name='Kore'))))
        stable = client.models.generate_content(model=os.environ['GEMINI_TTS_MODEL'],
            contents='Say: Welcome to Robo Teacher.', config=voice_config)
        if not any(p.inline_data and p.inline_data.data
                   for c in stable.candidates or [] if c.content
                   for p in c.content.parts or []):
            raise ValueError('empty stable speech')
        chunks = list(stream_cloud_speech(client, os.environ['GEMINI_STREAMING_TTS_MODEL'],
                                         'Say: Welcome to Robo Teacher.', 'Kore'))
        extended = run_extended_probe()
        try:
            classroom = run_classroom_probe()
        except Exception as exc:
            classroom = {'error_type': type(exc).__name__}
        return {'status': 'passed' if all(value is True for value in (*extended.values(), *classroom.values())) else 'partial',
                'text': True, 'stable_voice': True, 'extended': extended, 'classroom': classroom,
                'stream_chunks': len(chunks), 'stream_bytes': sum(map(len, chunks))}
    finally:
        client.close()


async def run_live_voice_probe():
    """Bounded, synthetic two-turn Live API check; never receives student data."""
    import asyncio
    import time
    model = os.environ.get("ROBO_LIVE_MODEL", "gemini-3.8-live")
    if os.getenv("ROBO_AI_PROVIDER", "").lower() != "vertex":
        return {"status": "wrong_provider"}
    if not Path(os.getenv("GOOGLE_APPLICATION_CREDENTIALS", "")).is_file():
        return {"status": "waiting_for_secret"}
    from google import genai
    client = genai.Client(vertexai=True, project=os.environ["GOOGLE_CLOUD_PROJECT"], location="us-central1")
    results = []
    audio_mode = os.getenv("ROBO_LIVE_AUDIO_INPUT") == "true"
    samples = []
    if audio_mode:
        for question in ("What is two plus three?", "Now add four to that answer."):
            pcm = b"".join(stream_cloud_speech(client, os.environ["GEMINI_STREAMING_TTS_MODEL"],
                                               "Read exactly: " + question, "Kore"))
            if len(pcm) % 2 or not pcm or len(pcm) > 480000:
                raise ValueError("Invalid synthetic input PCM")
            source = struct.unpack("<" + "h" * (len(pcm) // 2), pcm)
            # Low-pass adjacent samples before 24-to-16 kHz conversion.
            converted = []
            for i in range(0, len(source)-2, 3):
                converted.extend(((source[i]+source[i+1])//2, (source[i+1]+source[i+2])//2))
            samples.append(struct.pack("<" + "h" * len(converted), *converted))
    try:
        async with asyncio.timeout(45):
            async with client.aio.live.connect(model=model, config=types.LiveConnectConfig(
                response_modalities=["AUDIO"],
                output_audio_transcription=types.AudioTranscriptionConfig(),
                input_audio_transcription=types.AudioTranscriptionConfig() if audio_mode else None,
                realtime_input_config=types.RealtimeInputConfig(automatic_activity_detection=types.AutomaticActivityDetection(disabled=True)) if audio_mode else None,
                system_instruction="You are an AI mathematics teacher. Answer only educational questions in one short sentence.",
                speech_config=types.SpeechConfig(voice_config=types.VoiceConfig(
                    prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name="Kore"))),
            )) as session:
                for question in ("What is two plus three?", "Now add four to that answer."):
                    started = time.monotonic()
                    first = None
                    size = 0
                    transcript = []
                    async def collect():
                        nonlocal first, size
                        async for event in session.receive():
                            content = event.server_content
                            if not content:
                                continue
                            if content.output_transcription and content.output_transcription.text:
                                transcript.append(content.output_transcription.text)
                            for part in (content.model_turn.parts or []) if content.model_turn else []:
                                audio = part.inline_data
                                if audio and audio.data and (audio.mime_type or "").startswith("audio/pcm"):
                                    if first is None:
                                        first = time.monotonic() - started
                                    size += len(audio.data)
                            if content.turn_complete:
                                return
                    if audio_mode:
                        await session.send_realtime_input(activity_start=types.ActivityStart())
                        pcm = samples[len(results)]
                        for offset in range(0, len(pcm), 1280):
                            await session.send_realtime_input(audio=types.Blob(data=pcm[offset:offset+1280], mime_type="audio/pcm;rate=16000"))
                        started = time.monotonic()
                        await session.send_realtime_input(activity_end=types.ActivityEnd())
                    else:
                        await session.send_client_content(turns=types.Content(role="user", parts=[types.Part(text=question)]), turn_complete=True)
                    await collect()
                    expected = r"\b(?:5|five)\b" if not results else r"\b(?:9|nine)\b"
                    results.append({"audio_bytes": size, "first_audio_seconds": round(first, 3) if first is not None else None,
                                    "answer_correct": bool(re.search(expected, " ".join(transcript), re.I))})
        return {"status": "passed" if all(x["audio_bytes"] and x["answer_correct"] for x in results) and len(results)==2 else "partial",
                "model": model, "input": "synthetic_audio" if audio_mode else "text", "turns": results}
    finally:
        await client.aio.aclose()
        client.close()



def run_bridge_probe():
    """Exercise the exact WebSocket endpoint in-process; never expose it publicly."""
    import secrets
    import time
    from fastapi.testclient import TestClient
    from starlette.websockets import WebSocketDisconnect
    from live_voice_bridge import router
    from google import genai
    client = genai.Client(vertexai=True, project=os.environ["GOOGLE_CLOUD_PROJECT"], location="us-central1")
    samples = []
    try:
        for question in ("What is two plus three?", "Now add four to that answer."):
            pcm = b"".join(stream_cloud_speech(client, os.environ["GEMINI_STREAMING_TTS_MODEL"], "Read exactly: " + question, "Kore"))
            if not pcm or len(pcm) % 2 or len(pcm) > 480000:
                raise ValueError("Invalid synthetic input")
            src = struct.unpack("<" + "h" * (len(pcm)//2), pcm)
            out = []
            for i in range(0,len(src)-2,3):
                out.extend(((src[i]+src[i+1])//2,(src[i+1]+src[i+2])//2))
            samples.append(struct.pack("<"+"h"*len(out),*out))
    finally:
        client.close()
    secret = secrets.token_hex(32)
    settings = {"ROBO_LIVE_TEST_ENABLED":"true","ROBO_LIVE_TEST_SECRET":secret,
                "ROBO_LIVE_TEST_ORIGIN":"https://synthetic.invalid",
                "ROBO_LIVE_TEST_SINGLE_USE":"false", "ROBO_LIVE_TEST_EXPIRES":"0",
                "ROBO_LIVE_VIDEO_ENABLED":"false"}
    previous = {key:os.environ.get(key) for key in settings}
    os.environ.update(settings)
    isolated = FastAPI()
    isolated.include_router(router)
    results=[]
    try:
        with TestClient(isolated) as http:
            headers={"origin":"https://synthetic.invalid"}
            with http.websocket_connect("/api/live-voice-test",headers=headers) as ws:
                ws.send_text("invalid")
                try:
                    ws.receive_json()
                    raise AssertionError("Unauthorized access")
                except WebSocketDisconnect as exc:
                    if exc.code != 1008: raise
            with http.websocket_connect("/api/live-voice-test",headers=headers) as ws:
                ws.send_text(secret)
                ready=ws.receive_json()
                if ready.get("type")!="ready": raise ValueError("Not ready")
                for pcm in samples:
                    ws.send_text("start")
                    for offset in range(0,len(pcm),1280):
                        ws.send_bytes(pcm[offset:offset+1280])
                    started=time.monotonic()
                    ws.send_text("end")
                    count=0
                    first=None
                    while True:
                        event=ws.receive()
                        if event.get("bytes"):
                            if first is None: first=time.monotonic()-started
                            count+=len(event["bytes"])
                        elif event.get("text"):
                            import json
                            if json.loads(event["text"]).get("type")=="turn_complete": break
                        elif event["type"]=="websocket.close":
                            raise ValueError("Premature close")
                    results.append({"audio_bytes":count,"first_audio_seconds":round(first,3) if first is not None else None})
        return {"status":"passed" if len(results)==2 and all(t["audio_bytes"] for t in results) else "partial","test":"websocket_synthetic","unauthorized_rejected":True,"turns":results}
    finally:
        for key,value in previous.items():
            if value is None: os.environ.pop(key,None)
            else: os.environ[key]=value



_avatar_demo = b""


async def run_avatar_probe():
    """One bounded synthetic question with a built-in avatar; no user images."""
    import asyncio
    import time
    from google import genai
    client = genai.Client(vertexai=True, project=os.environ["GOOGLE_CLOUD_PROJECT"], location="us-central1")
    video_bytes = 0
    video_parts = []
    custom = os.getenv("ROBO_CUSTOM_AVATAR_PROBE_ENABLED") == "true"
    avatar = types.AvatarConfig(avatar_name="Ben")
    if custom:
        import base64
        portrait = Path("classroom/assets/ai-maths-teacher.jpg").read_bytes()
        avatar = types.AvatarConfig(customized_avatar={"image_data":base64.b64encode(portrait).decode("ascii"),"image_mime_type":"jpeg"})
    chunks = 0
    first = None
    audio_input = os.getenv("ROBO_LIVE_AUDIO_INPUT") == "true"
    try:
        pcm16 = b""
        if audio_input:
            def synthesize():
                pcm = b"".join(stream_cloud_speech(client, os.environ["GEMINI_STREAMING_TTS_MODEL"],
                    "Read exactly: What is two plus three?", "Kore"))
                if not pcm or len(pcm) % 2 or len(pcm) > 720000:
                    raise ValueError("Invalid synthetic input")
                samples = struct.unpack("<" + "h" * (len(pcm)//2), pcm)
                output = []
                for i in range(0, len(samples)-2, 3):
                    output.extend(((samples[i]+samples[i+1])//2, (samples[i+1]+samples[i+2])//2))
                return struct.pack("<"+"h"*len(output), *output)
            pcm16 = await asyncio.wait_for(asyncio.to_thread(synthesize), 30)
            if not pcm16 or len(pcm16) > 480000:
                raise ValueError("Invalid synthetic audio duration")
        async with asyncio.timeout(45):
            async with client.aio.live.connect(model="gemini-3.8-live", config=types.LiveConnectConfig(
                response_modalities=["VIDEO"],
                avatar_config=avatar,
                realtime_input_config=types.RealtimeInputConfig(automatic_activity_detection=types.AutomaticActivityDetection(disabled=True)) if audio_input else None,
                speech_config=types.SpeechConfig(voice_config=types.VoiceConfig(
                    prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name="Kore"))),
                system_instruction="You are an AI mathematics teacher. Speak formal Nigerian English. Answer in one short sentence."
            )) as session:
                if audio_input:
                    await session.send_realtime_input(activity_start=types.ActivityStart())
                    for offset in range(0, len(pcm16), 1280):
                        await session.send_realtime_input(audio=types.Blob(data=pcm16[offset:offset+1280], mime_type="audio/pcm;rate=16000"))
                    started = time.monotonic()
                    await session.send_realtime_input(activity_end=types.ActivityEnd())
                else:
                    started = time.monotonic()
                    await session.send_client_content(turns=types.Content(role="user", parts=[types.Part(text="What is two plus three?")]), turn_complete=True)
                async for event in session.receive():
                    content = event.server_content
                    if not content:
                        continue
                    for part in (content.model_turn.parts or []) if content.model_turn else []:
                        data = part.inline_data
                        if data and data.data and (data.mime_type or "").startswith("video/"):
                            if first is None: first = time.monotonic()-started
                            video_bytes += len(data.data)
                            video_parts.append(bytes(data.data))
                            chunks += 1
                            if video_bytes > 8000000: raise ValueError("video exceeds probe limit")
                    if content.turn_complete: break
        if video_parts:
            global _avatar_demo
            _avatar_demo = b"".join(video_parts)
        return {"status":"passed" if video_bytes else "no_video","test":"custom_avatar" if custom else "built_in_avatar","input":"synthetic_audio" if audio_input else "text","video_bytes":video_bytes,"video_chunks":chunks,"first_video_seconds":round(first,3) if first is not None else None}
    finally:
        await client.aio.aclose()
        client.close()



_fraction_audio = {}
FRACTION_LINES = (
    "Imagine a whole divided into two equal parts. One shaded part represents one half.",
    "Divide each half into two equal parts. The same shaded amount now covers two quarters.",
    "Divide each quarter into two equal parts. Four eighths are still equal to one half.",
    "Multiply the numerator and denominator by the same non-zero whole number. The value of the fraction stays the same.",
    "Which fraction is equivalent to one half: three sixths or three eighths? Three sixths is correct.",
)

def run_fraction_narration_probe():
    import io
    import wave
    client = create_ai_client()
    result = []
    try:
        for i, line in enumerate(FRACTION_LINES):
            chunks = []
            total = 0
            for pcm in stream_cloud_speech(client, os.environ["GEMINI_STREAMING_TTS_MODEL"],
                     "Read the following exactly in formal Nigerian English, with a clear educated Nigerian accent and calm classroom pacing. Do not add words: " + line, "Kore"):
                total += len(pcm)
                if total > 1200000: raise ValueError("Narration limit exceeded")
                chunks.append(pcm)
            pcm = b"".join(chunks)
            if not pcm or len(pcm) % 2: raise ValueError("Invalid narration")
            out = io.BytesIO()
            with wave.open(out,"wb") as wav:
                wav.setnchannels(1)
                wav.setsampwidth(2)
                wav.setframerate(24000)
                wav.writeframes(pcm)
            _fraction_audio[i] = out.getvalue()
            result.append({"step":i,"duration_seconds":round(len(pcm)/48000,3)})
        return {"status":"passed","test":"fraction_narration","steps":result}
    finally:
        client.close()


async def run_board_video_probe():
    """Single synthetic adult-test question; no public endpoint or stored transcript."""
    from neural_teacher_prompt import NEURAL_TEACHER_PROMPT
    import asyncio
    import time
    from fraction_board_commands import fraction_board_command
    from google import genai
    client = genai.Client(vertexai=True, project=os.environ["GOOGLE_CLOUD_PROJECT"], location="us-central1")
    try:
        def synthesize():
            raw = b"".join(stream_cloud_speech(client, os.environ["GEMINI_STREAMING_TTS_MODEL"],
                "Read exactly: Show me why two thirds is equivalent to four sixths.", "Kore"))
            if not raw or len(raw)%2 or len(raw)>720000: raise RuntimeError("synthetic_input_invalid")
            src=struct.unpack("<"+"h"*(len(raw)//2),raw)
            out=[]
            for i in range(0,len(src)-2,3):
                out.extend(((src[i]+src[i+1])//2,(src[i+1]+src[i+2])//2))
            return struct.pack("<"+"h"*len(out),*out)
        try:
            pcm=await asyncio.wait_for(asyncio.to_thread(synthesize),30)
        except RuntimeError as exc:
            if str(exc)=="synthetic_input_invalid": return {"status":"failed","test":"board_video","reason":"synthetic_input_invalid"}
            raise
        if not pcm or len(pcm)>480000: return {"status":"failed","test":"board_video","reason":"input_duration_limit"}
        transcript=""
        size=0
        first=None
        async with asyncio.timeout(40):
            async with client.aio.live.connect(model=os.getenv("ROBO_LIVE_MODEL","gemini-3.8-live"), config=types.LiveConnectConfig(
                response_modalities=["VIDEO"], avatar_config=types.AvatarConfig(avatar_name="Ben"),
                input_audio_transcription=types.AudioTranscriptionConfig(),
                realtime_input_config=types.RealtimeInputConfig(automatic_activity_detection=types.AutomaticActivityDetection(disabled=True)),
                speech_config=types.SpeechConfig(voice_config=types.VoiceConfig(prebuilt_voice_config=types.PrebuiltVoiceConfig(voice_name="Kore"))),
                system_instruction=NEURAL_TEACHER_PROMPT
            )) as session:
                await session.send_realtime_input(activity_start=types.ActivityStart())
                for offset in range(0,len(pcm),1280):
                    await session.send_realtime_input(audio=types.Blob(data=pcm[offset:offset+1280],mime_type="audio/pcm;rate=16000"))
                started=time.monotonic()
                await session.send_realtime_input(activity_end=types.ActivityEnd())
                async for event in session.receive():
                    content=event.server_content
                    if not content: continue
                    t=getattr(content,"input_transcription",None)
                    if t and t.text:
                        transcript+=t.text
                        if len(transcript)>2000: return {"status":"failed","test":"board_video","reason":"transcript_limit"}
                    for part in (content.model_turn.parts or []) if content.model_turn else []:
                        data=part.inline_data
                        if data and data.data and (data.mime_type or "").startswith("video/"):
                            if first is None: first=time.monotonic()-started
                            size+=len(data.data)
                            if size>16000000: return {"status":"failed","test":"board_video","reason":"video_limit","video_bytes":size,"first_video_seconds":round(first,3),"elapsed_seconds":round(time.monotonic()-started,3)}
                    if content.turn_complete: break
        elapsed=time.monotonic()-started
        command=fraction_board_command(transcript)
        correct=command=={"type":"fraction_board","numerator":2,"denominator":3}
        return {"status":"passed" if correct and size else "partial","test":"board_video_classroom_prompt","total_seconds":round(elapsed,3),"transcription_received":bool(transcript),"command_correct":correct,"video_bytes":size,"first_video_seconds":round(first,3) if first is not None else None}
    finally:
        await client.aio.aclose()
        client.close()


@asynccontextmanager
async def lifespan(app):
    # Once per process start. GET requests can never consume AI credits.
    try:
        app.state.probe = (await run_board_video_probe()) if os.getenv('ROBO_BOARD_VIDEO_PROBE_ENABLED') == 'true' else (await __import__('asyncio').to_thread(run_fraction_narration_probe)) if os.getenv('ROBO_FRACTION_NARRATION_PROBE') == 'true' else (await run_avatar_probe()) if os.getenv('ROBO_AVATAR_PROBE_ENABLED') == 'true' or os.getenv('ROBO_CUSTOM_AVATAR_PROBE_ENABLED') == 'true' else (await __import__('asyncio').to_thread(run_bridge_probe)) if os.getenv('ROBO_BRIDGE_PROBE_ENABLED') == 'true' else (await run_live_voice_probe() if os.getenv('ROBO_LIVE_PROBE_ENABLED') == 'true' else run_probe())
    except Exception as exc:
        # Exception strings and API responses can contain sensitive details.
        app.state.probe = {'status': 'failed', 'error_type': type(exc).__name__}
        code = getattr(exc, 'code', None)
        if isinstance(code, int):
            app.state.probe['api_code'] = code
    logger.warning('CLOUD_RUNTIME_PROBE %s', app.state.probe)
    yield


app = FastAPI(lifespan=lifespan, docs_url=None, redoc_url=None, openapi_url=None)


@app.get('/health')
def health():
    return getattr(app.state, 'probe', {'status': 'starting'})


from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from live_voice_bridge import router as live_voice_router
app.include_router(live_voice_router)
app.mount("/live-preview-assets", StaticFiles(directory="live_preview"), name="live-preview-assets")

@app.get("/live-preview")
def live_preview():
    return FileResponse("live_preview/index.html", headers={"Cache-Control":"no-store"})

@app.get("/live-preview-portrait")
def preview_portrait():
    return FileResponse("classroom/assets/ai-maths-teacher.jpg")


from fastapi.responses import HTMLResponse, Response

@app.get("/avatar-demo-video")
def avatar_demo_video():
    if not _avatar_demo:
        return Response(status_code=404)
    return Response(_avatar_demo, media_type="video/mp4", headers={"Cache-Control":"no-store", "X-Content-Type-Options":"nosniff"})

@app.get("/avatar-demo", response_class=HTMLResponse)
def avatar_demo():
    return """<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Robo-Teacher | Neural avatar test</title><style>body{font:16px system-ui;background:#eef4f6;color:#183647;margin:0}main{max-width:680px;margin:auto;padding:24px}video{width:100%;max-height:65vh;background:#152b36;border-radius:14px}a{color:#12665f}</style><main><p>EARLYON TECH BRAINERY · RESEARCH PREVIEW</p><h1>Neural Mathematics teacher</h1><p>Generated video of a built-in Google avatar responding to a synthetic mathematics question. This is not our original teacher or a live conversation.</p><video controls playsinline preload="metadata" src="/avatar-demo-video"></video><p>Question: What is two plus three?</p><p><a href="/live-preview">Return to the existing voice preview</a></p></main></html>"""

@app.get("/fraction-narration/{step}")
def fraction_narration(step: int):
    if step not in _fraction_audio: return Response(status_code=404)
    return Response(_fraction_audio[step],media_type="audio/wav",headers={"Cache-Control":"no-store"})


@app.get("/neural-preview")
def neural_preview():
    return FileResponse("live_preview/neural.html", headers={"Cache-Control":"no-store"})

@app.get("/neural-fractions-video")
def neural_fractions_video():
    import base64
    import tempfile
    from functools import lru_cache
    return FileResponse(_neural_video_path(), media_type="video/mp4", headers={"X-Content-Type-Options":"nosniff"})

from functools import lru_cache

@lru_cache(maxsize=1)
def _neural_video_path():
    import base64
    import tempfile
    data = base64.b64decode(Path("live_preview/neural-fractions.mp4.b64").read_text().strip(), validate=True)
    with tempfile.NamedTemporaryFile(suffix=".mp4", delete=False) as file:
        file.write(data)
        return file.name
