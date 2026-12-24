# Robo-Teacher free avatar laboratory

An isolated browser-only prototype, not part of the production classroom or deployed to Render. The goal is to prove that local neural lip sync can work using a recording already available to the browser. It does not generate speech, do recognition, or answer questions. No microphone permission, user accounts, uploads or hosted avatar endpoints. It uses the MIT Talking Avatar SDK, the built-in Microsoft Rocketbox female model, and Three.js, with local assets and an origin-restricted CSP. Do not replace the branded teacher avatar without approval.

## Run locally

Use Node 18+ (prefer a maintained LTS), npm and Python if using the static preview server:

```sh
cd labs/free-avatar
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run build
python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Open http://127.0.0.1:8765. Select a short speech recording you own, load the avatar and play. Verify lip sync, stop, and reset. Restrict the server to loopback; this is not a public deployment. No billing account or API key is needed. Network access is needed initially for the package install. Build output includes the upstream license notices.

## Silero local smoke test

Download the exact Silero source revision listed in the evaluation below. In an isolated virtual environment install `numpy` and `onnxruntime` (tested with 2.5.5 and 1.32.0 respectively). Run `python vad_smoke.py /path/to/silero-vad`. This compares silence to the included upstream speech fixture, not learner audio. This is NOT browser VAD integration; real interruption detection requires echo rejection, microphone permission, resampling and a classroom turn-state policy.

## Integration safety

The SDK plays clip and stream audio itself; the current classroom also outputs teacher audio. Never run both output routes together. Use a single audio owner, invalidate playback on interruption, and do not auto-resume a stale lesson. Confirm the existing diagram checkpoint/restore and answer flow independently. Existing text and voice fallback and approved brand should remain available. No hosted service for minors and no billable service by default.

## Results (24 December 2026)

- Upstream SDK source typecheck/build and 16 unit tests: passed (tests invoked using Node's tsx import because the tsx CLI IPC socket was blocked).
- Lab playback tests: 5 passed; production bundle built successfully.
- Silero ONNX CPU smoke: silence peak 0.0390; speech peak 1.0000; 1414/1875 speech-fixture frames exceeded 0.5.
- Headless Chromium could not start because the installed executable was missing. Physical browser/WebGL, lip-sync quality, Android performance, echo, latency and complete interruption/resume remain unverified.
- Built assets total approximately 2.7 MB uncompressed (including the 3D model, viseme model, app and notices). Vite emitted a JS chunk size warning. Test low-end Android devices before choosing this approach.
- Scope: no live changes and no paid API calls; compute and bandwidth still have a real cost in production.

See [source inventory](../../docs/product/open-source-evaluation-20261224.md).
