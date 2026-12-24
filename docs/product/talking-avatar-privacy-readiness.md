# Talking Avatar hosted-rendering readiness and child-data review

Review date: 24 December 2026. Status: **not approved for production; hosted avatar not enabled**. This is a preparatory engineering and privacy checklist, not a signed agreement, provider permission, legal opinion, or a claim that an API grant has been approved. No pupil data or account keys belong in this public repository.

## Proposed architecture

Keep the existing Gemini tutoring, microphone processing, lesson state and whiteboard within Robo-Teacher's current backend. If authorised, use only Talking Avatar Realistic Avatars (audio-driven rendering), send minimal synthetic teacher speech with identifiable references removed, and stream generated teacher audio/video to the learner. Do not connect hosted Voice Agents: the provider's DPA distinguishes this product's retained transcripts from the rendering API's transient processing. No pupil microphone audio, images, school rosters, identifiers or entire lesson transcripts may be sent. Verify output sanitisation, technical connection metadata, secure server-side keys, provider data flow and a clear fallback before any production change.

## Documents reviewed

- https://talking-avatar.dev/terms — general hosted-service age restriction; seek written clarification for business-integrated tutoring for minors.
- https://talking-avatar.dev/privacy — check the operative dated version and scope for children; retrieved text describes customer-built tutoring and customer responsibility but the retrieved version bears 11 January 2027, later than this review date. Do not rely on it as currently effective.
- https://talking-avatar.dev/dpa — version 1 dated 8 December 2026; says it forms part of the customer agreement and applies to hosted services without a separate signature. It describes processor roles, transient realistic-rendering audio/video, session metadata, WebRTC connection data, subprocessors, security and data subject assistance. Verify the operative version and applicability to our account and the Nigeria Data Protection Act; EU SCC language alone does not establish Nigerian transfer compliance.
- https://ndpc.gov.ng/wp-content/uploads/2024/03/Nigeria_Data_Protection_Act_2023.pdf — section 31 includes age and consent verification, parental consent where relying on consent, and limited education/professional exceptions. Do not assume the exception applies to a new vendor. Review lawful basis, notices, high-risk processing/privacy assessment, international transfers, retention and data rights with a qualified professional.

## Activation gates (all pending unless verified)

- [ ] Confirm provider's written permission for B2B tutoring with under-18 end users, without direct minor accounts.
- [ ] Confirm effective terms/privacy/DPA, subprocessors, exact processing locations, Nigerian transfer arrangements, deletion, retention, incident support and account applicability; keep the approved version privately.
- [ ] Document child-focused privacy impact assessment and lawful basis; obtain any required school/operator agreement.
- [ ] Confirm the real data flow and enforce synthetic-only minimised speech, no raw learner input, no direct identifiers or transcript storage, no client API key, and stop/clear audio on learner change or withdrawal.
- [ ] Review staff-verified guardian/authorised school records (private) and implement server-side per-learner permission enforcement and revocation **before** wiring any hosted avatar endpoint. The current checkbox and printable parent/school guide are only an acknowledgement and manual verification procedure, not proof of identity or a server-side authorisation system.
- [ ] Renew specific affirmative permission for the optional hosted avatar after a final notice, not inferred from permission to use the existing classroom. Preserve standard voice/text and do not disadvantage learners who decline.
- [ ] Test in staging with synthetic learners, including denied/withdrawn permission, data minimisation, key security, latency, interruptions and physical mobile acceptance; verify no PII is emitted.
- [ ] Update privacy notice/provider status and approve release only after all preceding gates are satisfied.

## Private permission workflow

Use the parent/school guide in the live classroom. Staff verify the adult identity, age, relationship or authority through existing private records or an appropriate secure channel; document date, reviewer, method, permission scope, notice version, expiry/review and revocation. Keep evidence outside GitHub and provider systems. Do not request document uploads through the learner classroom. Link only a pseudonymous reference in authorised systems, and honour withdrawal. Use existing voice/text in the meantime.

## Provider clarification request (not sent)

To: support@talking-avatar.dev

Subject: Robo-Teacher — Realistic Avatars permission and DPA for Nigerian educational use

EarlyOn-Tech Brainery is a Nigerian registered business developing Robo-Teacher for secondary-school tutoring. We plan to use the Realistic Avatars rendering API only; our existing learning engine would send minimised synthetic teacher speech, not raw pupil microphone recordings, camera images, pupil identifiers or whole conversation transcripts. Our student audience includes minors, and individual learners would not create Talking Avatar accounts.

Please confirm in writing whether your operative hosted-service terms permit this B2B deployment to under-18 learners with appropriate parent/guardian permission and school safeguards. Please confirm the applicable Terms, Privacy Policy and DPA versions for our account, processing and subprocessor locations, international transfer safeguards for Nigeria, retention, deletion and incident response, and whether any additional agreement is required. Is the Realistic Avatars API configured to avoid recording or retaining input/output audio and video and conversation transcripts? We will not activate student usage until the arrangement and our compliance controls are approved.

Thank you, EarlyOn-Tech Brainery.
