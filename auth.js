/* ============================================================
   SkillBridge AI — Live Auth Modal (Supabase Auth + Visitor Mode)
   Email/Password active immediately; OAuth & Phone OTP wired to Supabase
   ============================================================ */
(function () {
  window.SkillBridge = window.SkillBridge || {};

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const PROVIDER_META = {
    google: { label: 'Google' },
    linkedin: { label: 'LinkedIn' },
    linkedin_oidc: { label: 'LinkedIn' },
    github: { label: 'GitHub' },
    facebook: { label: 'Facebook' },
    phone: { label: 'Phone' },
    email: { label: 'Email' }
  };

  function getInitials(name, fallback) {
    const clean = String(name || '').trim();
    if (!clean) return fallback || 'SB';
    const parts = clean.split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  }

  function hasLiveBackend() {
    return Boolean(window.SkillBridge.backend && window.SkillBridge.backend.isAvailable());
  }

  function openEmailStep(defaultMode) {
    const { icon } = window.SkillBridge.icons;
    let mode = defaultMode === 'signup' ? 'signup' : 'signin';

    const render = () => {
      const isSignup = mode === 'signup';
      const body = `
        <div class="tabs-bar" style="margin-bottom:16px">
          <button type="button" class="tab-btn ${!isSignup ? 'is-active' : ''}" id="auth-tab-signin">Sign In</button>
          <button type="button" class="tab-btn ${isSignup ? 'is-active' : ''}" id="auth-tab-signup">Create Account</button>
        </div>
        <div class="auth-demo-note" style="margin-bottom:16px;background:var(--purple-50);border-color:var(--purple-200)">
          ${icon('lock')}
          <span>${hasLiveBackend()
            ? '<strong>Connected to Supabase Cloud Database:</strong> Your fixed student account syncs across devices securely.'
            : '<strong>Offline Mode:</strong> Supabase SDK is unreachable right now; account will save locally in this browser.'}</span>
        </div>
        <form id="auth-email-form" novalidate style="display:flex;flex-direction:column;gap:14px">
          ${isSignup ? `
            <div class="field">
              <label class="field-label" for="auth-em-name">Full Name *</label>
              <input class="input" id="auth-em-name" placeholder="Enter your full name" autocomplete="name" required>
            </div>` : ''}
          <div class="field">
            <label class="field-label" for="auth-em-email">Email Address *</label>
            <input class="input" type="email" id="auth-em-email" placeholder="Enter your email address" autocomplete="email" required>
          </div>
          <div class="field">
            <label class="field-label" for="auth-em-pass">Password *</label>
            <input class="input" type="password" id="auth-em-pass" placeholder="${isSignup ? 'Create a password (min 6 chars)' : 'Enter your password'}" autocomplete="${isSignup ? 'new-password' : 'current-password'}" required>
          </div>
          <p id="auth-em-err" class="field-error" style="display:none"></p>
          <button type="submit" class="btn btn-primary btn-block" id="auth-em-submit">
            ${icon('logIn')} ${isSignup ? 'Create Fixed Account' : 'Sign In'}
          </button>
        </form>
      `;

      window.SkillBridge.ui.openModal({
        eyebrow: 'Email & Password • Cloud Synced',
        title: isSignup ? 'Create Your Student Account' : 'Sign In to Your Account',
        body,
        footer: `<button type="button" class="btn btn-outline btn-sm" id="auth-back-main">${icon('arrowLeft')} All Sign-In Options</button>`,
        onMount(overlay) {
          overlay.querySelector('#auth-back-main').addEventListener('click', () => openAuthModal('main'));
          overlay.querySelector('#auth-tab-signin').addEventListener('click', () => { mode = 'signin'; render(); });
          overlay.querySelector('#auth-tab-signup').addEventListener('click', () => { mode = 'signup'; render(); });
          overlay.querySelector('#auth-email-form').addEventListener('submit', async e => {
            e.preventDefault();
            const nameEl = overlay.querySelector('#auth-em-name');
            const name = nameEl ? nameEl.value.trim() : '';
            const email = overlay.querySelector('#auth-em-email').value.trim();
            const password = overlay.querySelector('#auth-em-pass').value;
            const err = overlay.querySelector('#auth-em-err');
            const btn = overlay.querySelector('#auth-em-submit');
            err.style.display = 'none';

            if (isSignup && name.length < 2) { err.textContent = 'Please enter your full name.'; err.style.display = 'block'; return; }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Please enter a valid email address.'; err.style.display = 'block'; return; }
            if (password.length < 6) { err.textContent = 'Password must be at least 6 characters.'; err.style.display = 'block'; return; }

            if (hasLiveBackend()) {
              btn.disabled = true;
              btn.textContent = isSignup ? 'Creating account...' : 'Signing in...';
              const res = isSignup
                ? await window.SkillBridge.backend.signUpEmail({ name, email, password })
                : await window.SkillBridge.backend.signInEmail({ email, password });
              btn.disabled = false;
              btn.innerHTML = `${icon('logIn')} ${isSignup ? 'Create Fixed Account' : 'Sign In'}`;

              if (!res.ok) {
                err.textContent = res.error;
                err.style.display = 'block';
                return;
              }
              if (res.needsConfirmation) {
                window.SkillBridge.ui.openModal({
                  eyebrow: 'Verify Email',
                  title: 'Check Your Inbox',
                  body: `<p style="font-size:14.5px;color:var(--text-secondary);line-height:1.65">We sent a confirmation link to <strong>${esc(email)}</strong>. Click it to activate your account, then return and sign in!</p>`,
                  footer: `<button type="button" class="btn btn-primary btn-sm" id="auth-go-signin">Back to Sign In</button>`,
                  onMount(ov) {
                    ov.querySelector('#auth-go-signin').addEventListener('click', () => openEmailStep('signin'));
                  }
                });
                return;
              }
              window.SkillBridge.ui.closeModal();
              window.SkillBridge.ui.toast(`Signed in as ${res.user.email}! Syncing with cloud database...`, 'success');
              return;
            }

            // Offline fallback
            const localRes = window.SkillBridge.store.actions.signInWithProvider({ provider: 'email', name, email, password });
            if (!localRes.ok) { err.textContent = localRes.error; err.style.display = 'block'; return; }
            window.SkillBridge.ui.closeModal();
            window.SkillBridge.ui.toast(`Signed in locally as ${localRes.account.name}.`, 'success');
          });
        }
      });
    };
    render();
  }

  function openPhoneStep() {
    const { icon } = window.SkillBridge.icons;
    let enteredPhone = '';
    let enteredName = '';

    const render = (step) => {
      const body = step === 'phone' ? `
        <div class="auth-demo-note" style="margin-bottom:16px">
          ${icon('info')}
          <span><strong>Supabase Phone OTP:</strong> Enter your number with country code (e.g., <code>+91...</code>). Requires an SMS provider (Twilio/MessageBird) enabled in Supabase Dashboard → Authentication → Providers → Phone.</span>
        </div>
        <form id="auth-phone-form" novalidate style="display:flex;flex-direction:column;gap:14px">
          <div class="field">
            <label class="field-label" for="auth-ph-name">Full Name *</label>
            <input class="input" id="auth-ph-name" placeholder="Enter your full name" value="${esc(enteredName)}" required>
          </div>
          <div class="field">
            <label class="field-label" for="auth-ph-num">Phone Number (with country code) *</label>
            <input class="input" type="tel" id="auth-ph-num" placeholder="e.g. +91 ..." value="${esc(enteredPhone)}" required>
          </div>
          <p id="auth-ph-err" class="field-error" style="display:none"></p>
          <button type="submit" class="btn btn-primary btn-block" id="auth-ph-send">${icon('phone')} Send OTP</button>
        </form>
      ` : `
        <form id="auth-otp-form" novalidate style="display:flex;flex-direction:column;gap:14px">
          <p style="font-size:13.5px;color:var(--text-secondary)">Enter the 6-digit SMS code sent to <strong>${esc(enteredPhone)}</strong>.</p>
          <div class="field">
            <label class="field-label" for="auth-otp-input">6-Digit OTP *</label>
            <input class="input mono" id="auth-otp-input" maxlength="6" placeholder="000000" style="text-align:center;font-size:20px;letter-spacing:.28em;font-weight:700" required>
          </div>
          <p id="auth-otp-err" class="field-error" style="display:none"></p>
          <button type="submit" class="btn btn-primary btn-block">${icon('checkCircle')} Verify &amp; Sign In</button>
          <button type="button" class="btn btn-ghost btn-xs" id="auth-ph-change">Change phone number</button>
        </form>
      `;

      window.SkillBridge.ui.openModal({
        eyebrow: 'Phone Verification • Supabase Auth',
        title: step === 'phone' ? 'Login with Phone Number' : 'Verify SMS OTP',
        body,
        footer: `<button type="button" class="btn btn-outline btn-sm" id="auth-back-main">${icon('arrowLeft')} All Sign-In Options</button>`,
        onMount(overlay) {
          overlay.querySelector('#auth-back-main').addEventListener('click', () => openAuthModal('main'));
          if (step === 'phone') {
            overlay.querySelector('#auth-phone-form').addEventListener('submit', async e => {
              e.preventDefault();
              enteredName = overlay.querySelector('#auth-ph-name').value.trim();
              enteredPhone = overlay.querySelector('#auth-ph-num').value.trim();
              const err = overlay.querySelector('#auth-ph-err');
              const btn = overlay.querySelector('#auth-ph-send');
              err.style.display = 'none';
              if (enteredName.length < 2) { err.textContent = 'Please enter your full name.'; err.style.display = 'block'; return; }
              if (enteredPhone.replace(/\D/g, '').length < 8) { err.textContent = 'Please enter a valid phone number with country code.'; err.style.display = 'block'; return; }
              btn.disabled = true;
              btn.textContent = 'Sending OTP...';
              const res = await window.SkillBridge.backend.sendPhoneOtp(enteredPhone);
              btn.disabled = false;
              btn.innerHTML = `${icon('phone')} Send OTP`;
              if (!res.ok) { err.textContent = res.error; err.style.display = 'block'; return; }
              render('otp');
            });
          } else {
            overlay.querySelector('#auth-ph-change').addEventListener('click', () => render('phone'));
            overlay.querySelector('#auth-otp-form').addEventListener('submit', async e => {
              e.preventDefault();
              const token = overlay.querySelector('#auth-otp-input').value.trim();
              const err = overlay.querySelector('#auth-otp-err');
              const res = await window.SkillBridge.backend.verifyPhoneOtp(enteredPhone, token, enteredName);
              if (!res.ok) { err.textContent = res.error; err.style.display = 'block'; return; }
              window.SkillBridge.ui.closeModal();
              window.SkillBridge.ui.toast('Phone verified & signed in!', 'success');
            });
          }
        }
      });
    };
    render('phone');
  }

  function openAccountModal() {
    const sess = window.SkillBridge.store.getSession();
    const acc = sess.account;
    const sbUser = window.SkillBridge.backend && window.SkillBridge.backend.getUser();
    const isAdmin = window.SkillBridge.backend && window.SkillBridge.backend.isAdmin();

    if (!acc && !sbUser) { openAuthModal('main'); return; }
    const { icon, brandIcon } = window.SkillBridge.icons;
    const name = (acc && acc.name) || (sbUser && sbUser.user_metadata && sbUser.user_metadata.full_name) || (sbUser && sbUser.email) || 'Student';
    const contact = (acc && (acc.email || acc.phone)) || (sbUser && (sbUser.email || sbUser.phone)) || '';
    const provider = (sbUser && sbUser.app_metadata && sbUser.app_metadata.provider) || (acc && acc.provider) || 'email';
    const meta = PROVIDER_META[provider] || { label: provider };

    const body = `
      <div class="auth-account-card">
        <div class="auth-avatar">${esc(getInitials(name))}</div>
        <div style="flex:1;min-width:0">
          <div style="font-size:17px;font-weight:800;color:var(--navy-900)">${esc(name)}</div>
          <div style="font-size:13px;color:var(--text-secondary)">${esc(contact)}</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">
            <span class="badge badge-purple">${brandIcon(provider)} Signed in via ${esc(meta.label)}</span>
            ${sbUser ? `<span class="badge badge-beginner">${icon('checkCircle')} Cloud Synced</span>` : `<span class="badge badge-demo">Local Only</span>`}
            ${isAdmin ? `<span class="badge badge-navy">${icon('shield')} Admin</span>` : ''}
          </div>
        </div>
      </div>

      <p style="font-size:13.5px;color:var(--text-secondary);margin:14px 0 18px;line-height:1.55">
        ${sbUser
          ? 'Your career path, roadmap progress, skills, projects, resume, and internship applications automatically sync to your private Supabase Postgres record.'
          : 'Currently using browser localStorage. Sign in with Email/Password while online to sync across devices.'}
      </p>

      <div style="display:flex;flex-wrap:wrap;gap:10px">
        ${isAdmin ? `<button type="button" class="btn btn-primary btn-sm" id="acc-open-admin">${icon('database')} Open Admin Database</button>` : ''}
        <button type="button" class="btn btn-danger-soft btn-sm" id="acc-signout">${icon('logOut')} Sign Out to Visitor Mode</button>
      </div>
    `;

    window.SkillBridge.ui.openModal({
      eyebrow: 'Your Fixed Student Account',
      title: 'Account & Cloud Sync',
      body,
      footer: `<button type="button" class="btn btn-navy btn-sm" data-close-modal>Done</button>`,
      onMount(overlay) {
        const admBtn = overlay.querySelector('#acc-open-admin');
        admBtn && admBtn.addEventListener('click', () => window.SkillBridge.admin.openAdminPanel());
        overlay.querySelector('#acc-signout').addEventListener('click', async () => {
          if (window.SkillBridge.backend) await window.SkillBridge.backend.signOut();
          window.SkillBridge.store.actions.signOut();
          window.SkillBridge.ui.closeModal();
          window.SkillBridge.ui.toast('Signed out. You are now browsing in Visitor Mode.', 'info');
        });
      }
    });
  }

  function openAuthModal(view) {
    const sess = window.SkillBridge.store.getSession();
    const sbUser = window.SkillBridge.backend && window.SkillBridge.backend.getUser();
    if (view === 'account' && (sess.account || sbUser)) { openAccountModal(); return; }
    const { icon, brandIcon } = window.SkillBridge.icons;

    const body = `
      <p style="font-size:14px;color:var(--text-secondary);line-height:1.58;margin-bottom:14px">
        Sign in to keep a <strong>fixed student account</strong> synced to our Supabase cloud database — your roadmaps, projects, resume, and internship applications stay saved everywhere you log in.
      </p>

      <div class="auth-demo-note" style="margin-bottom:16px;background:var(--emerald-50);border-color:#a7f3d0">
        ${icon('checkCircle')}
        <span><strong>Email &amp; Password</strong> connects live to Supabase right now. Google, LinkedIn, GitHub, Facebook &amp; Phone OTP are wired to real Supabase Auth (enable each provider's API keys in your Supabase Dashboard).</span>
      </div>

      <div class="auth-providers-grid">
        <button type="button" class="auth-provider-btn" data-auth-provider="email">
          <span style="color:var(--purple-700);display:inline-flex">${icon('mail')}</span> <span>Email &amp; Password (Live)</span>
        </button>
        <button type="button" class="auth-provider-btn" data-auth-provider="phone">
          <span style="color:var(--purple-700);display:inline-flex">${icon('phone')}</span> <span>Login with Phone Number</span>
        </button>
        <button type="button" class="auth-provider-btn" data-auth-provider="google">
          ${brandIcon('google')} <span>Continue with Google</span>
        </button>
        <button type="button" class="auth-provider-btn" data-auth-provider="linkedin">
          ${brandIcon('linkedin')} <span>Continue with LinkedIn</span>
        </button>
        <button type="button" class="auth-provider-btn" data-auth-provider="github">
          ${brandIcon('github')} <span>Continue with GitHub</span>
        </button>
        <button type="button" class="auth-provider-btn" data-auth-provider="facebook">
          ${brandIcon('facebook')} <span>Continue with Facebook</span>
        </button>
      </div>

      <p id="auth-main-err" class="field-error" style="margin-top:12px;display:none"></p>

      <div class="auth-divider"><span>or browse freely without an account</span></div>

      <button type="button" class="btn btn-outline btn-block auth-visitor-btn" id="auth-visitor-continue">
        ${icon('user')} Continue as Visitor (No Login Required)
      </button>
    `;

    window.SkillBridge.ui.openModal({
      eyebrow: 'SkillBridge AI • Cloud Student Account',
      title: 'Welcome! Sign In or Continue as Visitor',
      body,
      onMount(overlay) {
        const err = overlay.querySelector('#auth-main-err');
        overlay.querySelectorAll('[data-auth-provider]').forEach(btn => {
          btn.addEventListener('click', async () => {
            err.style.display = 'none';
            const p = btn.dataset.authProvider;
            if (p === 'email') { openEmailStep('signin'); return; }
            if (p === 'phone') { openPhoneStep(); return; }
            if (!hasLiveBackend()) {
              err.textContent = 'Internet connection required for OAuth sign-in.';
              err.style.display = 'block';
              return;
            }
            btn.disabled = true;
            const res = await window.SkillBridge.backend.signInOAuth(p);
            btn.disabled = false;
            if (!res.ok) {
              err.textContent = res.error;
              err.style.display = 'block';
            }
          });
        });

        overlay.querySelector('#auth-visitor-continue').addEventListener('click', () => {
          window.SkillBridge.store.actions.continueAsVisitor();
          window.SkillBridge.ui.closeModal();
          window.SkillBridge.ui.toast('Exploring as Visitor! Sign in anytime from the header to save to the cloud.', 'info');
        });
      }
    });
  }

  function renderHeaderAuth() {
    const sess = window.SkillBridge.store.getSession();
    const acc = sess.account;
    const sbUser = window.SkillBridge.backend && window.SkillBridge.backend.getUser();
    const isAdmin = window.SkillBridge.backend && window.SkillBridge.backend.isAdmin();
    const { icon } = window.SkillBridge.icons;
    const desktopSlot = document.getElementById('header-auth-slot');
    const mobileSlot = document.getElementById('mobile-auth-slot');
    const displayName = (acc && acc.name) || (sbUser && sbUser.user_metadata && sbUser.user_metadata.full_name) || (sbUser && sbUser.email ? sbUser.email.split('@')[0] : '');

    if (desktopSlot) {
      desktopSlot.innerHTML = (acc || sbUser) ? `
        <div style="display:flex;align-items:center;gap:8px">
          ${isAdmin ? `<button type="button" class="btn btn-soft btn-xs" id="header-admin-btn" style="padding:7px 11px">${icon('database')} Admin</button>` : ''}
          <button type="button" class="auth-chip-btn" id="open-account-btn" title="Manage account">
            <span class="auth-avatar auth-avatar-xs">${esc(getInitials(displayName))}</span>
            <span class="auth-chip-name">${esc(displayName.split(' ')[0] || 'Account')}</span>
          </button>
        </div>
      ` : `
        <button type="button" class="btn btn-glass btn-sm" id="open-login-btn">
          ${icon('logIn')} Login
        </button>
      `;
      const adm = desktopSlot.querySelector('#header-admin-btn');
      adm && adm.addEventListener('click', () => window.SkillBridge.admin.openAdminPanel());
      const btn = desktopSlot.querySelector('#open-account-btn, #open-login-btn');
      btn && btn.addEventListener('click', () => openAuthModal((acc || sbUser) ? 'account' : 'main'));
    }

    if (mobileSlot) {
      mobileSlot.innerHTML = (acc || sbUser) ? `
        <div style="display:flex;flex-direction:column;gap:8px">
          ${isAdmin ? `<button type="button" class="btn btn-soft btn-block" id="mobile-admin-btn">${icon('database')} Admin Database</button>` : ''}
          <button type="button" class="btn btn-glass btn-block" id="mobile-account-btn">
            <span class="auth-avatar auth-avatar-xs">${esc(getInitials(displayName))}</span>
            ${esc(displayName || 'Student')} • Account
          </button>
        </div>
      ` : `
        <button type="button" class="btn btn-glass btn-block" id="mobile-login-btn">
          ${icon('logIn')} Login / Student Account
        </button>
      `;
      const closeD = () => {
        document.getElementById('mobile-drawer')?.classList.remove('is-open');
        document.getElementById('mobile-backdrop')?.classList.remove('is-open');
      };
      const mAdm = mobileSlot.querySelector('#mobile-admin-btn');
      mAdm && mAdm.addEventListener('click', () => { closeD(); window.SkillBridge.admin.openAdminPanel(); });
      const mBtn = mobileSlot.querySelector('#mobile-account-btn, #mobile-login-btn');
      mBtn && mBtn.addEventListener('click', () => { closeD(); openAuthModal((acc || sbUser) ? 'account' : 'main'); });
    }
  }

  window.SkillBridge.auth = {
    openAuthModal,
    openAccountModal,
    renderHeaderAuth,
    PROVIDER_META,
    getInitials
  };
})();
