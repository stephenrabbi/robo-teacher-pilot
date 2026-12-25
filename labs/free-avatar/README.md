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

## Phase 2: passive neural avatar and classroom audio bridge

Open `http://127.0.0.1:8765/passive-preview.html` after the same local build. This second preview uses a single existing-style Web Audio playback path and a separate visual-only worker. The researcher must supply their own short speech recording (up to 12 seconds); no new audio is generated. The worker uses unmodified MIT inference and rendering code, not the original SDK's audio output.

The staged classroom `app.js` also publishes an optional, fail-open callback only when a developer installs the preview. Both the new PCM stream and the restored Maths buffer notify the observer **after** successful scheduling, including the source start time, offset and request ID. A stop invalidates all earlier visual results without changing the existing audio path. No student microphone data is observed. The worker does not request any external API, upload, or billable credits. Its bounded queue deliberately skips visual work if the device cannot keep up.

### Local classroom integration trial (developer only)

After building, copy the lab `dist/` folder into the local checkout's `classroom/previews/free-avatar-lab/` folder. Run the existing local classroom server from the checkout using synthetic accounts and existing authorized development configuration; do not run learner-data tests against production. The GLB requires WebAssembly for the mesh decoder. The standalone preview permits only the narrow wasm-unsafe-eval CSP token; the existing classroom CSP does not. Before mounting in an isolated local classroom, use a development-only server configuration permitting this token in script-src. Do not change production CSP or enable general unsafe-eval; classroom mounting is still gated on this local browser check. The following opt-in browser-console instructions are for local development only, starting from an idle classroom:

```js
const panel = document.createElement('div');
panel.style.cssText = 'width:260px;height:260px;position:fixed;right:12px;bottom:12px;z-index:1000;background:white';
document.body.append(panel);
const {mountClassroomAvatar} = await import('/classroom/previews/free-avatar-lab/classroom-preview.js');
const disconnectPreview = await mountClassroomAvatar(panel);
// Use the existing teacher controls to test speech, pause, continue, and stop.
// To remove:
disconnectPreview(); panel.remove();
```

Do not copy the generated folder into Git or deploy it publicly. This developer-only hookup does not switch the existing branded avatar, and the classroom has no automatic loader. The default user experience remains unchanged.

### Evidence and limitations

- Separate lab: nine automated tests passed (five original playback tests, four timeline tests).
- Existing classroom regression suite: 48 existing tests plus three added PCM bridge tests passed.
- Build produced the static offline-capable preview and classroom module; runtime browser/WebGL testing remains unverified because the executable is missing in this environment.
- The first prototype analyses finite PCM batches off the main thread. Chunk-boundary visemes, worker latency, queue overruns, perceived synchronisation, real-world phone performance, and pause/stop visual quality still need physical testing. The model's English phoneme training does not establish Nigerian accent or local-language accuracy.
- No hosted avatar minutes, paid API, live deployment, or new infrastructure. The classroom integration is opt-in staging only. If visual processing falls behind, maintain uninterrupted existing sound and the branded fallback.

## Phase 3: local Silero voice activity detector (developer trial)

Uses the original Silero model pinned in the source inventory and ONNX Runtime Web 1.23.2, single-threaded WASM. No external inference service or API key. The original model requires 512 samples at 16 kHz per inference, 64 context samples and recurrent state. Only a user-initiated microphone test can capture audio. Audio frames stay in the browser, in memory, and are never recorded, played back or uploaded by this detector. The classroom's existing speech-recognition provider remains responsible for words and may have its own network requirements.

```sh
# From labs/free-avatar, after npm ci
npm run vad:assets -- /path/to/pinned/silero-vad
npm run vad:smoke -- /path/to/pinned/silero-vad
npm test
npm run build
python -m http.server 8765 --bind 127.0.0.1 --directory dist
```

Use http://127.0.0.1:8765/vad-preview.html. Click Start microphone test and speak; stop the test or leave the page to release the microphone. Assets are copied from the pinned model checkout and installed package; the source checksum is verified. Generated binaries are intentionally ignored in Git. The WASM/model assets are approximately 14 MB (the build also emits a bundled WASM copy); mobile startup and memory must be measured. Review the runtime's third-party notices before distribution. Runtime software is free, not a guarantee of free device bandwidth.

A sustained high-probability run of eight 32 ms frames (256 ms) triggers one candidate. Ten low-probability frames re-arm after silence. The queue drops delayed work rather than piling up microphone frames. The candidate is not proof the speaker is a learner: teacher echo, other voices and background sounds may still trigger it.

### Optional local classroom trial

Use the local-only setup in Phase 2, including the development-only CSP with `wasm-unsafe-eval`. Enable the existing Wake-word feature. First mount advisory mode (no pause):

```js
const {mountClassroomVad} = await import('/classroom/previews/free-avatar-lab/classroom-vad-preview.js');
const stopTrial = await mountClassroomVad({
  base: new URL('/classroom/previews/free-avatar-lab/vad-assets/', location.origin).href,
  onEvent: ({event}) => { if (event) console.log(event); }
});
```

Stop the advisory trial before mounting again. For a supervised **headphone-only** trial, use explicit `allowNaturalPause:true, headphonesConfirmed:true` options, and only where browser-reported echo cancellation is enabled. The staged classroom additionally checks fresh event, active recognition, active Maths lesson, current speaking state, cooldown, no pending confirmation, and foreground visibility. The candidate can pause narration and open the existing follow-up window, but does not submit any question or resume a lesson by itself. Existing recognition and lesson checkpoint logic handle the question and optional continuation. The microphone trial closes when existing listening stops or the page is hidden; remount manually for subsequent trials. Use `stopTrial()` to explicitly close. No automatic loader or production change.

### Evidence (24 December 2026)

- Actual WASM inference on upstream fixture: 1,875 speech frames; maximum silence probability 0.0390417 and maximum speech probability 0.9999984. This is a smoke test, not accuracy data for Nigerian learners.
- 12 lab unit tests and 55 classroom regression/guard tests passed; bundle built successfully.
- No physical browser test was possible in the execution environment; real microphone behaviour, latency, false pauses, echo cancellation, competing SpeechRecognition capture and Android performance remain unverified.
- Existing whiteboard/lesson checkpoint regression tests pass, but real student interruption, Q&A, automatic resume and whiteboard restoration remain to be exercised together. Do not deploy or activate the trial for learners before testing and privacy review.

## Phase 4: conversational teaching continuity

The classroom staging branch now exercises the complete handoff from a developer-trial VAD candidate to the existing speech-intent handler, chat request, answer playback completion and original lesson restoration.

- A genuinely paused current narration takes priority over older lesson history.
- A return restores the exact saved step and suppresses the automatic example/visual timer; stage timers cannot override a newer lesson or active speech.
- A restored diagram stays visible and retains the original nodes or coordinate checkpoint; no redundant voice request is issued just to restore the diagram.
- Question responses are tied to the current lesson object, step, presentation-generation ticket, learner/class/language/session and workspace navigation revision. Old responses cannot replace a newer lesson or push stale history. Error replies leave the original checkpoint in place.
- Manual continuation offers are bound to the original answer step, session, language and speech request.
- Completed buffered narration is resumed at its saved offset without buying/regenerating the original narration. If a complete PCM remainder was not available, recovery still uses the original saved step, not an invented or estimated audio position.

### Repeatable, no-cloud test

From the repository root:

```sh
node --test tests/conversational_lesson_cycle.test.cjs tests/lesson_checkpoints.test.cjs tests/voice_followup_resume.test.cjs
# Run the browser QA against a local static server (all API responses are intercepted):
python -m http.server 8765 --bind 127.0.0.1
# In a separate terminal, with Playwright + Chromium available:
node tests/conversational_lesson_browser_qa.cjs
node tests/lesson_journey_browser_qa.cjs
```

The real-browser test uses a synthetic VAD candidate and transcript, existing prerecorded Robo-Teacher PCM, and a silent mocked answer playback fixture. It does not open a real microphone, call the production tutor, or generate narration. The browser-only test exercises actual Web Audio pause/resume timing and validates the restored text, history depth and lack of repeated original speech request. The current local headless Chromium result restored the original narration offset at approximately 0.201 seconds; the nested question, reload, exact-step return and learner reset test passed separately. Human speech/microphone, answer accuracy, avatar motion quality, echo cancellation, actual network latency and Android hardware still require supervised physical testing.

The broader classroom test suite passed 128 of 129 tests; the one unrelated pre-existing Supabase adapter test expects a different validation error message. No Supabase identity code or test was changed. No production merge, new provider, or billing was activated.

Additional browser regression: existing guided coordinate plotting, table interaction and lesson return passed at viewport widths 375, 390, 768 and 1280 pixels. These are simulated screen sizes, not physical Android tests.

## Phase 5: actual browser execution and mobile-oriented improvements

The local headless Chromium browser now executes both browser pipelines and the combined classroom handoff. No remote API, learner record or paid service is involved. Browser tests use the existing Robo-Teacher prerecorded PCM narration and the pinned Silero upstream speech fixture as a *simulated* microphone, not a real student. Recognised words and tutor replies are still mocked.

### Improvements

- Switched to Silero's official 16 kHz OP15 model at the same pinned commit (SHA-256 `59892301a48e373121ff29ef512598b4e5ff7ebba1a461e05d490fb3c21b354b`). The loader retains its local filename. It is 1,250,932 bytes vs the previous ~2.2 MB model. All 1,875 speech-fixture frames matched exactly (maximum probability difference 0; zero threshold-decision differences). Reproduce with `npm run vad:parity -- /path/to/pinned/silero-vad`.
- Configured Vite to use ONNX Runtime's external local WASM entry so the build no longer emits a second ~12 MB WASM copy; the runtime still loads one ~12 MB WASM binary on demand. Full lab build is about 16 MB uncompressed. Existing classroom does not load this bundle by default.
- Low-cost device/viewport mode caps 3D rendering to 1.25 device-pixel ratio (verified at DPR 2) and nominal 30 fps. This is a render budget, not a measured phone frame rate. Desktop keeps the existing cap of 2.
- Neural visual inference publishes partial results in 200 ms blocks and cancels old-generation work. Stable timeline references cache coarticulation segments and retain long-held visemes. The lab-only diagnostic measures actual smoothed viseme morph influence after the renderer applies it, not merely model predictions.
- Microphone startup cancellation, device-ended cleanup, stop callbacks and track release are verified. No microphone starts automatically or continues after disabling the trial. Existing recogniser/provider still owns speech transcription.

### Test commands

From the repository root (after preparing model assets and building the lab):
```sh
python -m http.server 8767 --bind 127.0.0.1
# Separate terminal, with Playwright Chromium installed:
node tests/free_avatar_vad_browser_qa.cjs
node tests/free_avatar_classroom_browser_qa.cjs
```

Optional environment: `ROBO_CHROMIUM_PATH` for an alternative local Chromium executable, `ROBO_SILERO_SOURCE` for the pinned source checkout, and `ROBO_LAB_ORIGIN` for the local server (defaults to http://127.0.0.1:8767). Only use a local server with synthetic data. Browser test routes block external HTTP requests; every application API is mocked in the combined test. The static QA server does not modify or assess production CSP.

### Recorded evidence, 24 December 2026

| Check | Result |
|---|---|
| Standalone actual rendered avatar | PASS: GLB/WebGL loaded; rendered mouth morph moved during existing narration; pause, continue and stop returned mouth to neutral |
| Mobile viewport render budget | PASS: DPR 2 browser viewport (390 × 844 CSS px) measured canvas ratio 1.25 |
| Earlier vs tuned lab time from Play click to observed movement | about 1.7 s vs 0.374 s in the final run; different render conditions and diagnostic thresholds, not a formal speedup benchmark or measured audio-to-mouth sync error |
| Actual VAD runtime | PASS: model, WASM, microphone track and AudioWorklet processed Chromium fake-microphone speech; observed event after ~634 ms from Start click |
| Microphone cleanup | PASS: normal stop and cancellation of startup left all test tracks ended |
| Combined staging classroom | PASS: actual local VAD candidate paused original Web Audio, synthetic recognised question used mocked tutor response; original PCM resumed at 2.964 s without another narration request; mic released and 3D avatar unmounted |
| External requests | Zero in final browser tests |
| Lab regression tests | 14/14 |
| Classroom regression tests | 128/129; one unchanged unrelated Supabase error-message assertion |

These results establish the browser functionality, not conversational accuracy, actual audio/visual synchronisation tolerance, echo rejection with a physical microphone, or physical Android performance. Before releasing this lab code, carry out a supervised real-device test using headphones and then speakers; verify permission-denied and offline fallback, latency, battery/thermal load, and child-data obligations. Keep hosted photorealistic avatar services disabled for school learners. No new paid provider or production deployment was activated.

## Phase 6 — private device acceptance, 24 December 2026

The new `acceptance.html` is a standalone, local-only scripted fixture. It retains the current branded image by default and lets the tester explicitly load the experimental Rocketbox avatar. It plays existing approved classroom recordings; it does not generate speech, transcribe learner audio, or call a tutor API. With explicit headphone confirmation and verified echo cancellation, local VAD can pause the lesson. The scripted sample answer then plays on the same audio output; original audio and board are restored at the saved offset. Reset and page hiding release microphone and audio. No production route or paid provider is enabled. The packaged build can be served from a loopback-only local server.

After asset preparation and build, visit `/labs/free-avatar/dist/acceptance.html` on the local QA server. Run `node tests/free_avatar_acceptance_browser_qa.cjs` from the repository root with the pinned Silero fixture and Chromium. Browser QA passed manual checkpoint/answer/board restoration, actual model/renderer mouth movement, synthetic microphone interruption, released tracks, and zero external requests. The prior Supabase test mismatch was resolved by stating the required `getUser` method in the existing invalid-client exception; the authentication gate remains disabled. Classroom JS regression: 129/129. Real Android microphone/speaker performance and live recognition/AI answers are not established by these tests.

## Phase 7 — local question flow (24 December 2026)

The private acceptance page now accepts a typed question after a lesson interruption. A deliberately bounded local equation responder supports solution, next step, and balanced-equation explanations; unknown questions are rejected instead of fabricating answers. Existing check and step narration is reused only when it matches the answer. The explanation is written only, with a manual Continue button; matching spoken recordings resume the original lesson and restore its whiteboard automatically. No new generated audio or external AI requests.

The optional on-device recognizer checks the selected language with `SpeechRecognition.available({langs:[lang],processLocally:true})`, requires an already-installed language pack, explicitly sets `processLocally=true`, and has no cloud fallback or automatic pack download. Nigerian English is the default; UK and US English are opt-in alternatives. VAD shuts off before recognition begins. The captured transcript is held only in the test input and requires review before answering. Reset, page hide, failure, completion and timeout clean up the recognizer. Availability and actual transcription depend on the device; browser API compatibility and language support are not guaranteed.

Evidence: 17/17 lab unit tests, 129/129 classroom JS tests, both private browser acceptance tests passed using real Web Audio, actual local VAD/3D rendering and a **mocked** on-device transcription API. No external HTTP requests were observed in those tests. New browser test: `node tests/free_avatar_question_browser_qa.cjs`. This is not general AI tutoring, physical-device speech recognition, or production rollout. The physical Android test remains a release gate.

## Phase 8 — universal lesson conversation core (25 December 2026)

`classroom/lesson-conversation.mjs` defines a validated lesson descriptor (product, level, subject, topic, steps, reviewed question aliases, answer text, board, optional matching recording key) and a reusable conversation session. The engine has no subject allowlist, network calls, learner storage, or generated answers. School levels JSS1–SS3 are accepted; Professional is separately labelled adult learning, not a live age-verification implementation. Content must be independently reviewed before publication. Exact step ownership prevents a stale answer or checkpoint restoring another subject or lesson after switching/resetting.

The private `universal.html` trial includes eight original teaching samples spanning all six school levels and adult learning: Mathematics, English, Basic Science, Digital Technologies, Physics, Economics, Biology and Project Management. These demonstrate portability, not complete syllabus coverage or verified topic-to-grade mapping. Curriculum expansion should use the official NERDC subject offering (https://nerdc.org.ng/eCurriculum/Doc/NERDC-approved-subjects-notice.pdf) and reviewed topic/grade material. The existing equations audio preview also delegates its supported answers to the common content engine. The other lessons are text-based with optional local-only voice question capture; only the existing Mathematics recordings have verified matching audio. User can resume exactly at the interrupted step. No remote STT fallback and no automatic pack download. No paid service or production deployment was enabled.

QA: 134/134 classroom unit tests; 17/17 lab unit tests; Chromium mobile viewport browser test across eight sample lessons passed step and whiteboard restore, out-of-context question rejection, mocked local recognizer cancellation, zero external requests. Prior equation question and local VAD / animated avatar acceptance browser tests also passed. Actual Android transcription, full spoken tutoring for every subject, complete curriculum content and production integration remain pending. Run `node tests/universal_lesson_browser_qa.cjs` from the repository root with a local static server and Chromium.

## Phase 9 — curriculum catalogue and director snapshot bridge (25 December 2026)

The new `curriculum.html` private preview lists the 2025 NERDC Junior/Senior secondary subject offerings by class, including optional, religion, language and trade choices. The notice describes phased implementation starting with JSS1/SS1; listings are planning choices, not a claim that every grade has already switched. Source: https://www.nerdc.gov.ng/content_manager/Press%20Release%20On%20New%20FG%20Curriculum.pdf (pp. 2–3, 8 September 2025). Adult learning is a separate preview selection. Content-pending subjects show no lesson link.

`scripts/export_conversation_curriculum.py` deterministically exports one worked example per existing `curriculum.CURRICULUM` entry (JSS1: 14, JSS2: 18, JSS3: 15) from `practice_generator`. The random source is patched only for the offline export, not live assessment/security. Run `python scripts/export_conversation_curriculum.py --check` to detect stale exports. This gives 47 worked examples, not comprehensive topic coverage or curriculum validation. The 16 additional sample lessons include original English reading examples based on existing subject tutor objectives and introductory content in school and adult disciplines, pending educator review. The preview labels each as a sample or worked example and uses offline question answering. `classroom/lesson-context-adapter.mjs` reads the existing director's {text,steps,index} shape into a separate universal session, maintaining original step ownership, without modifying the director. The adapter is not invoked automatically by production.

QA: 138 classroom unit tests and 17 lab tests passed; the curriculum navigation, eight-lesson trial, Maths question preview, and actual classroom director snapshot bridge passed browser QA (synthetic data and mocked recognition where applicable, zero external requests). No new hosting, paid calls, student data, or production release. Remaining: reviewed full topic/grade coverage beyond the existing Maths examples, more real lesson content, actual device recognition, matching narration for each lesson, and a safe live integration with the existing audio/visual state machine.

## Phase 10 — local narration and broader subject examples (25 December 2026)

The universal preview now offers explicit installed local English speech synthesis for any lesson step and supported answer. `classroom/local-narration.mjs` checks the selected voice's `localService === true` on every utterance, never falls back to an unspecified/remote voice, prefers available Nigerian English in the selector ordering, and handles no-voice/error/timeout with readable text. It does not acquire the microphone. Voice capture and narration are mutually excluded by the preview's controls. An interruption cancels the old speech queue; successful answer playback can restore the original board/step and restart the saved remainder from the last browser-reported valid word boundary or the current sentence if unavailable. This is text-boundary resume, not sample-accurate audio seeking; some words may repeat. Cancellation, step/lesson change, reset and page hiding invalidate older playback. The existing portrait gets a speaking indicator, not neural lip-sync: browser SpeechSynthesis does not expose PCM to the passive avatar renderer. No new voice recordings, remote TTS, or API usage. Documentation: https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService.

Added 15 original introductory examples in business studies, hygiene, creative arts, French, agriculture, geography, accounting, marketing, literature, technical drawing, visual arts, music education, horticulture, and adult data analysis/software development. The catalogue now contains 78 items (47 existing Maths worked examples + 31 original sample lessons). They are draft teaching examples, not complete syllabus coverage, official grade mapping, or pronunciation training. Adult courses remain separate in the private preview. All new content needs educator review before production.

QA: 142 classroom unit tests; 17 lab tests; four Chromium acceptance scripts passed (new narration lifecycle, curriculum navigation, eight-lesson universal preview, and equation question preview). Narration and speech-recognition lifecycle tests use mocked browser events; no actual voice quality or phone performance claim. Browser tests recorded zero external requests. Production remains unchanged. Real local voice availability, formal Nigerian English quality, neural mouth-sync for non-Maths lessons and physical Android acceptance are still pending.

## Phase 11 — universal audio-driven avatar and interruption trial (25 December 2026)

The private universal preview now accepts an explicitly authorised matching teacher-speech file for the current lesson step or reviewed answer (up to 5 MB and 12 seconds), decodes it locally, and uses one Web Audio output. The optional 3D renderer observes that same PCM through the existing passive avatar. `recorded-narration.mjs` cancels stale starts and saves a Web Audio offset on interruption, then plays the remainder when the answer finishes. The original branded portrait is preserved and used for browser text-to-speech, which does not provide decoded PCM to the renderer. User approvals and selected buffers are reset when changing/restarting lessons or steps; no files are uploaded, permanently stored or generated. This is a teacher-provided audio path, not a newly recorded voice library or full speech synthesis/lip-sync for all subjects.

The `interrupt-trial.mjs` gate is opt-in, single-interruption, requires headphones and confirmed device echo cancellation, and uses the existing local Silero WASM implementation. It stops and releases its microphone before pausing the current lesson. If the tester additionally opts in, a supported installed on-device recognizer attempts to open after interruption, and the tester is instructed to repeat their question once ready. No cloud fallback, continuous recognition, automatic wake-word commitment, or physical echo-rejection claim. If the detector/recognizer fails, the original manual and typed controls remain. Every change/reset/stop/hide releases playback and capture; a new trial requires an explicit action.

QA: 145 classroom unit tests, 17 lab tests, and five Chromium browser scripts passed. The new browser test used real rendered mouth morphs, Web Audio, the local Silero detector with Chromium fake microphone, and mocked question recognition. The existing Maths recordings were used only as synthetic audio fixtures on a Government test page, not published as matching Government content. The answer completed and the original lesson/board returned; the recorded playback resumed at a nonzero saved offset (about 0.324 s in the observed run); all fake microphone tracks ended. The other four regression browser scripts passed after waiting for catalogue-linked content to render. Zero external network requests in tests. Catalogue remains at 78 items (no new production-quality recordings or curriculum expansion in this phase). Actual Android mic, speaker echo, Nigerian English voice quality, exact physical audio/mouth sync and general AI tutoring remain unverified. Main/live application unchanged; no new paid service.

## Phase 12 — optional local neural speech adapter (25 December 2026)

The private preview can now request short, prepared lesson/answer text as PCM WAV from a same-origin, loopback-only Python server. No learner question transcript is sent to this endpoint. Speech is divided into bounded chunks; one Web Audio output also drives the existing passive 3D model. Interruption invalidates pending work, retains the active decoded chunk and its offset, and resumes it without generating the already-buffered chunk again. If still generating, the current chunk may be requested again. The server permits only same-origin localhost POSTs, validates JSON and WAV size/format/duration, limits concurrent Piper processes, times out synthesis and discards temporary files. Browser stop invalidates audio immediately; an already-started local subprocess may continue until its timeout. No remote fallback, automatic model installation/download, cloud keys or paid calls. Text and approved recordings still work without an engine.

Research candidates (not bundled):
- [YarnGPT2](https://huggingface.co/saheedniyi/YarnGPT2) — Nigerian-language/accent candidate. Approximately 0.4B parameters; BF16 weights alone are roughly 800 MB, excluding runtime memory. Confirm exact checkpoint, voice rights and offline hardware feasibility before use. Not tested here.
- [Piper](https://github.com/OHF-Voice/piper1-gpl) — local ONNX voice engine, GPL-3.0; [official CLI](https://github.com/OHF-Voice/piper1-gpl/blob/main/docs/CLI.md). The preview calls an independently installed Piper process using its file-based CLI. Engine and voice model/config are not distributed. Every model has its own rights; review its model card and source recordings before commercial or student use. The inspected British English voice example is not Nigerian English.
- [Kokoro](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX) — smaller quantized model candidate, but no verified Nigerian accent among the reviewed voices. Not integrated.

For private testing only, install Piper 1.9.2 separately if already-approved and practical, place a rights-reviewed model and matching .onnx.json on the PC, and run `python labs/free-avatar/local_preview_server.py --root labs/free-avatar/dist --model /absolute/path/voice.onnx --confirm-voice-rights`. Without those options the server remains usable with speech disabled. Use the explicit Check local voice button. This checks installation/configuration, not model inference or voice quality. Actual synthesis, model availability, license suitability, speed and phone acceptance remain unverified; the CLI reloads the model each chunk. Downloads/hardware may incur costs; no model download has been initiated. This is a desktop/USB-forwarded developer trial, not standalone Android inference. Do not collect or use learner data. Production and catalogue unchanged (78 draft examples).

QA: 150 classroom JS tests (including five new adapter tests), 17 lab unit tests, and three Python protocol/validation tests passed. A private Chromium browser test using existing WAV fixtures (not real Piper synthesis) passed actual avatar mouth rendering, answer playback, original board restoration and nonzero resume offset (0.271 s), with two same-origin synthesis requests and zero external requests. Previous recording/real Silero VAD browser regression passed again using fake microphone and mocked recognition. Build passed. No new paid service or production deployment.

## Phase 13 — all core school planning slots and Nigerian voice readiness (25 December 2026)

Thirty-two original two-step drafts fill the previously empty core planning slots across JSS1–SS3 and SS1–SS3, plus missing senior Physics, Chemistry and Biology slots. All drafts have a worked or conceptual example, a prepared question and answer, and exact original board/step restoration. They are examples, not approved curriculum coverage or term/grade validation. Existing 47 JSS Maths worked examples are unchanged; the 110-item total comprises 47 Maths worked examples plus 63 original samples (107 school items and 3 adult items). No paid service or student data used.

| Class | Slots with examples | Listed slots | Core slots with examples |
| --- | ---: | ---: | ---: |
| JSS1 | 10 | 20 | 9/9 |
| JSS2 | 10 | 20 | 9/9 |
| JSS3 | 10 | 20 | 9/9 |
| SS1 | 11 | 36 | 4/4 |
| SS2 | 12 | 36 | 4/4 |
| SS3 | 9 | 36 | 4/4 |

62/168 school class–subject slots now contain at least one example. 39/39 Core-labelled slots have examples, and 106 slots remain empty (electives, language, religion, trades and other pathways). These are catalogue planning slots based on the existing subject registry, not official syllabus coverage, and the 2025 curriculum is phased. The subject and coverage-status filters distinguish pending entries; Adult learning (18+) remains separate. Source: [Federal Ministry of Education curriculum notice](https://nerdc.gov.ng/content_manager/pdf_files/Press%20Release%20On%20New%20FG%20Curriculum.pdf).

### Nigerian voice feasibility
[YarnGPT2's model card](https://huggingface.co/saheedniyi/YarnGPT2/blob/main/README.md) lists English, Yoruba, Igbo and Hausa, Apache-2.0 metadata and a separate AudioTokenizerV2/WavTokenizer decoding stage. The [upstream repository](https://github.com/saheedniyi02/yarngpt) reports training on Nigerian media and open audio; do not presume that voice, training-content and commercial-use rights are cleared solely by the repository/model license. The [decoder repository](https://huggingface.co/novateur/WavTokenizer-medium-speech-75token/tree/main) lists two medium checkpoint alternatives at about 1.75 GB each. The YarnGPT2 example uses a separately downloaded large checkpoint; its size/compatibility is not established by the medium file listing. Thus model weights alone underestimate storage/RAM; actual latency, voice quality, runtime compatibility and licence suitability remain untested. No new model or decoder files downloaded, no cloud voice service called.

Run `python labs/free-avatar/yarn_readiness.py` (or `python yarn_readiness.py` in the downloadable preview). It reports available dependency metadata and required local file presence; optional paths/rights confirmation are described in `--help`. It never imports model code, installs or downloads dependencies, loads weights, makes network calls or claims that inference succeeded. Current environment lacks Torch, Transformers, Torchaudio, OuteTTS, uroman, Inflect and local model/decoder files. No YarnGPT2 adapter or actual voice is activated; use existing text/device narration or approved recordings in the meantime. A subsequent isolated inference benchmark must use a vetted pinned checkout, compatible dependencies/decoder and independently reviewed voices, with no learner data.

QA: 152 classroom/adapter JavaScript tests, 17 lab JavaScript tests and five Python tests pass (174 total); Vite build passes. New browser acceptance assertions cover the core/pending filters and JSS1 science/SS3 physics question restoration, but the browser could not launch in this environment (Chromium binary missing). Physical device QA and actual Nigerian speech synthesis remain pending. Main/live unchanged.

## Phase 14 — full registry breadth, including language and trade choices (25 December 2026)

Added 118 original two-step introductory drafts: 100 for previously empty elective, vocational, religious studies, science/business and humanities slots, and 18 written Nigerian-language examples (one each in Yoruba, Igbo and Hausa per school class). The existing 110 examples are retained. Every draft offers a specific prepared question/answer and example with original lesson step/board restoration. These are short introductions, not complete topics or approved curriculum alignment.

| Class | Class–subject slots with examples | Listed slots | Nigerian language choice samples |
| --- | ---: | ---: | ---: |
| JSS1 | 20 | 20 | 3 |
| JSS2 | 20 | 20 | 3 |
| JSS3 | 20 | 20 | 3 |
| SS1 | 36 | 36 | 3 |
| SS2 | 36 | 36 | 3 |
| SS3 | 36 | 36 | 3 |

Registry totals: 168/168 class–subject planning slots contain at least one draft (39/39 marked Core; trade and language choices separately grouped), zero empty slots. There are 228 examples: 225 school (47 existing Maths worked examples + 178 original school samples) and three adult samples. The 168 slots are not all courses a single learner takes, and filling the slots does NOT mean all topics in the NERDC curriculum are taught. The subject offering notice lists phased implementation and optional pathways. Source: https://www.nerdc.gov.ng/content_manager/Press%20Release%20On%20New%20FG%20Curriculum.pdf (8 September 2025). The adult product remains separately labelled and unchanged.

Nigerian language samples are individual written lessons within the existing single Nigerian Languages choice slot, with basic common phrases corroborated by the Nigerian Embassy, The Hague, *Nigeria at a Glance*, p.108 (https://nigerianembassythehague.nl/wp-content/uploads/2023/11/Nigeria-at-a-glance-Digital-Version-3_compressed.pdf) and KAS's language reference (https://www.kas.de/en/web/nigeria/static-contents-detail/-/content/kleines-woerterbuch-nigerianischer-sprachen). Spelling, dialect, tones, grammar and grade mapping require native-speaker educator review. English explanations, not full instruction in those languages. French and Arabic are also written drafts. The preview disables device English TTS and unverified local neural TTS for language-subject lessons; approved matching teacher recordings and text remain available. English question recognition, if installed, is still optional. No pronunciation or recognition in these languages has been validated. Trade samples are conceptual only, no hazardous installation, repair, tools, chemical treatments or animal-health procedures. Religious studies are descriptive and respect different beliefs.

QA: 153 classroom/adapter JS tests, 17 lab JS tests, five Python tests (175 total) passed; Vite build passed. Added coverage assertions for 168/168 slots, separately listed language choices, all 118 new draft questions, examples and restoration. Updated Chromium browser acceptance script for the empty pending filter and language speech guard; unable to run because Chromium executable is unavailable in the current workspace. Native pronunciation, qualified educator review and physical device acceptance remain release gates. No learner data, no model download, no new paid service and no main/live deployment.

## Phase 15 — term-based English draft curriculum and formative assessment (25 December 2026)

Added 18 original, three-step English Studies/Language lessons for JSS1–JSS3 (two per class per term). Each contains a learning objective, explanation/method, original worked example and a prepared interruption question. The proposed term placement is a developer draft for educator review, not official NERDC grade/term mapping. NERDC's earlier English Studies curriculum (https://nerdc.gov.ng/content_manager/jss/jss1-3_english_studies.pdf) informs the selection of reading, grammatical accuracy and writing topics (e.g. pp. 26 and 30); oral language and literature breadth, additional topics, contemporary revised syllabus and actual educator validation remain incomplete. The existing 2025 subject-list notice (https://nerdc.gov.ng/content_manager/Press%20Release%20On%20New%20FG%20Curriculum.pdf) describes phased implementation and subject choices rather than a term scheme. Keep all existing catalogue examples including those without assigned terms. Adult product remains separate.

New subject-neutral assessment state machine in classroom/lesson-assessment.mjs validates option keys and unique question IDs, accepts one answer per question, rejects stale submissions and early advancing, gives feedback only after marking, reports score and missed items, allows a missed-only retry or a full restart. Case differences are intentionally allowed for spelling/capitalisation checks; exact NFC duplicates fail validation. This is low-stakes local formative practice, not a secured exam: answers are present in the bundled client code, no accounts, scores stored only in page memory, reload discards results. No AI API, learner identity, remote marking or billing.

The 83-question bank comprises 47 original Mathematics questions (one per existing repository JSS term-topic worked example; no claim of full mastery assessment) and 36 English questions (two per new lesson), including original passages. Correct answers and explanations are authored, pending teacher review. Term filter allows First/Second/Third Term or unassigned drafts. Lesson page links to practice when available; a subject card with a selected term links to all available questions for that term. See answer feedback, review each relevant lesson, retry missed items. Term counts:

| Class | Maths questions T1/T2/T3 | English questions T1/T2/T3 |
| --- | --- | --- |
| JSS1 | 4 / 4 / 6 | 4 / 4 / 4 |
| JSS2 | 8 / 4 / 6 | 4 / 4 / 4 |
| JSS3 | 6 / 5 / 4 | 4 / 4 / 4 |

Total catalogue: 246 examples (243 school, 3 adult), 168/168 registry class–subject slots contain draft content. No claim every official topic, subject term or assessment is complete. Other subjects retain their earlier sample lessons but do not yet have authored markable assessments. Existing optional narration/interrupt/whiteboard links retained. Launch using the local preview server, open curriculum.html, choose class, subject and term, then practice. No spend or new dependency.

QA: 159 classroom/adapter/assessment JS tests (including a simulated document test of actual assessment page handlers), 17 lab JS tests, five Python protocol/readiness tests (181 total) passed; Vite build passed. Real browser QA script verifies term selection, score and retry, and reset on reload, but could not execute due to missing Chromium binary in this workspace. Physical Android QA, native voice modelling, full term/subject coverage and educator review remain pending. No main/live deployment.

## Phase 16 — term-based science and digital technology drafts (25 December 2026)

Added 54 original, three-step term lesson drafts with 108 original multiple-choice formative questions, worked examples, contextual answer and board restoration. Each of the 54 selected class–subject–term planning slots has one new draft and two questions; this is breadth, not syllabus completion. The existing 246 examples and 83 practice questions remain. Total 300 examples (297 school and three adult), 191 practice questions. All 168 earlier class–subject slots still contain introductory samples. Term labels are proposals pending educator verification, not official schedules.

| Subject | Levels | New drafts | New questions |
| --- | --- | ---: | ---: |
| Basic Science (Intermediate Science registry choice) | JSS1–JSS3 | 9 | 18 |
| Digital Technologies | JSS1–SS3 | 18 | 36 |
| Physics | SS1–SS3 | 9 | 18 |
| Chemistry | SS1–SS3 | 9 | 18 |
| Biology | SS1–SS3 | 9 | 18 |

JSS science theme selection is informed by NERDC's earlier Basic Science and Technology curriculum (https://www.nerdc.gov.ng/content_manager/jss/jss1-3_basic_science_technology.pdf, e.g. pp. 3, 5–6, 31). The 2025 subject offering notice (https://www.nerdc.gov.ng/content_manager/Press%20Release%20On%20New%20FG%20Curriculum.pdf, p.3) lists Digital Technologies as a core senior subject and Physics, Chemistry and Biology as science choices; phased implementation applies. No claim of official term/grade mappings, complete current syllabus or educator signoff. Digital and senior science lesson sequences were selected as original progressive introductory teaching drafts. All chemistry, electricity and equipment lessons are conceptual/paper exercises; no practical hazardous procedures. All data are fictional examples, no student records. Professional remains separate.

The existing lesson and term Practice links now support all five additional subjects. Fixed the hard-coded assessment scope label so non-English/Maths subjects show their own names. Practice uses in-page memory only; no paid service, student data, network scoring or new dependencies.

QA: 160 classroom/adapter/assessment JS tests, 17 lab JS tests and five Python tests (182 total) pass; Vite build passes. Each STEM term slot verified, each new lesson's question and exact board restore checked, and every quiz question tested with both correct and incorrect choices across bounded assessment batches. Browser acceptance script now covers SS2 Physics Ohm's law, answer restoration, lesson-linked quiz and scope label; actual browser run unavailable because Chromium binary is missing. Native voice, real Android and educator acceptance remain pending. No main/live deployment.

## Phase 17 — humanities, history and business term-based drafts (25 December 2026)

Added 72 original short, two-step term lessons and 144 original formative multiple-choice questions. All three terms of SS1–SS3 now have one new draft for each of Government, Economics, Commerce, Accounting, Geography, Nigerian History and Literature in English; JSS1–JSS3 Nigerian History has one new draft in each term as well. There are 372 examples (369 school, three adult), 335 questions, and 144 proposed term drafts overall (18 English, 54 STEM, 72 humanities/business). All previously filled 168 registry class–subject slots remain populated. Term placements are developer proposals, requiring teacher review, not confirmed NERDC grade/term topic mapping or full syllabus coverage.

| Subject | Classes | New term drafts | New questions |
| --- | --- | ---: | ---: |
| Government | SS1–SS3 | 9 | 18 |
| Economics | SS1–SS3 | 9 | 18 |
| Commerce | SS1–SS3 | 9 | 18 |
| Accounting | SS1–SS3 | 9 | 18 |
| Geography | SS1–SS3 | 9 | 18 |
| Literature in English | SS1–SS3 | 9 | 18 |
| Nigerian History | JSS1–SS3 | 18 | 36 |

Subject references: [NERDC 2025 subject offerings and phased implementation, p.3](https://www.nerdc.gov.ng/content_manager/Press%20Release%20On%20New%20FG%20Curriculum.pdf); [NERDC earlier JSS History introduction, p.3](https://www.nerdc.gov.ng/content_manager/jss/jss1-3_historyf.pdf) informs historical evidence, local communities, settlement patterns, material culture, variable political structures and inter-group relations. Historical milestones corroborated by [Nigerian Embassy in Germany, Government and politics](https://nigeriaembassygermany.org/about-nigeria/government/) and [Nigerian Embassy, Manila, Our History](https://www.nigeria-manila.org/history/). The lessons use original illustrative scenarios, numerical examples and short fictional literary excerpts, rather than copied texts, official assessment items, or personal financial/legal advice. Actual legal or financial decisions need appropriate professional review; classroom exercises are conceptual. Historical interpretation and cultural context need educator review.

The existing lesson-link and term-link formative assessment flow supports the new content; answer marking is local and ephemeral. The UI can label all subject assessments and restore the original interrupted whiteboard. No added provider, licence, network scoring, learner account, real learner data or new paid services.

QA: 161 classroom/adapter/assessment JS tests, 17 lab JS tests and five Python tests pass (183 total). Build passes; all new class/subject/term combinations, question links, both correct and wrong quiz choices in bounded batches, supported interruption answer and board restoration are tested. The private browser acceptance script adds a JSS3 Nigerian History example; browser binary still missing, so browser/Android acceptance and voice model validation remain pending. Main/live unchanged.

## Phase 18 — citizenship, religion, agriculture, business and trade choices (25 December 2026)

Added 180 original two-step conceptual lesson drafts and 360 formative questions. Each selected class–subject–term planning cell has one new draft and two concept-recognition questions (definition and illustrative scenario). Total: 552 examples (549 school, three adult), 695 questions and 324 proposed term drafts. All 168 registry class–subject slots still have examples; neither this figure nor the draft count indicates complete syllabus coverage.

| Subject or choice | Classes | New drafts | New questions |
| --- | --- | ---: | ---: |
| Agriculture | SS1–SS3 | 9 | 18 |
| Business Studies (legacy registry slot) | JSS1–JSS3 | 9 | 18 |
| Social and Citizenship / Citizenship and Heritage Studies | JSS1–SS3 | 18 | 36 |
| Christian Religious Studies | JSS1–SS3 | 18 | 36 |
| Islamic Studies | JSS1–SS3 | 18 | 36 |
| Solar photovoltaic installation and maintenance | JSS1–SS3 | 18 | 36 |
| Fashion design and garment making | JSS1–SS3 | 18 | 36 |
| Livestock farming | JSS1–SS3 | 18 | 36 |
| Beauty and cosmetology | JSS1–SS3 | 18 | 36 |
| Computer hardware and GSM repairs | JSS1–SS3 | 18 | 36 |
| Horticulture and crop production | JSS1–SS3 | 18 | 36 |

Subject offerings informed by [NERDC 2025 notice](https://www.nerdc.gov.ng/content_manager/Press%20Release%20On%20New%20FG%20Curriculum.pdf) and [Basic and Senior Secondary Education Curriculum Offerings](https://www.nerdc.gov.ng/content_manager/Basic%20and%20Senior%20Secondary%20Education%20Curriculum%20Offerings.pdf). Trade and religion options are choices, not all compulsory for one learner; phased implementation applies. Business Studies is retained from the existing registry as a legacy planning slot; the new JSS offerings notice does not list it separately. These original proposed term placements require educator verification against applicable school schemes. Religious studies describe traditions respectfully without devotional requirements. Vocational lessons are conceptual paper-based scenarios; no hazardous procedures, electrical work, device disassembly, chemical treatment or animal medical instructions. No individualised legal, medical or financial guidance. School lessons use fictional examples only; adult Professional remains separate. No new service, account, model or paid dependency.

QA: 162 classroom/adapter/assessment JS tests, 17 lab JS tests and five Python tests (184 total) pass. Vite build passes with existing large avatar bundle warning. Term/lesson question links, quiz scoring, supported contextual answers and exact board restoration verified. Browser check added for JSS2 solar energy and power; browser binary unavailable, so real Android/browser acceptance, live audio and educator review remain pending. No main/live deployment.

## Phase 19 — senior mathematics, English and Technical Drawing (25 December 2026)

Added 72 original three-step lesson drafts, two per selected class–subject–term cell, with 144 independently worded formative multiple-choice questions. All three terms in SS1, SS2 and SS3 have new work in General Mathematics, English Language, Further Mathematics and Technical Drawing. Total: 624 examples (621 school, three adult), 839 questions and 396 proposed term drafts; all 168 registry class–subject slots remain populated. This is not full syllabus coverage.

| Subject | Classes | New drafts | New questions |
| --- | --- | ---: | ---: |
| General Mathematics | SS1–SS3 | 18 | 36 |
| English Language | SS1–SS3 | 18 | 36 |
| Further Mathematics | SS1–SS3 | 18 | 36 |
| Technical Drawing | SS1–SS3 | 18 | 36 |

[NERDC's approved senior subject offering notice, p. 3](https://www.nerdc.gov.ng/content_manager/Press%20Release%20On%20New%20FG%20Curriculum.pdf) identifies General Mathematics and English Language as core, and Further Mathematics and Technical Drawing as science choices. The [NERDC revised senior curriculum page](https://nerdc.gov.ng/content_manager/new_senior_curriculum_home.html) links to individual class curriculum portals, which could not be retrieved in this review. Term placements in this release are original proposals, not verified official grade/term schemes; topic content and assessments require educator signoff. Sample passages and fictional numerical examples are original and use no learner records. Mathematical finance examples are classroom computations only. No changes to JSS lessons or Adult Professional.

Added six original, offline canvas sketches (scales, circles, perpendicular/parallel lines, three separate orthographic views, cube net and circle tangent). Accessible descriptions and worked-example text accompany each diagram. These are conceptual teaching sketches, not fabrication drawings. The sketch is shown only at its associated worked step; an answered interruption hides it and resume restores it with the original board. No paid dependency, model, external image or provider.

QA: 164 classroom/adapter/assessment JS tests, 17 lab JS tests and five Python tests (186 total) pass. Vite build passes with the existing large avatar bundle warning. Each new term assessment supplies four questions, and every question is tested for right and wrong scoring. Diagram mapping, mocked canvas drawing, accessibility label and restoration tested. Actual browser QA attempted but Chromium launcher lacks /usr/lib/chromium/chromium; browser/Android, real voice and educator validation remain pending. Main/live unchanged.

## Phase 20 — health, arts, home management, nutrition and marketing (25 December 2026)

Added 72 original three-step term lesson drafts and 144 formative questions, one draft and two questions per selected class–subject–term cell. Total catalogue: 696 examples (693 school, three adult), 983 questions and 468 proposed term drafts. All 168 registry slots still contain sample content. 432 of the 504 class–subject–term planning cells now contain at least one term-labelled entry, including the existing JSS Maths worked examples. This measures term presence, not actual syllabus completion. Remaining 72 cells: Nigerian Languages, French and Arabic across six classes, Music and Catering Craft across SS1–SS3.

| Subject | Levels | Drafts | Questions |
| --- | --- | ---: | ---: |
| Physical & Health Education | JSS1–JSS3 | 9 | 18 |
| Cultural & Creative Arts | JSS1–JSS3 | 9 | 18 |
| Physical Education | SS1–SS3 | 9 | 18 |
| Health Education | SS1–SS3 | 9 | 18 |
| Foods & Nutrition | SS1–SS3 | 9 | 18 |
| Visual Arts | SS1–SS3 | 9 | 18 |
| Home Management | SS1–SS3 | 9 | 18 |
| Marketing | SS1–SS3 | 9 | 18 |

[NERDC's 2025 approved offerings notice](https://www.nerdc.gov.ng/content_manager/Press%20Release%20On%20New%20FG%20Curriculum.pdf) lists the junior core subjects and separate senior subject choices. Proposed term placements are original and require local educator verification, not official scheme maps. Basic hygiene concepts informed by [WHO safer food principles](https://www.who.int/docs/default-source/food-safety/five-keys-to-safer-food-poster/5keys-en.pdf); health and nutrition lessons are conceptual literacy, not personalised prescriptions, diagnoses, weight advice, exercise plans or medical treatment. Fictional budgets are arithmetic classroom examples, not financial recommendations. No learner data or protected arts/music material. No new paid providers or services.

Five new original offline canvas illustrations use the existing worked-step whiteboard: alternating pattern, size emphasis, grayscale value, bilateral symmetry and one-point perspective. Accessible descriptions, scoped visibility, hiding on answer and restoration on resume tested. Prior six technical drawing diagrams preserved. No practical hazardous procedures or fabrication specifications.

QA: 166 classroom/adapter/assessment JS tests, 17 lab JS tests and five Python tests (188 total) pass. Vite build passes. New term assessment links and correct/incorrect scoring, conversation restoration and drawing state verified through automated tests. Browser test expanded for Visual Arts illustration, board restoration and practice access; Chromium launch still blocked by missing executable. Real browser and Android acceptance, live voice and educator signoff remain pending. Main/live unchanged.

## Phase 21 — language choices, music and catering; complete term-slot breadth (25 December 2026)

Added 108 original three-step term drafts and 216 formative questions. There are 804 examples (801 school, three adult), 1,199 questions and 576 proposed term drafts. All 168 registry class–subject slots have at least one sample, and all 504 class–subject–term planning cells have at least one term-labelled example. Every Nigerian language choice separately has one new lesson and two questions per class and term. The new catalogue displays the term-presence count. This is introductory breadth, not complete syllabus coverage, official term mapping, educator approval or proof of learner mastery.

| Subject | Classes | Drafts | Questions |
| --- | --- | ---: | ---: |
| Yoruba | JSS1–SS3 | 18 | 36 |
| Igbo | JSS1–SS3 | 18 | 36 |
| Hausa | JSS1–SS3 | 18 | 36 |
| French | JSS1–SS3 | 18 | 36 |
| Arabic | JSS1–SS3 | 18 | 36 |
| Music | SS1–SS3 | 9 | 18 |
| Catering Craft | SS1–SS3 | 9 | 18 |

[NERDC approved offerings notice](https://www.nerdc.gov.ng/content_manager/Press%20Release%20On%20New%20FG%20Curriculum.pdf) identifies Nigerian Language as a choice (Hausa, Igbo or Yoruba), and lists senior French, Arabic, Music and Catering Craft. Sequencing is proposed introductory vocabulary and revision, not verified class-specific language curricula. Reference resources for linguistic orientation: [KAS Small Dictionary of Nigerian Languages](https://www.kas.de/en/web/nigeria/kleines-woerterbuch-nigerianischer-sprachen), [University of Texas Yorùbá Yé Mi](https://coerll.utexas.edu/yemi/), [National Open University linguistics course](https://nou.edu.ng/coursewarecontent/LIN%20112%20MAIN%20TEXT_0.pdf), and [Open University beginners' French](https://www.open.edu/openlearn/languages/french/bon-depart-beginners-french). Context, spelling, regional language variation, Arabic grammar, pronunciation and all grade/term placements require native-speaker/educator review; no claim all examples are independently verified. These are original short written drills with no third-party audio, protected lyrics, melodies, notation of protected compositions, or copied passages. Music lessons cover terms, structure and analysis concepts; no music playback. Catering lessons are conceptual planning, safe-hygiene concepts informed by [WHO safer food principles](https://www.who.int/activities/promoting-safe-food-handling/five-key-to-safer-food/), and fictional records/calculations, not practical hazardous techniques or personal health prescriptions.

Nigerian language choices are isolated in both lesson selection and term assessments. A valid term quiz for the Nigerian Languages slot must include an explicit Yoruba, Igbo or Hausa choice. Unknown or missing language selections are rejected, not combined. The catalogue presents separately labelled practice links, and Arabic quiz options use automatic text direction. Existing written-only guard remains active for all five languages; no local English TTS or unverified neural pronunciation. Approved matching teacher recordings may still be used through the existing workflow. Adult Professional stays separate. No paid provider or dependency added.

QA: 167 classroom/adapter/assessment JS tests, 17 lab JS tests and five Python tests (189 total) pass. Vite build passes with existing large-avatar-chunk warning. Verified all 504 term cells, distinct language lesson selectors and assessments, question scoring and interruption/board restoration. Browser QA expanded for all 504 cells and language isolation; execution attempted but Chromium launcher still lacks the actual executable. Native-speaker/educator approval, actual browser/Android, live voice acceptance and production release remain pending. Existing main/live unchanged.
