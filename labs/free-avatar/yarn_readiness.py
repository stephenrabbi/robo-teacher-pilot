"""Local-only YarnGPT2 preflight. No imports of model packages, no network.
The result is an inventory, not an inference test or a license approval.
"""
import argparse
import importlib.metadata as metadata
import json
from pathlib import Path

PACKAGES = ("torch", "torchaudio", "transformers", "outetts", "uroman", "inflect", "numpy")
def installed():
    result = {}
    for name in PACKAGES:
        try:
            result[name] = metadata.version(name)
        except metadata.PackageNotFoundError:
            result[name] = None
    return result

def inspect_file(path):
    return bool(path and Path(path).is_file())

def assess(model=None, decoder=None, config=None, source=None, confirmed=False):
    root = Path(model) if model else None
    files = {
        "model_config": inspect_file(root / "config.json" if root else None),
        "tokenizer": inspect_file(root / "tokenizer.json" if root else None),
        "model_weights": inspect_file(root / "model.safetensors" if root else None),
        "decoder_checkpoint": inspect_file(decoder),
        "decoder_config": inspect_file(config),
        "reviewed_yarn_source": inspect_file(Path(source) / "yarngpt" / "audiotokenizer.py" if source else None),
    }
    packages = installed()
    return {"dependencies": packages, "local_files_present": files,
            "rights_review_confirmed": bool(confirmed),
            "preflight_complete": bool(confirmed and all(files.values()) and all(packages.values())),
            "inference_tested": False, "network_used": False,
            "note": "Presence only. Check exact revision, checksums, compatibility and training/voice rights; then test isolated inference. No installation or download performed."}

if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--model", help="Existing local YarnGPT2 model directory")
    p.add_argument("--decoder", help="Existing reviewed decoder checkpoint file")
    p.add_argument("--config", help="Existing decoder YAML configuration")
    p.add_argument("--source", help="Existing reviewed YarnGPT source checkout")
    p.add_argument("--confirm-rights", action="store_true", help="Confirm rights review completed, not a license validation")
    a = p.parse_args()
    print(json.dumps(assess(a.model,a.decoder,a.config,a.source,a.confirm_rights),indent=2))
