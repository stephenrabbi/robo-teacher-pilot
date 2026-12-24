(() => {
  // The current learner must actively acknowledge permission. A browser flag is not verified parental consent.
  const CONSENT_KEY = 'roboTeacherPrivacyConsentV2';
  const LEGACY_CONSENT_KEY = 'roboTeacherPrivacyConsentV1';
  const EXTERNAL_KEY = 'roboTeacherExternalContentV1';

  function getChoice(key) {
    try { return localStorage.getItem(key); } catch (_) { return null; }
  }
  function setChoice(key, value) {
    try { localStorage.setItem(key, value); } catch (_) {}
  }
  function externalContentAllowed() { return getChoice(EXTERNAL_KEY) === 'allow'; }

  function showExternalPlaceholder(url, title) {
    const frame = document.getElementById('mediaFrame');
    const replay = document.getElementById('mediaReplay');
    const source = document.getElementById('mediaSource');
    if (!frame || !replay) return;
    frame.classList.add('hidden');
    frame.removeAttribute('src');
    replay.classList.remove('hidden');
    replay.replaceChildren();
    const box = document.createElement('div');
    box.className = 'external-content-consent';
    const heading = document.createElement('strong');
    heading.textContent = title || 'External learning content';
    const text = document.createElement('p');
    text.textContent = 'This simulation is provided by a third party (for example PhET). Loading it may allow that provider to receive technical data and use cookies or similar storage. It will not load until you allow optional external content.';
    const allow = document.createElement('button');
    allow.type = 'button';
    allow.textContent = 'Allow and open simulation';
    allow.addEventListener('click', () => {
      setChoice(EXTERNAL_KEY, 'allow');
      replay.classList.add('hidden');
      frame.src = url;
      frame.classList.remove('hidden');
      updateBannerState();
    });
    box.append(heading, text, allow);
    replay.appendChild(box);
    if (source) source.textContent = 'External content blocked until you choose to allow it.';
  }

  window.RoboTeacherPrivacy = {
    externalContentAllowed,
    requestExternalContent: showExternalPlaceholder,
  };

  function clearOnboarding() {
    ['learnerNickname','learnerCode'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.value = '';
    });
    const consent = document.getElementById('learnerConsent');
    if (consent) consent.checked = false;
    document.getElementById('learnerNickname')?.focus();
  }

  function clearDeviceData() {
    if (!confirm('Clear Robo-Teacher data saved in this browser on this device? This removes local preferences, saved lessons, local learner names and continuity data. It does not automatically delete server-side pilot records.')) return;
    try {
      Object.keys(localStorage).filter(k => k.startsWith('roboTeacher')).forEach(k => localStorage.removeItem(k));
      Object.keys(sessionStorage).filter(k => k.startsWith('roboTeacher')).forEach(k => sessionStorage.removeItem(k));
    } catch (_) {}
    location.reload();
  }

  function buildBanner() {
    if (document.getElementById('privacyConsentBanner')) return;
    const banner = document.createElement('aside');
    banner.id = 'privacyConsentBanner';
    banner.className = 'privacy-consent-banner compact-privacy-banner';
    banner.setAttribute('aria-label','Privacy and cookie choices');
    banner.innerHTML = `
      <div>
        <strong>Privacy choices</strong>
        <p>Essential storage keeps your learning session working. Optional external simulations stay blocked unless you allow them.</p>
        <a href="/classroom/cookie-policy.html">Cookie Policy</a>
      </div>
      <div class="privacy-consent-actions">
        <button type="button" data-choice="essential">Essential only</button>
        <button type="button" data-choice="allow" class="primary-consent">Allow simulations</button>
        <button type="button" data-action="clear-device">Clear device data</button>
      </div>`;
    document.body.appendChild(banner);
    banner.querySelector('[data-choice="essential"]').addEventListener('click', () => {
      setChoice(EXTERNAL_KEY, 'essential');
      banner.classList.add('hidden');
    });
    banner.querySelector('[data-choice="allow"]').addEventListener('click', () => {
      setChoice(EXTERNAL_KEY, 'allow');
      banner.classList.add('hidden');
    });
    banner.querySelector('[data-action="clear-device"]').addEventListener('click', clearDeviceData);
    if (getChoice(EXTERNAL_KEY)) banner.classList.add('hidden');
  }

  function updateBannerState() {
    const banner = document.getElementById('privacyConsentBanner');
    if (banner && getChoice(EXTERNAL_KEY)) banner.classList.add('hidden');
  }

  function wireConsent() {
    const consent = document.getElementById('learnerConsent');
    const error = document.getElementById('onboardingError');
    const resetPermission = () => {
      if (consent) consent.checked = false;
      try { localStorage.removeItem(CONSENT_KEY); localStorage.removeItem(LEGACY_CONSENT_KEY); } catch (_) {}
    };
    const requireConsent = event => {
      if (consent?.checked) {
        // This is only an acknowledgement; it cannot establish parental identity or legal consent.
        setChoice(CONSENT_KEY, JSON.stringify({version:2, acceptedAt:new Date().toISOString(), verified:false}));
        return true;
      }
      event.preventDefault();
      event.stopImmediatePropagation();
      if (error) {
        error.textContent = 'Please confirm the privacy and permission statement before continuing.';
        error.classList.remove('hidden');
      }
      consent?.focus();
      return false;
    };
    ['startLearning','resumeLearning','hearFounder'].forEach(id => {
      document.getElementById(id)?.addEventListener('click', requireConsent, true);
    });
    // Never carry one learner's permission across reloads or a shared device's learner change.
    resetPermission();
    ['changeLearner','clearOnboarding','pitchClearButton'].forEach(id => {
      document.getElementById(id)?.addEventListener('click', resetPermission, true);
    });
    ['learnerNickname','learnerCode','learnerClass'].forEach(id => {
      const field = document.getElementById(id);
      field?.addEventListener('input', resetPermission);
      field?.addEventListener('change', resetPermission);
    });

    document.getElementById('clearOnboarding')?.addEventListener('click', clearOnboarding);
    document.getElementById('clearQuestion')?.addEventListener('click', () => {
      const q = document.getElementById('question'); if (q) { q.value=''; q.focus(); }
    });
    document.getElementById('clearPracticeAnswer')?.addEventListener('click', () => {
      const a = document.getElementById('practiceAnswer'); if (a) { a.value=''; a.focus(); }
    });
    document.getElementById('privacyChoices')?.addEventListener('click', () => {
      const banner = document.getElementById('privacyConsentBanner');
      if (banner) banner.classList.remove('hidden');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildBanner();
    wireConsent();
  });
})();