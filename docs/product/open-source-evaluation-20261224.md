# Open-source evaluation — 24 December 2026

Budget constraint: zero new cash spend. All 11 repositories below were shallow-cloned to an isolated development workspace at the pinned commits. This is the tracked source tree, not complete commit histories or all independently hosted model downloads. Upstream repositories are not copied into the product repository. Reproducible pins below preserve access independently of the workspace. The lab is a separate experimental branch, not a release.

| Repository | Exact source commit | Root license | Candidate use |
|---|---|---|---|
| [Talking Avatar](https://github.com/interviewflowai/talking-avatar) | 489c0b820b15498d2a0084ed477d11a5aadb8cd0 | MIT | Browser 3D avatar and neural visemes |
| [Silero VAD](https://github.com/snakers4/silero-vad) | 446da2ad95fc90d67a3b12e12ea3f5410b9b3ec4 | MIT | Speech activity detection |
| [LiveKit Agents](https://github.com/livekit/agents) | a1e3c415fa81fb5f2dee61e68ea5eca2fa58fe61 | Apache-2.0 | Turn-taking and interruption design |
| [LiveKit](https://github.com/livekit/livekit) | 30f419cb290863a11421bbaaad201c22dce1d997 | Apache-2.0 | Real-time transport, if necessary |
| [Pipecat](https://github.com/pipecat-ai/pipecat) | 3a1ca191690bc738be8513d537dfc2d1901355b8 | BSD-2-Clause | Streaming speech pipeline, cancellation |
| [Pipecat examples](https://github.com/pipecat-ai/pipecat-examples) | d1d860fde68cfe8f14b351adb61adeec48916bee | BSD-2-Clause | Integration patterns only after checking dependencies |
| [Whisper.cpp](https://github.com/ggml-org/whisper.cpp) | c331e9ca30b539cb5104150cabd654b6d6cd011c | MIT | Local speech recognition candidate; models separate |
| [Excalidraw](https://github.com/excalidraw/excalidraw) | c2afe49b0c37eef1983e65fc6a4a15d873a1fd0c | MIT | Whiteboard interaction and restoration patterns |
| [Whiteboard AI Tutor](https://github.com/molly554/whiteboard-ai-tutor) | 93357a43eba30127d250da009bd9b8d5b3da56e0 | MIT | Voice tutoring and diagram orchestration patterns |
| [Gemini cookbook](https://github.com/google-gemini/cookbook) | ea5c6bda446263bdba48d19d499cb85cc98c47ff | Apache-2.0 | Existing AI integration patterns; API calls can incur costs |
| [Vacademy](https://github.com/Vacademy-io/vacademy_edtech_platform) | b84c1bf8949252047491b3190405cf34eee67af9 | AGPL-3.0 | Architecture reference only; no source incorporation without review |

Root licenses are not a blanket license for every individual asset, model, provider or dependency. Preserve notices and verify asset-level permissions before selecting components. Do not copy proprietary design assets or interfaces.

## Eight candidate improvements and gates

1. Browser-only talking teacher — first lab build completed, physical test pending.
2. Neural mouth movement from existing speech — SDK tested, actual visual sync pending.
3. Voice activity detection — Silero model CPU smoke passed; browser integration pending.
4. Natural interruption — cancellation/echo handling before any deployment.
5. Faster streaming response — benchmark existing path before adding dependencies or infrastructure.
6. Lesson checkpoint and resume — retain existing opt-in Maths flow, test state transitions.
7. Whiteboard restore after question — test original diagram and equation recovery.
8. Local speech recognition fallback — investigate model size, language accuracy and hardware constraints.

Only the first three have lab-level work. Other components are candidates, not features claimed to be implemented. No use of hosted photorealistic avatars in school mode; no new paid providers. Use existing capacity or free credits only after confirming their limits and terms. Free software does not guarantee free production hosting.
