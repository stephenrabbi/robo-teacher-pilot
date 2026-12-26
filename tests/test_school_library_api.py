import os
import unittest
from unittest.mock import patch
from fastapi import FastAPI
from fastapi.testclient import TestClient
from school_library_api import router, add_school_library_link

class SchoolLibraryApiTests(unittest.TestCase):
    def setUp(self):
        self.app = FastAPI()
        self.app.include_router(router)
        self.client = TestClient(self.app)
        self.html = '<section id="subjects" class="subject-section">existing</section>'

    def test_disabled_default_and_direct_access(self):
        with patch.dict(os.environ, {"ROBO_SCHOOL_LIBRARY_ENABLED": "false"}):
            self.assertEqual(add_school_library_link(self.html), self.html)
            for url in ("/school-library", "/school-library/assets/library.js", "/school-library/assets/library.css"):
                self.assertEqual(self.client.get(url).status_code, 404)

    def test_enabled_routes_and_link(self):
        with patch.dict(os.environ, {"ROBO_SCHOOL_LIBRARY_ENABLED": "true"}):
            result = self.client.get("/school-library")
            self.assertEqual(result.status_code, 200)
            self.assertIn("School lesson library", result.text)
            self.assertIn("microphone=()", result.headers["permissions-policy"])
            self.assertIn("/school-library", add_school_library_link(self.html))
            self.assertIn(self.html, add_school_library_link(self.html))
            self.assertEqual(self.client.get("/school-library/assets/README.md").status_code, 404)
            self.assertEqual(self.client.get("/school-library/assets/.env").status_code, 404)
            self.assertEqual(self.client.post("/school-library").status_code, 405)

    def test_valid_compression_and_rollback(self):
        with patch.dict(os.environ, {"ROBO_SCHOOL_LIBRARY_ENABLED": "true"}):
            raw = self.client.get("/school-library/assets/library.js", headers={"accept-encoding": "identity"})
            compressed = self.client.get("/school-library/assets/library.js", headers={"accept-encoding": "gzip"})
            self.assertEqual(raw.content, compressed.content)
            self.assertEqual(compressed.headers["content-encoding"], "gzip")
            self.assertLess(int(compressed.headers["content-length"]), 130000)
            self.assertIn("no-store", compressed.headers["cache-control"])
            self.assertEqual(raw.headers["vary"], "Accept-Encoding")
            self.assertNotIn("content-encoding", self.client.get("/school-library/assets/library.js", headers={"accept-encoding": "gzip;q=0"}).headers)
        with patch.dict(os.environ, {"ROBO_SCHOOL_LIBRARY_ENABLED": "false"}):
            self.assertEqual(self.client.get("/school-library/assets/library.js").status_code, 404)

    def test_voice_is_separately_gated_and_mic_only_when_enabled(self):
        for library, voice, status, microphone in [
            ("false","true",404,"microphone=()"),
            ("true","false",200,"microphone=()"),
            ("true","true",200,"microphone=(self)"),
        ]:
            with patch.dict(os.environ, {"ROBO_SCHOOL_LIBRARY_ENABLED":library,"ROBO_SCHOOL_VOICE_ENABLED":voice}):
                r=self.client.get("/school-library")
                self.assertEqual(r.status_code,status)
                self.assertIn(microphone,r.headers["permissions-policy"])
                self.assertIn("camera=()",r.headers["permissions-policy"])
                if status==200:
                    self.assertIn('data-local-voice="'+("on" if voice=="true" else "off")+'"',r.text)

    def test_optional_runtime_requires_all_flags_and_verified_asset_manifest(self):
        import json
        import tempfile
        from pathlib import Path
        with tempfile.TemporaryDirectory() as base:
            root = Path(base)
            from school_library_api import _ROOT
            (root / "school-library.html").write_bytes((_ROOT / "school-library.html").read_bytes())
            runtime = root / "dist-school-avatar"
            runtime.mkdir()
            (runtime / "school-avatar.js").write_text("export const x=1")
            (runtime / "secret.txt").write_text("not listed")
            (runtime / "asset-manifest.json").write_text(json.dumps({"version":1,"files":{"school-avatar.js":{"size":16}}}))
            with patch("school_library_api._ROOT",root):
                for library,voice,avatar in [("true","true","false"),("true","false","true"),("false","true","true")]:
                    with patch.dict(os.environ,{"ROBO_SCHOOL_LIBRARY_ENABLED":library,"ROBO_SCHOOL_VOICE_ENABLED":voice,"ROBO_SCHOOL_AVATAR_ENABLED":avatar}):
                        self.assertEqual(self.client.get("/school-library/runtime/school-avatar.js").status_code,404)
                with patch.dict(os.environ,{"ROBO_SCHOOL_LIBRARY_ENABLED":"true","ROBO_SCHOOL_VOICE_ENABLED":"true","ROBO_SCHOOL_AVATAR_ENABLED":"true"}):
                    r=self.client.get("/school-library")
                    self.assertIn('data-school-avatar="on"',r.text)
                    self.assertIn("wasm-unsafe-eval",r.headers["content-security-policy"])
                    self.assertEqual(self.client.get("/school-library/runtime/school-avatar.js").status_code,200)
                    self.assertEqual(self.client.get("/school-library/runtime/secret.txt").status_code,404)
                    (runtime/"school-avatar.js").unlink()
                    self.assertIn('data-school-avatar="off"',self.client.get("/school-library").text)
