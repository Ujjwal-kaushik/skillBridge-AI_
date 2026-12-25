/* ============================================================
   SkillBridge AI — Student Login, Social Sign-In, Phone OTP & Visitor Mode
   Clearly labeled Client-Side Demo Auth (persists per-account in localStorage)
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
    google: { label: 'Google', color: '#4285F4' },
    linkedin: { label: 'LinkedIn', color: '#0A66C2' },
    github: { label: 'GitHub', color: '#111827' },
    facebook: { label: 'Facebook', color: '#1877F2' },
    phone: { label: 'Phone', color: '#6D28D9' },
    email: { label: 'Email', color: '#4F46E5' }
  };

  function getInitials(name, fallback) {
    const clean = String(name || '').trim();
    if (!clean) return fallback || 'SB';
    const parts = clean.split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return clean.slice(0, 2).toUpperCase();
  }

  function openSocialStep(provider) {
    const { icon, brandIcon } = window.SkillBridge.icons;
    const meta = PROVIDER_META[provider] || { label: provider, color: '#6D28D9' };

    const body = `
      <div class="auth-demo-note" style="margin-bottom:16px">
        ${icon('info')}
        <span><strong>Demo ${esc(meta.label)} Sign-In:</strong> No real OAuth server is connected on static GitHub Pages. Enter your details below to create or reopen your fixed local ${esc(meta.label)} account.</span>
      </div>
      <form id="auth-social-form" novalidate style="display:flex;flex-direction:column;gap:14px">
        <div class="field">
          <label class="field-label" for="auth-soc-name">Full Name *</label>
          <input class="input" id="auth-soc-name" placeholder="Enter your full name" autocomplete="name" required>
        </div>
        <div class="field">
          <label class="field-label" for="auth-soc-email">${provider === 'github' ? 'GitHub Email or Username *' : `${esc(meta.label)} Email Address *`}</label>
          <input class="input" id="auth-soc-email" placeholder="${provider === 'github' ? 'you@example.com' : `yourname@${provider === 'google' ? 'gmail.com' : 'example.com'}`}" autocomplete="email" required>
        </div>
        <p id="auth-soc-err" class="field-error" style="display:none"></p>
        <button type="submit" class="btn btn-primary btn-block" style="margin-top:4px">
          ${brandIcon(provider)} Continue with ${esc(meta.label)}
        </button>
      </form>
    `;

    window.SkillBridge.ui.openModal({
      eyebrow: `${meta.label} Account • Local Demo`,
      title: `Sign in with ${meta.label}`,
      body,
      footer: `<button type="button" class="btn btn-outline btn-sm" id="auth-back-main">${icon('arrowLeft')} All Sign-In Options</button>`,
      onMount(overlay) {
        overlay.querySelector('#auth-back-main').addEventListener('click', () => openAuthModal('main'));
        overlay.querySelector('#auth-social-form').addEventListener('submit', e => {
          e.preventDefault();
          const name = overlay.querySelector('#auth-soc-name').value.trim();
          const email = overlay.querySelector('#auth-soc-email').value.trim();
          const errEl = overlay.querySelector('#auth-soc-err');
          if (name.length < 2) {
            errEl.textContent = 'Please enter your full name (at least 2 characters).';
            errEl.style.display = 'block';
            return;
          }
          if (email.length < 3) {
            errEl.textContent = `Please enter a valid ${meta.label} email or username.`;
            errEl.style.display = 'block';
            return;
          }
          const res = window.SkillBridge.store.actions.signInWithProvider({ provider, name, email });
          if (!res.ok) {
            errEl.textContent = res.error;
            errEl.style.display = 'block';
            return;
          }
          window.SkillBridge.ui.closeModal();
          window.SkillBridge.ui.toast(`Signed in as ${res.account.name} via ${meta.label}! Your workspace is saved.`, 'success');
        });
      }
    });
  }

  function openPhoneStep() {
    const { icon } = window.SkillBridge.icons;
    let generatedOtp = '';
    let enteredPhone = '';
    let enteredName = '';

    const render = (step) => {
      const body = step === 'phone' ? `
        <div class="auth-demo-note" style="margin-bottom:16px">
          ${icon('info')}
          <span><strong>Demo Phone OTP Login:</strong> No live SMS gateway is connected. After entering your phone number, a simulated 6-digit OTP code will be shown right here so you can test verification.</span>
        </div>
        <form id="auth-phone-form" novalidate style="display:flex;flex-direction:column;gap:14px">
          <div class="field">
            <label class="field-label" for="auth-ph-name">Full Name *</label>
            <input class="input" id="auth-ph-name" placeholder="Enter your full name" value="${esc(enteredName)}" required>
          </div>
          <div class="field">
            <label class="field-label" for="auth-ph-num">Phone Number *</label>
            <input class="input" type="tel" id="auth-ph-num" placeholder="Enter country code & phone number (e.g. +91 ...)" value="${esc(enteredPhone)}" required>
          </div>
          <p id="auth-ph-err" class="field-error" style="display:none"></p>
          <button type="submit" class="btn btn-primary btn-block">${icon('phone')} Send Demo OTP</button>
        </form>
      ` : `
        <div class="auth-demo-note" style="margin-bottom:16px;background:var(--emerald-50);border-color:#a7f3d0;color:var(--navy-900)">
          ${icon('checkCircle')}
          <span>Simulated OTP for <strong>${esc(enteredPhone)}</strong>: <strong class="mono" style="font-size:15px;letter-spacing:.12em;color:var(--emerald-600)">${generatedOtp}</strong></span>
        </div>
        <form id="auth-otp-form" novalidate style="display:flex;flex-direction:column;gap:14px">
          <div class="field">
            <label class="field-label" for="auth-otp-input">Enter 6-Digit OTP *</label>
            <input class="input mono" id="auth-otp-input" maxlength="6" placeholder="000000" style="text-align:center;font-size:20px;letter-spacing:.28em;font-weight:700" required>
          </div>
          <p id="auth-otp-err" class="field-error" style="display:none"></p>
          <button type="submit" class="btn btn-primary btn-block">${icon('checkCircle')} Verify &amp; Sign In</button>
          <button type="button" class="btn btn-ghost btn-xs" id="auth-ph-change">Change phone number</button>
        </form>
      `;

      window.SkillBridge.ui.openModal({
        eyebrow: 'Phone Verification • Local Demo',
        title: step === 'phone' ? 'Login with Phone Number' : 'Verify Your OTP',
        body,
        footer: `<button type="button" class="btn btn-outline btn-sm" id="auth-back-main">${icon('arrowLeft')} All Sign-In Options</button>`,
        onMount(overlay) {
          overlay.querySelector('#auth-back-main').addEventListener('click', () => openAuthModal('main'));
          if (step === 'phone') {
            overlay.querySelector('#auth-phone-form').addEventListener('submit', e => {
              e.preventDefault();
              enteredName = overlay.querySelector('#auth-ph-name').value.trim();
              enteredPhone = overlay.querySelector('#auth-ph-num').value.trim();
              const digits = enteredPhone.replace(/\D/g, '');
              const err = overlay.querySelector('#auth-ph-err');
              if (enteredName.length < 2) {
                err.textContent = 'Please enter your full name.';
                err.style.display = 'block';
                return;
              }
              if (digits.length < 7 || digits.length > 15) {
                err.textContent = 'Please enter a valid phone number (7–15 digits).';
                err.style.display = 'block';
                return;
              }
              generatedOtp = String(Math.floor(100000 + Math.random() * 900000));
              render('otp');
            });
          } else {
            overlay.querySelector('#auth-ph-change').addEventListener('click', () => render('phone'));
            overlay.querySelector('#auth-otp-form').addEventListener('submit', e => {
              e.preventDefault();
              const val = overlay.querySelector('#auth-otp-input').value.trim();
              const err = overlay.querySelector('#auth-otp-err');
              if (val !== generatedOtp) {
                err.textContent = `Incorrect OTP. Please enter ${generatedOtp} (demo code shown above).`;
                err.style.display = 'block';
                return;
              }
              const res = window.SkillBridge.store.actions.signInWithProvider({
                provider: 'phone',
                name: enteredName,
                phone: enteredPhone
              });
              window.SkillBridge.ui.closeModal();
              window.SkillBridge.ui.toast(`Phone verified! Welcome, ${res.account.name}.`, 'success');
            });
          }
        }
      });
    };

    render('phone');
  }

  function openEmailStep() {
    const { icon } = window.SkillBridge.icons;
    const body = `
      <div class="auth-demo-note" style="margin-bottom:16px">
        ${icon('lock')}
        <span><strong>Local Account Storage:</strong> Your email account and all saved progress are stored exclusively in this browser's <code>localStorage</code>.</span>
      </div>
      <form id="auth-email-form" novalidate style="display:flex;flex-direction:column;gap:14px">
        <div class="field">
          <label class="field-label" for="auth-em-name">Full Name (for new accounts)</label>
          <input class="input" id="auth-em-name" placeholder="Enter your full name" autocomplete="name">
        </div>
        <div class="field">
          <label class="field-label" for="auth-em-email">Email Address *</label>
          <input class="input" type="email" id="auth-em-email" placeholder="you@college.edu" autocomplete="email" required>
        </div>
        <div class="field">
          <label class="field-label" for="auth-em-pass">Password *</label>
          <input class="input" type="password" id="auth-em-pass" placeholder="At least 6 characters" autocomplete="current-password" required>
        </div>
        <p id="auth-em-err" class="field-error" style="display:none"></p>
        <button type="submit" class="btn btn-primary btn-block">${icon('logIn')} Sign In / Create Account</button>
      </form>
    `;

    window.SkillBridge.ui.openModal({
      eyebrow: 'Email & Password • Local Account',
      title: 'Continue with Email',
      body,
      footer: `<button type="button" class="btn btn-outline btn-sm" id="auth-back-main">${icon('arrowLeft')} All Sign-In Options</button>`,
      onMount(overlay) {
        overlay.querySelector('#auth-back-main').addEventListener('click', () => openAuthModal('main'));
        overlay.querySelector('#auth-email-form').addEventListener('submit', e => {
          e.preventDefault();
          const name = overlay.querySelector('#auth-em-name').value.trim();
          const email = overlay.querySelector('#auth-em-email').value.trim();
          const password = overlay.querySelector('#auth-em-pass').value;
          const err = overlay.querySelector('#auth-em-err');
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            err.textContent = 'Please enter a valid email address.';
            err.style.display = 'block';
            return;
          }
          if (password.length < 6) {
            err.textContent = 'Password must be at least 6 characters.';
            err.style.display = 'block';
            return;
          }
          const res = window.SkillBridge.store.actions.signInWithProvider({ provider: 'email', name, email, password });
          if (!res.ok) {
            err.textContent = res.error;
            err.style.display = 'block';
            return;
          }
          window.SkillBridge.ui.closeModal();
          window.SkillBridge.ui.toast(`Welcome, ${res.account.name}! Your fixed account workspace is ready.`, 'success');
        });
      }
    });
  }

  function openAccountModal() {
    const sess = window.SkillBridge.store.getSession();
    const acc = sess.account;
    if (!acc) {
      openAuthModal('main');
      return;
    }
    const { icon, brandIcon } = window.SkillBridge.icons;
    const meta = PROVIDER_META[acc.provider] || { label: 'Account' };
    const others = sess.accounts.filter(a => a.id !== acc.id);

    const body = `
      <div class="auth-account-card">
        <div class="auth-avatar">${esc(getInitials(acc.name))}</div>
        <div style="flex:1;min-width:0">
          <div style="font-size:17px;font-weight:800;color:var(--navy-900)">${esc(acc.name)}</div>
          <div style="font-size:13px;color:var(--text-secondary)">${esc(acc.email || acc.phone || 'Local Student Account')}</div>
          <span class="badge badge-purple" style="margin-top:6px">${brandIcon(acc.provider)} Connected via ${esc(meta.label)} (Demo)</span>
        </div>
      </div>

      <p style="font-size:13.5px;color:var(--text-secondary);margin:14px 0 18px;line-height:1.55">
        Your career path, roadmap progress, skills, completed projects, resume builder, and internship applications are saved separately to this fixed account in your browser.
      </p>

      ${others.length ? `
        <div class="career-block-label" style="margin-bottom:8px">Switch Saved Account</div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
          ${others.map(o => `
            <div class="auth-saved-row">
              <div class="auth-avatar auth-avatar-sm">${esc(getInitials(o.name))}</div>
              <div style="flex:1;min-width:0">
                <strong style="font-size:13.5px;color:var(--navy-900);display:block">${esc(o.name)}</strong>
                <span style="font-size:12px;color:var(--text-muted)">${esc(o.email || o.phone)} • ${(PROVIDER_META[o.provider] || {}).label || 'Account'}</span>
              </div>
              <button type="button" class="btn btn-soft btn-xs" data-acc-switch="${esc(o.id)}">Switch</button>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <div style="display:flex;flex-wrap:wrap;gap:10px">
        <button type="button" class="btn btn-outline btn-sm" id="acc-add-new">${icon('plus')} Add Another Account</button>
        <button type="button" class="btn btn-danger-soft btn-sm" id="acc-signout">${icon('logOut')} Sign Out to Visitor Mode</button>
      </div>
    `;

    window.SkillBridge.ui.openModal({
      eyebrow: 'Your Fixed Student Account',
      title: 'Account & Saved Workspace',
      body,
      footer: `<button type="button" class="btn btn-navy btn-sm" data-close-modal>Done</button>`,
      onMount(overlay) {
        overlay.querySelectorAll('[data-acc-switch]').forEach(btn => {
          btn.addEventListener('click', () => {
            window.SkillBridge.store.actions.switchAccount(btn.dataset.accSwitch);
            window.SkillBridge.ui.closeModal();
            window.SkillBridge.ui.toast('Switched account workspace!', 'success');
          });
        });
        overlay.querySelector('#acc-add-new').addEventListener('click', () => openAuthModal('main'));
        overlay.querySelector('#acc-signout').addEventListener('click', () => {
          window.SkillBridge.store.actions.signOut();
          window.SkillBridge.ui.closeModal();
          window.SkillBridge.ui.toast('Signed out. You are now browsing in Visitor Mode.', 'info');
        });
      }
    });
  }

  function openAuthModal(view) {
    const sess = window.SkillBridge.store.getSession();
    if (view === 'account' && sess.account) {
      openAccountModal();
      return;
    }
    const { icon, brandIcon } = window.SkillBridge.icons;
    const saved = sess.accounts || [];

    const body = `
      <p style="font-size:14px;color:var(--text-secondary);line-height:1.58;margin-bottom:16px">
        Sign in to keep a <strong>fixed student account</strong> so your career roadmap, skills, projects, resume, and internship applications stay saved separately whenever you return.
      </p>

      <div class="auth-demo-note" style="margin-bottom:18px">
        ${icon('info')}
        <span><strong>Client-Side Demo Auth:</strong> Social &amp; phone logins are simulated locally inside your browser (no live OAuth/SMS server connected), with real per-account persistence via <code>localStorage</code>.</span>
      </div>

      ${saved.length ? `
        <div class="career-block-label" style="margin-bottom:8px">Your Saved Accounts on This Device</div>
        <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:18px">
          ${saved.map(o => `
            <div class="auth-saved-row">
              <div class="auth-avatar auth-avatar-sm">${esc(getInitials(o.name))}</div>
              <div style="flex:1;min-width:0">
                <strong style="font-size:13.5px;color:var(--navy-900);display:block">${esc(o.name)}</strong>
                <span style="font-size:12px;color:var(--text-muted)">${esc(o.email || o.phone)} • ${(PROVIDER_META[o.provider] || {}).label || 'Account'}</span>
              </div>
              <button type="button" class="btn btn-primary btn-xs" data-saved-login="${esc(o.id)}">Continue</button>
              <button type="button" class="btn btn-ghost btn-xs" data-saved-del="${esc(o.id)}" aria-label="Remove saved account">${icon('trash')}</button>
            </div>
          `).join('')}
        </div>
      ` : ''}

      <div class="auth-providers-grid">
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
        <button type="button" class="auth-provider-btn" data-auth-provider="phone">
          <span style="color:var(--purple-700);display:inline-flex">${icon('phone')}</span> <span>Login with Phone Number</span>
        </button>
        <button type="button" class="auth-provider-btn" data-auth-provider="email">
          <span style="color:var(--navy-800);display:inline-flex">${icon('mail')}</span> <span>Login with Email &amp; Password</span>
        </button>
      </div>

      <div class="auth-divider"><span>or browse freely without an account</span></div>

      <button type="button" class="btn btn-outline btn-block auth-visitor-btn" id="auth-visitor-continue">
        ${icon('user')} Continue as Visitor (No Login Required)
      </button>
    `;

    window.SkillBridge.ui.openModal({
      eyebrow: 'SkillBridge AI • Student Account',
      title: 'Welcome! Sign In or Continue as Visitor',
      body,
      onMount(overlay) {
        overlay.querySelectorAll('[data-auth-provider]').forEach(btn => {
          btn.addEventListener('click', () => {
            const p = btn.dataset.authProvider;
            if (p === 'phone') openPhoneStep();
            else if (p === 'email') openEmailStep();
            else openSocialStep(p);
          });
        });

        overlay.querySelectorAll('[data-saved-login]').forEach(btn => {
          btn.addEventListener('click', () => {
            window.SkillBridge.store.actions.switchAccount(btn.dataset.savedLogin);
            window.SkillBridge.ui.closeModal();
            window.SkillBridge.ui.toast('Welcome back! Loaded your saved account workspace.', 'success');
          });
        });

        overlay.querySelectorAll('[data-saved-del]').forEach(btn => {
          btn.addEventListener('click', () => {
            window.SkillBridge.store.actions.deleteAccount(btn.dataset.savedDel);
            openAuthModal('main');
            window.SkillBridge.ui.toast('Removed saved local account.', 'info');
          });
        });

        overlay.querySelector('#auth-visitor-continue').addEventListener('click', () => {
          window.SkillBridge.store.actions.continueAsVisitor();
          window.SkillBridge.ui.closeModal();
          window.SkillBridge.ui.toast('Exploring as Visitor! Sign in anytime from the header to keep a fixed account.', 'info');
        });
      }
    });
  }

  function renderHeaderAuth() {
    const sess = window.SkillBridge.store.getSession();
    const acc = sess.account;
    const { icon } = window.SkillBridge.icons;
    const desktopSlot = document.getElementById('header-auth-slot');
    const mobileSlot = document.getElementById('mobile-auth-slot');

    if (desktopSlot) {
      if (acc) {
        desktopSlot.innerHTML = `
          <button type="button" class="auth-chip-btn" id="open-account-btn" title="Manage account">
            <span class="auth-avatar auth-avatar-xs">${esc(getInitials(acc.name))}</span>
            <span class="auth-chip-name">${esc(acc.name.split(' ')[0])}</span>
          </button>
        `;
      } else {
        desktopSlot.innerHTML = `
          <button type="button" class="btn btn-glass btn-sm" id="open-login-btn">
            ${icon('logIn')} Login
          </button>
        `;
      }
      const btn = desktopSlot.querySelector('button');
      btn && btn.addEventListener('click', () => openAuthModal(acc ? 'account' : 'main'));
    }

    if (mobileSlot) {
      if (acc) {
        mobileSlot.innerHTML = `
          <button type="button" class="btn btn-glass btn-block" id="mobile-account-btn">
            <span class="auth-avatar auth-avatar-xs">${esc(getInitials(acc.name))}</span>
            ${esc(acc.name)} • Account
          </button>
        `;
      } else {
        mobileSlot.innerHTML = `
          <button type="button" class="btn btn-glass btn-block" id="mobile-login-btn">
            ${icon('logIn')} Login / Student Account
          </button>
        `;
      }
      const mBtn = mobileSlot.querySelector('button');
      mBtn && mBtn.addEventListener('click', () => {
        const drawer = document.getElementById('mobile-drawer');
        const backdrop = document.getElementById('mobile-backdrop');
        drawer && drawer.classList.remove('is-open');
        backdrop && backdrop.classList.remove('is-open');
        openAuthModal(acc ? 'account' : 'main');
      });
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
