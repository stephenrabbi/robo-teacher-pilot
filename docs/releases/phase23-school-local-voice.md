# Phase 23 — local voice for the school library

Set both ROBO_SCHOOL_LIBRARY_ENABLED=true and ROBO_SCHOOL_VOICE_ENABLED=true only in an approved staging environment. Both are false by default. The second flag permits same-origin microphone access only for the school library page. Camera remains denied. No cloud provider, network speech fallback, score persistence, recording or downloads were added.

Choose an installed local English voice (en-NG ranked first, when installed). Read a step; tap Speak a question to pause and begin one explicitly requested local recognition turn. A supported spoken question can be answered aloud and then restore the original board and remaining narrated text. Unsupported questions, errors, unavailable voices and cancelled/hidden-page sessions do not auto-resume. Text remains available. Native language and foreign language lessons intentionally stay text-only pending verified local voices; English voice is not substituted for them.

The existing branded teacher portrait changes to the speaking portrait during local synthesis; this is a speaking indicator, not measured phoneme lip synchronization. The audio-driven 3D avatar and VAD trial remain in the existing universal lab and are not deployed by this change. The new library has no continuous listening or spoken wake phrase yet.

Verification:
- node --test tests/school-voice-flow.test.cjs tests/school-library.test.cjs tests/local-narration.test.cjs labs/free-avatar/local-question.test.mjs
- node scripts/build_school_library.mjs --check
- python -m unittest discover -s tests -p test_school_library_api.py

The controller tests simulate browser callbacks rather than actual audio. Chromium and full production dependencies remain unavailable in the execution environment; physical browser/microphone, real installed Nigerian voice quality and end-to-end full application checks must pass before rollout.
