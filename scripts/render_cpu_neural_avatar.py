"""Offline neural avatar proof: existing teacher + existing Nigerian English narration."""
import argparse
import base64
import json
import subprocess
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--seconds", type=float, default=3)
    parser.add_argument("--full-clip", action="store_true")
    parser.add_argument("--step", type=int, choices=range(5), default=0)
    parser.add_argument("--warm-repeat", action="store_true")
    args = parser.parse_args()
    if not 0.5 <= args.seconds <= 15:
        parser.error("seconds must be between 0.5 and 15")
    output = args.output.resolve()
    if output.suffix.lower() != ".mp4" or output.exists():
        parser.error("output must be a new MP4 file")
    from ampixa_talkinghead import Avatar
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory() as tmp:
        tmp = Path(tmp)
        mp3, wav, rendered = tmp / "speech.mp3", tmp / "speech.wav", tmp / "rendered.mp4"
        mp3.write_bytes(base64.b64decode((ROOT / f"remotion-lessons/narration/step-{args.step}.b64").read_text().strip(), validate=True))
        if args.full_clip:
            args.seconds = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", str(mp3)]))
            if not 0.5 <= args.seconds <= 15:
                raise ValueError("Full narration exceeds safe bound")
        subprocess.run(["ffmpeg", "-v", "error", "-i", str(mp3), "-t", str(args.seconds),
                        "-ac", "1", "-ar", "16000", str(wav)], check=True)
        start = time.monotonic()
        avatar = Avatar(str(ROOT / "classroom/assets/ai-maths-teacher.jpg"), renderer="onnx-cpu")
        registered = time.monotonic()
        avatar.speak(str(wav), str(rendered))
        elapsed = time.monotonic() - registered
        probe = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-show_streams",
                                                     "-of", "json", str(rendered)]))
        streams = {s["codec_type"]: s for s in probe["streams"]}
        if not {"video", "audio"} <= streams.keys():
            raise RuntimeError("Expected video and audio streams")
        duration = float(streams["video"]["duration"])
        if abs(duration - args.seconds) > 0.5:
            raise RuntimeError("Unexpected output duration")
        if args.warm_repeat:
            warm = tmp / "warm.mp4"
            warm_start = time.monotonic()
            avatar.speak(str(wav), str(warm))
            warm_elapsed = time.monotonic() - warm_start
            warm_probe = json.loads(subprocess.check_output(["ffprobe", "-v", "error", "-show_streams", "-of", "json", str(warm)]))
            warm_streams = {s["codec_type"]: s for s in warm_probe["streams"]}
            if not {"video", "audio"} <= warm_streams.keys():
                raise RuntimeError("Warm render missing streams")
            warm_duration = float(warm_streams["video"]["duration"])
            if abs(warm_duration - args.seconds) > 0.5:
                raise RuntimeError("Warm render duration mismatch")
            print(json.dumps({"warm_render_seconds": round(warm_elapsed, 2), "warm_video_seconds": warm_duration, "warm_ratio": round(warm_elapsed/warm_duration, 2), "speedup": round(elapsed/warm_elapsed, 2)}))
        import shutil
        shutil.copyfile(rendered, output)
        print(json.dumps({"registration_seconds": round(registered-start, 2),
                          "render_seconds": round(elapsed, 2), "video_seconds": duration,
                          "render_to_video_ratio": round(elapsed/duration, 2),
                          "width": streams["video"]["width"], "height": streams["video"]["height"]}))

if __name__ == "__main__":
    main()
