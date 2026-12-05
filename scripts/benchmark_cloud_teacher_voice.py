"""Opt-in synthetic voice benchmark; only uses the configured Cloud AI route."""
import argparse
import json
import os
import sys
import time
import wave
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

SAMPLE = "Let's solve a simple equation. If x minus two equals five, what should we add to both sides? That's right: two."


def measure(chunks, output, clock=time.monotonic):
    start = clock()
    first = None
    total = 0
    pending = b""
    with wave.open(str(output), "wb") as wav:
        wav.setparams((1, 2, 24000, 0, "NONE", "not compressed"))
        for chunk in chunks:
            if not chunk:
                continue
            if first is None:
                first = clock() - start
            data = pending + bytes(chunk)
            even = len(data) // 2 * 2
            wav.writeframesraw(data[:even])
            total += even
            pending = data[even:]
    if first is None or not total or pending:
        output.unlink(missing_ok=True)
        raise ValueError("Invalid or empty 24 kHz PCM")
    return {"first_audio_seconds": round(first, 3),
            "total_seconds": round(clock() - start, 3),
            "audio_seconds": total / 48000}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("--run-cloud", action="store_true")
    args = parser.parse_args()
    if not args.run_cloud or os.getenv("ROBO_AI_PROVIDER", "").strip().lower() != "vertex":
        parser.error("Explicit --run-cloud and ROBO_AI_PROVIDER=vertex are required")
    from tutor import stream_tutor_speech
    args.output.mkdir(parents=True, exist_ok=True)
    result = measure(stream_tutor_speech(SAMPLE, "English", "female", "normal"),
                     args.output / "teacher.wav")
    (args.output / "metrics.json").write_text(json.dumps(result, indent=2))
    print(json.dumps(result))


if __name__ == "__main__":
    main()
