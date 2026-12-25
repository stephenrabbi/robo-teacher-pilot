# Phase 22 — opt-in school library

The new /school-library path is disabled by default. Set ROBO_SCHOOL_LIBRARY_ENABLED=true **on an approved staging environment only** and restart the existing server. The classroom link appears before the subject grid; turn the flag off to remove both link and routes. No paid provider, database, learner login, microphone or camera is added. Existing classroom, enrolment and avatar workflows stay unchanged.

The library offers 801 school lesson entries, 1,199 questions and draft coverage of 504 class–subject–term cells. These figures do not represent full syllabus or independently approved content. Curriculum and language review remain separate from this integration's acceptance. The interface provides typed supported questions, board restoration and in-memory practice, not a new live avatar.

## Verification
- node --test tests/school-library.test.cjs
- node scripts/build_school_library.mjs --check (after installing existing lab dependencies)
- python -m unittest discover -s tests -p test_school_library_api.py
- node tests/school_library_browser_qa.cjs (with an enabled local server on port 8767 and Playwright/Chromium installed; CHROMIUM_PATH can select the binary)

Gate, compression, lesson selection and model tests passed. Full app import was blocked in the development environment by missing Twilio; the Chromium launcher was present but its executable was missing. Therefore full classroom and browser acceptance are pending. Do not enable on production before they pass.
