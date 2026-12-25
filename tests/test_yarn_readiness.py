import unittest
from unittest.mock import patch
from tempfile import TemporaryDirectory
from pathlib import Path
import sys
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/"labs/free-avatar"))
from yarn_readiness import assess,PACKAGES

class YarnReadinessTests(unittest.TestCase):
    def test_missing_inventory_fails_closed(self):
        with patch("yarn_readiness.installed",return_value={k:None for k in PACKAGES}):
            result=assess()
        self.assertFalse(result["preflight_complete"])
        self.assertFalse(result["inference_tested"])
        self.assertFalse(result["network_used"])
    def test_presence_is_not_inference_or_rights_approval(self):
        with TemporaryDirectory() as tmp:
            p=Path(tmp)
            (p/"yarngpt").mkdir()
            for f in ("config.json","tokenizer.json","model.safetensors","decoder.ckpt","decoder.yaml","yarngpt/audiotokenizer.py"):
                (p/f).touch()
            with patch("yarn_readiness.installed",return_value={k:"fixture" for k in PACKAGES}):
                self.assertFalse(assess(p,p/"decoder.ckpt",p/"decoder.yaml",p)["preflight_complete"])
                result=assess(p,p/"decoder.ckpt",p/"decoder.yaml",p,True)
            self.assertTrue(result["preflight_complete"])
            self.assertFalse(result["inference_tested"])
