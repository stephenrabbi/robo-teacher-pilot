import http.client
import io
import json
from pathlib import Path
import sys
import threading
import unittest
import wave
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "labs/free-avatar"))
from local_preview_server import serve, validate_wav, PiperProcess

def wav(seconds=1):
    data = io.BytesIO()
    with wave.open(data, "wb") as f:
        f.setparams((1,2,8000,0,"NONE","not compressed"))
        f.writeframes(b"\0\0" * 8000 * seconds)
    return data.getvalue()

class Fake:
    ready = True
    def generate(self, text):
        if text == "busy": raise BlockingIOError()
        return wav()

class PreviewTests(unittest.TestCase):
    def setUp(self):
        self.engine = Fake()
        self.server = serve(Path(__file__).parent, self.engine, 0)
        self.port = self.server.server_address[1]
        self.worker = threading.Thread(target=self.server.serve_forever,daemon=True)
        self.worker.start()

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.worker.join()

    def call(self, method, path, text=None, origin=None, host=None):
        conn = http.client.HTTPConnection("127.0.0.1", self.port)
        headers = {"Content-Type":"application/json","Origin":origin or f"http://127.0.0.1:{self.port}"}
        if host: headers["Host"] = host
        conn.request(method,path,json.dumps({"text":text}) if text is not None else None,headers)
        res=conn.getresponse()
        result=(res.status,res.read())
        conn.close()
        return result

    def test_ready_and_valid_pcm(self):
        self.assertTrue(json.loads(self.call("GET","/__robo_local_tts/status")[1])["ready"])
        status,data=self.call("POST","/__robo_local_tts/synthesize","Prepared lesson.")
        self.assertEqual(status,200)
        self.assertEqual(validate_wav(data),data)

    def test_fail_closed(self):
        path="/__robo_local_tts/synthesize"
        self.assertEqual(self.call("POST",path,"lesson",origin="https://elsewhere.test")[0],403)
        self.assertEqual(self.call("GET","/__robo_local_tts/status",host="elsewhere.test")[0],403)
        self.assertEqual(self.call("POST",path,"a"*181)[0],400)
        self.assertEqual(self.call("POST",path,"busy")[0],409)
        self.engine.ready=False
        self.assertEqual(self.call("POST",path,"lesson")[0],503)
        self.assertFalse(PiperProcess().ready)

    def test_reject_excess_audio(self):
        with self.assertRaises(ValueError): validate_wav(wav(13))
        with self.assertRaises((EOFError,wave.Error)): validate_wav(b"not audio")

if __name__ == "__main__":
    unittest.main()
