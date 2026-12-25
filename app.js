/* ============================================================
   SkillBridge AI — Main Application Bootstrap, UI & Navigation
   ============================================================ */
(function () {
  window.SkillBridge = window.SkillBridge || {};

  /* ---------------- UI HELPERS: Toast, Modal, Copy ---------------- */
  function toast(message, kind) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const { icon } = window.SkillBridge.icons;
    const type = kind || 'info';
    const iconName = type === 'success' ? 'checkCircle' : type === 'error' ? 'alertTriangle' : type === 'warning' ? 'alertTriangle' : 'info';
    const node = document.createElement('div');
    node.className = `toast is-${type}`;
    node.setAttribute('role', 'status');
    node.innerHTML = `${icon(iconName)}<span>${message}</span>`;
    container.appendChild(node);
    setTimeout(() => {
      node.style.transition = 'opacity 240ms ease, transform 240ms ease';
      node.style.opacity = '0';
      node.style.transform = 'translateY(8px)';
      setTimeout(() => node.remove(), 260);
    }, 3200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => toast(successMsg || 'Copied to clipboard!', 'success'),
        () => fallbackCopy(text, successMsg)
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      toast(successMsg || 'Copied to clipboard!', 'success');
    } catch (_) {
      toast('Select and copy manually (clipboard unavailable).', 'warning');
    }
    ta.remove();
  }

  function openModal({ eyebrow, title, body, footer, onMount }) {
    const overlay = document.getElementById('app-modal');
    if (!overlay) return;
    const { icon } = window.SkillBridge.icons;
    overlay.innerHTML = `
      <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
        <div class="modal-header">
          <div>
            ${eyebrow ? `<div style="font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--purple-300);margin-bottom:5px">${eyebrow}</div>` : ''}
            <h3 id="modal-heading" style="font-size:21px;font-weight:800;line-height:1.25">${title || ''}</h3>
          </div>
          <button type="button" class="modal-close" data-close-modal aria-label="Close modal">${icon('x')}</button>
        </div>
        <div class="modal-body">${body || ''}</div>
        ${footer ? `<div class="modal-footer">${footer}</div>` : ''}
      </div>
    `;
    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';

    overlay.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', closeModal));
    if (typeof onMount === 'function') onMount(overlay);
  }

  function closeModal() {
    const overlay = document.getElementById('app-modal');
    if (!overlay) return;
    const dialog = overlay.querySelector('.modal-dialog');
    if (dialog) dialog.style.maxWidth = '';
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  window.SkillBridge.ui = { toast, copyText, openModal, closeModal };

  /* ---------------- RENDER LOGO & STATIC ICONS ---------------- */
  function hydrateBrand() {
    const { logoMark, icon } = window.SkillBridge.icons;
    document.querySelectorAll('[data-logo-mark]').forEach(el => {
      el.innerHTML = logoMark(Number(el.dataset.logoMark) || 36);
    });
    document.querySelectorAll('[data-icon]').forEach(el => {
      el.innerHTML = icon(el.dataset.icon);
    });
  }

  /* ---------------- HEADER, MOBILE DRAWER & SCROLL SPY ---------------- */
  function setupNavigation() {
    const header = document.getElementById('site-header');
    const backTop = document.getElementById('back-to-top');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileClose = document.getElementById('mobile-close-btn');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-backdrop');

    const closeDrawer = () => {
      drawer && drawer.classList.remove('is-open');
      backdrop && backdrop.classList.remove('is-open');
      mobileBtn && mobileBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    };
    const openDrawer = () => {
      drawer && drawer.classList.add('is-open');
      backdrop && backdrop.classList.add('is-open');
      mobileBtn && mobileBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    };

    mobileBtn && mobileBtn.addEventListener('click', openDrawer);
    mobileClose && mobileClose.addEventListener('click', closeDrawer);
    backdrop && backdrop.addEventListener('click', closeDrawer);
    document.querySelectorAll('.mobile-nav-link, [data-close-drawer]').forEach(link => {
      link.addEventListener('click', closeDrawer);
    });

    // Global Escape & modal backdrop close
    const modal = document.getElementById('app-modal');
    modal && modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeModal();
        closeDrawer();
      }
    });

    // Header scroll style + back-to-top visibility
    const onScroll = () => {
      const y = window.scrollY || 0;
      header && header.classList.toggle('is-scrolled', y > 24);
      backTop && backTop.classList.toggle('is-visible', y > 520);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    backTop && backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

    // Active section scroll spy
    const sections = ['careers', 'assessment', 'skills', 'roadmaps', 'projects', 'internships', 'resume', 'dashboard', 'about']
      .map(id => document.getElementById(id))
      .filter(Boolean);
    const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');

    if ('IntersectionObserver' in window) {
      const spy = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach(link => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      }, { rootMargin: '-32% 0px -56% 0px', threshold: 0 });
      sections.forEach(s => spy.observe(s));
    }

    // Subtle scroll reveal animations
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
      const revObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revObs.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08 });
      reveals.forEach(el => revObs.observe(el));
    } else {
      reveals.forEach(el => el.classList.add('is-visible'));
    }
  }

  /* ---------------- INITIALIZE & REACTIVE SYNC ---------------- */
  function renderAll() {
    const core = window.SkillBridge.viewsCore;
    const growth = window.SkillBridge.viewsGrowth;
    const ws = window.SkillBridge.viewsWorkspace;
    window.SkillBridge.auth && window.SkillBridge.auth.renderHeaderAuth();
    core.renderHero();
    core.renderCareers();
    core.renderAssessment();
    core.renderSkills();
    growth.renderRoadmaps();
    growth.renderProjects();
    growth.renderInternships();
    ws.renderResumeBuilder();
    ws.renderDashboard();
    ws.renderAboutContact();
  }

  function init() {
    hydrateBrand();
    renderAll();
    setupNavigation();

    // Connect live Supabase Auth & hydrate signed-in student's Postgres workspace
    if (window.SkillBridge.backend && window.SkillBridge.backend.isAvailable()) {
      window.SkillBridge.backend.bootstrapAuth(async (user, event) => {
        if (user) {
          const [row, apps] = await Promise.all([
            window.SkillBridge.backend.fetchStudentData(user.id),
            window.SkillBridge.backend.fetchMyApplications(user.id)
          ]);
          window.SkillBridge.store.actions.hydrateFromCloud(user, row, apps);
          if (!row) {
            await window.SkillBridge.backend.upsertStudentRow(window.SkillBridge.store.getState());
          }
          window.SkillBridge.auth && window.SkillBridge.auth.renderHeaderAuth();
          if (event === 'SIGNED_IN') {
            window.SkillBridge.ui.toast('Synced your student workspace from Supabase!', 'success');
          }
        } else if (event === 'SIGNED_OUT') {
          window.SkillBridge.auth && window.SkillBridge.auth.renderHeaderAuth();
        }
      });
    }

    // Gently show Login / Visitor choice once if user hasn't picked a mode yet
    const sess = window.SkillBridge.store.getSession();
    if (sess.mode === 'guest' && window.SkillBridge.auth) {
      setTimeout(() => {
        if (!(window.SkillBridge.backend && window.SkillBridge.backend.getUser())) {
          window.SkillBridge.auth.openAuthModal('main');
        }
      }, 650);
    }

    // Sync dependent views cleanly when store updates
    window.SkillBridge.store.subscribe((_state, topic) => {
      const core = window.SkillBridge.viewsCore;
      const growth = window.SkillBridge.viewsGrowth;
      const ws = window.SkillBridge.viewsWorkspace;

      if (topic === 'resume') {
        ws.updateResumePreviewLive();
        core.renderHero();
        ws.renderDashboard();
        return;
      }
      if (topic === 'all') {
        renderAll();
        return;
      }
      core.renderHero();
      if (topic === 'career') {
        core.renderCareers();
        growth.renderRoadmaps();
      }
      if (topic === 'skills') core.renderSkills();
      if (topic === 'roadmap') growth.renderRoadmaps();
      if (topic === 'projects') growth.renderProjects();
      if (topic === 'internships') growth.renderInternships();
      if (topic === 'contact') ws.renderAboutContact();
      ws.renderDashboard();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
