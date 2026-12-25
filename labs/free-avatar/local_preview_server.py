"""Private loopback-only preview server with optional externally installed Piper.
No bundled engine/voice, no downloads, no remote API, no learner data.
Run with --model only after reviewing the particular voice's rights.
"""
import argparse
import importlib.util
import io
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from threading import Lock
import wave

MAX_TEXT = 180
MAX_WAV = 5 * 1024 * 1024
MAX_SECONDS = 12


def validate_wav(raw):
    if not raw or len(raw) > MAX_WAV:
        raise ValueError("Audio size")
    with wave.open(io.BytesIO(raw), "rb") as audio:
        if audio.getnchannels() != 1 or audio.getsampwidth() != 2 or not 8000 <= audio.getframerate() <= 48000:
            raise ValueError("Unsupported PCM")
        if not 0 < audio.getnframes() / audio.getframerate() <= MAX_SECONDS:
            raise ValueError("Audio duration")
        if len(audio.readframes(audio.getnframes())) != audio.getnframes() * 2:
            raise ValueError("Truncated PCM")
    return raw


class PiperProcess:
    """Call a separately installed executable; no model loading/download from URLs."""
    def __init__(self, model=None, confirmed=False):
        self.model = Path(model).resolve() if model else None
        self.ready = bool(confirmed and self.model and self.model.is_file()
                          and self.model.suffix == ".onnx"
                          and Path(str(self.model) + ".json").is_file()
                          and importlib.util.find_spec("piper_tts"))
        self.lock = Lock()

    def generate(self, text):
        if not self.ready:
            raise RuntimeError("Local engine unavailable")
        if not self.lock.acquire(blocking=False):
            raise BlockingIOError("Local engine busy")
        try:
            with tempfile.TemporaryDirectory(prefix="robo-local-tts-") as directory:
                output = Path(directory) / "speech.wav"
                # Fixed argv, no shell, no URL, no configurable command from client.
                subprocess.run([sys.executable, "-m", "piper_tts", "-m", str(self.model),
                                "-f", str(output), "--", text], check=True, timeout=35,
                               stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
                               stdin=subprocess.DEVNULL)
                if not output.is_file() or output.stat().st_size > MAX_WAV:
                    raise ValueError("Invalid output")
                return validate_wav(output.read_bytes())
        finally:
            self.lock.release()


class PreviewHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, engine, directory, **kwargs):
        self.engine = engine
        super().__init__(*args, directory=directory, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        super().end_headers()

    def local_host(self):
        port = self.server.server_address[1]
        return self.headers.get("Host") in (f"localhost:{port}", f"127.0.0.1:{port}")

    def reply(self, status, body, content_type="application/json"):
        data = body if isinstance(body, bytes) else json.dumps(body).encode()
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.end_headers()
        try:
            self.wfile.write(data)
        except (BrokenPipeError, ConnectionResetError):
            pass

    def do_GET(self):
        if not self.local_host():
            return self.reply(403, {"error": "Loopback only"})
        if self.path == "/__robo_local_tts/status":
            return self.reply(200, {"ready": bool(self.engine.ready), "engine": "piper" if self.engine.ready else None})
        return super().do_GET()

    def do_POST(self):
        if not self.local_host() or self.headers.get("Origin") != "http://" + self.headers.get("Host", ""):
            return self.reply(403, {"error": "Same-origin localhost required"})
        if self.path != "/__robo_local_tts/synthesize":
            return self.reply(404, {"error": "Not found"})
        if not self.engine.ready:
            return self.reply(503, {"error": "No reviewed local voice configured"})
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= 4096 or self.headers.get_content_type() != "application/json":
                raise ValueError()
            body = json.loads(self.rfile.read(length))
            text = body.get("text") if isinstance(body, dict) and set(body) == {"text"} else None
            if not isinstance(text, str) or not text.strip() or len(text) > MAX_TEXT or any(ord(c) < 32 for c in text):
                raise ValueError()
        except (ValueError, TypeError, UnicodeError):
            return self.reply(400, {"error": "Expected short plain lesson text"})
        try:
            data = validate_wav(self.engine.generate(text.strip()))
            return self.reply(200, data, "audio/wav")
        except BlockingIOError:
            return self.reply(409, {"error": "Local engine busy; wait and retry"})
        except (ValueError, RuntimeError, OSError, subprocess.SubprocessError, EOFError, wave.Error):
            return self.reply(503, {"error": "Local synthesis unavailable; read the text or use a local recording"})


def serve(root, engine, port=8767):
    return ThreadingHTTPServer(("127.0.0.1", port), partial(PreviewHandler, engine=engine, directory=str(root)))


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--root", default=str(Path(__file__).resolve().parent / "www"))
    parser.add_argument("--model", help="Path to separately installed local ONNX voice")
    parser.add_argument("--confirm-voice-rights", action="store_true", help="Confirm you reviewed the particular voice's licence and use rights")
    args = parser.parse_args()
    if args.model and not args.confirm_voice_rights:
        parser.error("Review voice rights before enabling the model.")
    engine = PiperProcess(args.model, args.confirm_voice_rights)
    with serve(Path(args.root).resolve(), engine) as server:
        print("Open http://localhost:8767/curriculum.html. Ctrl+C stops. Optional Piper:", "ready" if engine.ready else "disabled", flush=True)
        server.serve_forever()
