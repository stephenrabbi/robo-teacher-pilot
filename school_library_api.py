"""Opt-in, read-only school practice library. No learner identity or AI calls."""
import gzip
import os
from functools import lru_cache
from pathlib import Path

from fastapi import APIRouter, HTTPException, Request
from fastapi.responses import Response

router = APIRouter()
_ROOT = Path(__file__).resolve().parent / "labs" / "free-avatar"
_ASSETS = {
    "library.js": ("school-library.bundle.js", "text/javascript"),
    "library.css": ("school-library.css", "text/css"),
}
_HEADERS = {
    "Cache-Control": "no-store",
    "Permissions-Policy": "geolocation=(), camera=(), microphone=()",
}
_LINK = '<p class="school-library-entry"><a href="/school-library">Explore the JSS1–SS3 school lesson library (pilot)</a></p>'

def school_library_enabled():
    return os.getenv("ROBO_SCHOOL_LIBRARY_ENABLED", "").strip().lower() in {"1", "true", "yes", "on"}

def school_voice_enabled():
    return school_library_enabled() and os.getenv("ROBO_SCHOOL_VOICE_ENABLED", "").strip().lower() in {"1", "true", "yes", "on"}

def add_school_library_link(html):
    if not school_library_enabled():
        return html
    return html.replace('<section id="subjects" class="subject-section"', _LINK + '<section id="subjects" class="subject-section"', 1)

def _require_enabled():
    if not school_library_enabled():
        raise HTTPException(404, "School library not enabled", headers=_HEADERS)

@lru_cache(maxsize=3)
def _read_asset(filename):
    raw = (_ROOT / filename).read_bytes()
    return raw, gzip.compress(raw, compresslevel=6, mtime=0)

def _accepts_gzip(value):
    for entry in value.lower().split(","):
        coding, *params = entry.strip().split(";")
        if coding.strip() != "gzip":
            continue
        try:
            quality = next((float(p.split("=", 1)[1]) for p in params if p.strip().startswith("q=")), 1.0)
        except (ValueError, IndexError):
            return False
        return 0 < quality <= 1
    return False

@router.get("/school-library", include_in_schema=False)
def school_library_page():
    _require_enabled()
    html = (_ROOT / "school-library.html").read_text(encoding="utf-8")
    headers = dict(_HEADERS)
    if school_voice_enabled():
        html = html.replace('data-local-voice="off"', 'data-local-voice="on"', 1)
        headers["Permissions-Policy"] = "geolocation=(), camera=(), microphone=(self)"
    return Response(html, media_type="text/html", headers=headers)

@router.get("/school-library/assets/{name}", include_in_schema=False)
def school_library_asset(name: str, request: Request):
    _require_enabled()
    if name not in _ASSETS:
        raise HTTPException(404, "Unknown library asset", headers=_HEADERS)
    filename, media_type = _ASSETS[name]
    raw, compressed = _read_asset(filename)
    headers = {**_HEADERS, "Vary": "Accept-Encoding"}
    if _accepts_gzip(request.headers.get("accept-encoding", "")):
        headers["Content-Encoding"] = "gzip"
        raw = compressed
    return Response(raw, media_type=media_type, headers=headers)
