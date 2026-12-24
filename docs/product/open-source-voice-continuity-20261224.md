# Voice continuity and open-source evaluation — 2026-12-24

## First production-safe increment

Robo-Teacher already has streamed PCM speech from its Google-backed service, browser speech recognition, a lesson controller, saved lesson/whiteboard checkpoints, audio request cancellation and a buffered Maths narration replay. A wholesale rewrite or adding multiple voice stacks would duplicate these components. The first increment is opt-in automatic Maths lesson resumption after a successfully played spoken follow-up. Existing pitch mode behaviour is retained. The optional checkbox is not stored and is cleared when leaving voice mode. Video and worked-example recovery remain manual. Background, stale learner/session/language/lesson/speech ownership and pending-question guards prevent unintended replay. No new microphone access, external service, secret, cost or student-data retention is introduced.

## Upstream evaluation

| Repository | Licence verified | Decision |
|---|---|---|
| https://github.com/interviewflowai/talking-avatar | MIT | Evaluate browser-only avatar in isolated staging; self-host assets, verify model licence, inspect audio playback ownership, maintain existing brand/portraits and reduced-motion/low-power fallback. No hosted avatar activation. |
| https://github.com/livekit/agents | Apache-2.0 | Candidate for real-time turn handling; compare against current Google pipeline before adding a transport. |
| https://github.com/pipecat-ai/pipecat | BSD-2-Clause | Alternative pipeline option; avoid adding both frameworks without clear benefit. |
| https://github.com/snakers4/silero-vad | MIT | Evaluate local VAD on synthetic audio and physical Android; VAD alone cannot distinguish teacher echo from student speech. |
| https://github.com/molly554/whiteboard-ai-tutor | MIT | Reference for validated board operations and state snapshots; demos are recorded, not a complete live voice engine. |
| https://github.com/google-gemini/cookbook | Apache-2.0 | Existing Google-backed speech retained; evaluate Live API cancellation semantics and echo cancellation separately, within existing credits and reviewed provider data terms. |
| https://github.com/Vacademy-io/vacademy_edtech_platform | AGPL-3.0 | Architecture reference only; no source reused. |

No upstream code/dependency or third-party model weights were imported in this increment. Future integration must pin versions, retain licence notices, review dependency and asset licences, and verify provider terms for minors. Do not treat avatar SDK terms as permission for a hosted service. Schools remains existing age-appropriate experience; adult Professional track is not yet implemented.

## Acceptance gates for later stages

1. Use non-personal synthetic audio in staging. Measure actual pause and first-response latency on Android, including slow network and speaker echo.
2. Confirm automatic return restores lesson step, board and remaining narration where available; incomplete buffered speech may replay the current step.
3. Test interruptions while the teacher speaks, explicit pause, failed network, multiple questions, subject change, learner change, permission withdrawal, browser background and microphone disable.
4. Candidate avatar must consume existing teacher speech without duplicate playback. Keep fallback and disable on low power/reduced motion. No student data leaves existing reviewed processing paths.
5. Only deploy tested changes with rollback. Physical-device acceptance remains mandatory; automated tests alone do not verify speech recognition or human-perceived latency.
