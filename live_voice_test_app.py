"""Isolated adult-only live voice test app; never imported by production main."""
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import FileResponse
from live_voice_bridge import router

app = FastAPI(title="Robo-Teacher isolated voice test", docs_url=None, redoc_url=None, openapi_url=None)
app.include_router(router)
ROOT = Path(__file__).resolve().parent
FILES = {"live_mic_capture.js", "live_mic_worklet.js", "live_pcm.js", "live_voice_transport.js"}
HEADERS = {"Cache-Control": "no-store", "X-Content-Type-Options": "nosniff",
           "Referrer-Policy": "no-referrer", "Permissions-Policy": "microphone=(self), camera=()",
           "Content-Security-Policy": "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self' wss:; worker-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'"}


@app.get("/")
def index():
    return FileResponse(ROOT / "classroom" / "live_voice_test.html", headers=HEADERS)


@app.get("/health")
def health():
    return {"status": "ok"}


@app.get("/classroom/{filename}")
def asset(filename: str):
    if filename not in FILES and filename != "live_voice_test_ui.js":
        raise HTTPException(status_code=404)
    return FileResponse(ROOT / "classroom" / filename, media_type="text/javascript", headers=HEADERS)
