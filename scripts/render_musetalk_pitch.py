"""Run the original Maths teacher through an installed MuseTalk 1.5 checkout."""
import argparse
import shutil
import subprocess
import sys
from pathlib import Path

from prepare_musetalk_pitch import prepare


def render(checkout: Path, output: Path, python: str = sys.executable):
    checkout, output = checkout.resolve(), output.resolve()
    required = ("scripts/inference.py", "models/musetalkV15/unet.pth",
                "models/musetalkV15/musetalk.json")
    for name in required:
        if not (checkout / name).is_file():
            raise FileNotFoundError(f"MuseTalk installation missing {name}")
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        raise RuntimeError("FFmpeg is required")
    subprocess.run([python, "-c", "import torch; assert torch.cuda.is_available(), 'CUDA GPU required'"],
                   cwd=checkout, check=True)
    config = prepare(output / "inputs")
    results = output / "results"
    results.mkdir(parents=True, exist_ok=True)
    subprocess.run([python, "-m", "scripts.inference",
                    "--inference_config", str(config),
                    "--result_dir", str(results),
                    "--unet_model_path", "models/musetalkV15/unet.pth",
                    "--unet_config", "models/musetalkV15/musetalk.json",
                    "--version", "v15", "--ffmpeg_path", str(Path(ffmpeg).parent)],
                   cwd=checkout, check=True)
    videos = sorted(results.rglob("*.mp4"))
    if not videos:
        raise RuntimeError("MuseTalk returned no MP4 files")
    return videos


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("checkout", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--python", default=sys.executable)
    args = parser.parse_args()
    for video in render(args.checkout, args.output, args.python):
        print(video)
