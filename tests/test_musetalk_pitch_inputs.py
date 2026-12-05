import gzip
import json
import tempfile
import unittest
import wave
from pathlib import Path

from scripts.prepare_musetalk_pitch import CLIPS, ROOT, prepare


class TestMuseTalkInputs(unittest.TestCase):
    def test_original_identity_and_narration_preserved(self):
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory)
            config = json.loads(prepare(output).read_text())
            self.assertEqual(set(config), set(CLIPS))
            for name, item in config.items():
                self.assertEqual(Path(item["video_path"]).read_bytes(),
                                 (ROOT / "classroom/assets/ai-teacher-face.jpg").read_bytes())
                with wave.open(item["audio_path"], "rb") as wav:
                    self.assertEqual((wav.getnchannels(), wav.getsampwidth(), wav.getframerate()),
                                     (1, 2, 24000))
                    self.assertEqual(wav.readframes(wav.getnframes()),
                                     gzip.decompress((ROOT / "classroom_narration" / f"{name}.pcm.gz").read_bytes()))
