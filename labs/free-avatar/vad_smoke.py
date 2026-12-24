"""Run the downloaded Silero ONNX model on silence and its upstream speech fixture.
Requires Python 3, numpy, onnxruntime; no cloud, audio output, or learner data.
Usage: python vad_smoke.py /path/to/silero-vad
"""
import sys
import wave
from pathlib import Path
import numpy as np
import onnxruntime as ort

root = Path(sys.argv[1])
session = ort.InferenceSession(
    str(root / "src/silero_vad/data/silero_vad.onnx"),
    providers=["CPUExecutionProvider"],
)

def probabilities(samples):
    state = np.zeros((2, 1, 128), dtype=np.float32)
    context = np.zeros((1, 64), dtype=np.float32)
    result = []
    for start in range(0, len(samples) - 511, 512):
        chunk = samples[start:start + 512].reshape(1, 512)
        data = np.concatenate((context, chunk), axis=1)
        prob, state = session.run(None, {
            "input": data, "state": state, "sr": np.array(16000, dtype=np.int64)
        })
        context = data[:, -64:]
        result.append(float(prob[0, 0]))
    return result

with wave.open(str(root / "tests/data/test.wav")) as wav:
    assert (wav.getnchannels(), wav.getsampwidth(), wav.getframerate()) == (1, 2, 16000)
    samples = np.frombuffer(wav.readframes(wav.getnframes()), dtype="<i2").astype(np.float32) / 32768

silence = probabilities(np.zeros(16000, dtype=np.float32))
speech = probabilities(samples)
assert max(silence) < 0.5, "Silence misclassified as speech"
assert max(speech) > 0.5, "No speech detected in upstream fixture"
print(f"Silence max: {max(silence):.4f}; speech max: {max(speech):.4f}; "
      f"speech frames >0.5: {sum(p > 0.5 for p in speech)}/{len(speech)}")
