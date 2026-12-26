# Phase 24 — optional local 3D teacher and interruption
The school library now has a lazily loaded local 3D teacher and local speech-activity interruption trial. This is not the hosted Talking Avatar product. The existing MIT-licensed SDK, Microsoft Rocketbox assets and Silero VAD are reused, with notices preserved. No hosted avatar, additional paid API, cloud recognition or learner recording upload is added.

## Build and stage
From the repository root:
1. Install the existing pinned lab dependencies with `cd labs/free-avatar && npm ci` (or reuse the already installed dependencies).
2. Run `node prepare-vad-assets.mjs /path/to/pinned/silero-vad` if the local model assets are absent. The script checks the pinned model SHA-256; do not substitute a different model.
3. Run `node build-school-avatar.mjs`. It generates `dist-school-avatar/` and a manifest. Keep the generated runtime beside the deployed lab files; it is not checked into Git and is not required for normal production builds.
4. In an approved staging environment set all three flags `ROBO_SCHOOL_LIBRARY_ENABLED=true`, `ROBO_SCHOOL_VOICE_ENABLED=true`, `ROBO_SCHOOL_AVATAR_ENABLED=true`. Leave them false in production until acceptance. Missing builds fail closed.
5. Open /school-library, select a lesson, load the 3D teacher, confirm permission for a teacher-owned recording matching that step (maximum 12 seconds/5 MB), then play. Native-language lesson clips can be used if approved, but no unvalidated native-language synthesis is introduced.

The avatar observes the same decoded audio played by one Web Audio output. Browser speech synthesis has no audio buffer accessible to this adapter; it retains the branded portrait rather than simulated lip sync. No audio is uploaded. For English narration, confirm headphones and arm the detector before starting narration. It only accepts one speech onset while teaching and playing; it releases the microphone, pauses the original audio, and asks the learner to repeat the question in a separate on-device recognition turn. The timer limits arming to 45 seconds. Unsupported questions and missing local language packs remain manual. Supported spoken answers may resume the saved clip offset after local TTS completes. No always-listening or semantic wake word. Stop, consent revocation, lesson changes and hidden tabs release the mic and audio; clips are cleared on step changes.

The optional build contains about 16 MB total, mostly VAD/WASM; VAD assets load only when armed. The normal library and current classroom remain independent. A separate guarded route serves only manifest-listed types, and permits same-origin WASM only on the optional page/runtime.

## Verification
- `node scripts/build_school_library.mjs --check` from repo root.
- `node --test tests/*.test.cjs`.
- `python -m unittest discover -s tests -p test_school_library_api.py`.
- Verify the generated asset manifest and local model checksums.
- Physical Android acceptance: 3D visible, mouth follows authorised clip, no double audio, arm with headphones, interrupt, mic released, repeat question, answer, resume exact board and saved audio, switch steps and revoke consent, test unsupported browser fallback.

Build and simulated controller/API tests are not equivalent to actual browser or Android acceptance. The development Chromium binary is absent and full app dependencies are unavailable. Do not deploy the optional runtime live yet.
