"""Prepare original Maths avatar and synthetic narration for an isolated MuseTalk trial."""
import argparse
import gzip
import json
import shutil
import wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CLIPS = ("simple-equations-intro", "add-two-both-sides", "simple-equations-check")


def prepare(output: Path) -> Path:
    output = output.resolve()
    output.mkdir(parents=True, exist_ok=True)
    portrait = output / "maths-teacher.jpg"
    shutil.copyfile(ROOT / "classroom/assets/ai-teacher-face.jpg", portrait)
    config = {}
    for name in CLIPS:
        pcm = gzip.decompress((ROOT / "classroom_narration" / f"{name}.pcm.gz").read_bytes())
        if not pcm or len(pcm) % 2:
            raise ValueError(f"Invalid 16-bit PCM: {name}")
        audio = output / f"{name}.wav"
        with wave.open(str(audio), "wb") as wav:
            wav.setparams((1, 2, 24000, 0, "NONE", "not compressed"))
            wav.writeframes(pcm)
        config[name] = {"video_path": str(portrait), "audio_path": str(audio)}
    path = output / "inference.json"
    path.write_text(json.dumps(config, indent=2) + "\n", encoding="utf-8")
    return path


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    print(prepare(parser.parse_args().output))
