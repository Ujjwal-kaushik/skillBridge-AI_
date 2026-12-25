/* ============================================================
   SkillBridge AI — Core Views
   Hero, Career Explorer, AI Career Assessment, Skill Hub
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

  const stateUI = {
    careerCategory: 'All',
    careerQuery: '',
    assessmentStep: 0,
    assessmentDraft: null,
    skillDifficulty: 'All',
    skillStatus: 'All',
    skillQuery: ''
  };

  /* ---------------- HERO ---------------- */
  function renderHero() {
    const el = document.getElementById('hero-root');
    if (!el) return;
    const { icon, heroIllustration } = window.SkillBridge.icons;
    const m = window.SkillBridge.store.getDashboardMetrics();

    el.innerHTML = `
      <div class="hero-grid-bg"></div>
      <div class="hero-orb hero-orb-1"></div>
      <div class="hero-orb hero-orb-2"></div>
      <div class="container">
        <div class="hero-layout">
          <div>
            <div class="hero-tagline-pill">
              <span class="hero-tagline-dot"></span>
              <span>Discover Your Potential. Build Your Skills. Shape Your Future.</span>
            </div>
            <h1 class="hero-title">Your Career Journey <span class="gradient-text">Starts Here.</span></h1>
            <p class="hero-desc">
              Discover your strengths, develop in-demand skills and turn your career ambitions into reality with SkillBridge AI.
            </p>
            <div class="hero-cta">
              <a href="#careers" class="btn btn-primary btn-lg">
                ${icon('compass')} Explore Career Paths
              </a>
              <a href="#assessment" class="btn btn-glass btn-lg">
                ${icon('sparkles')} Start Your Journey
              </a>
            </div>
            <div class="hero-trust-row">
              <span class="hero-trust-item">${icon('checkCircle')} 6 Structured Career Tracks</span>
              <span class="hero-trust-item">${icon('checkCircle')} Interactive Roadmaps &amp; Projects</span>
              <span class="hero-trust-item">${icon('checkCircle')} Instant PDF Resume Builder</span>
            </div>
          </div>

          <div class="hero-visual">
            <div class="hero-float hero-float-1">
              <div class="hero-float-icon" style="background: linear-gradient(135deg,#6d28d9,#8b5cf6)">${icon('sparkles')}</div>
              <div>
                <strong>Smart Track Companion</strong>
                <span>Rule-based demo • Transparent scores</span>
              </div>
            </div>

            <div class="hero-stage">
              <div class="hero-stage-top">
                <div class="window-dots"><span></span><span></span><span></span></div>
                <span class="badge badge-glass">${icon('zap')} Live Preview • ${esc(m.career.shortTitle)}</span>
              </div>
              <div class="hero-illustration-wrap">
                ${heroIllustration()}
              </div>
              <div class="hero-mini-grid">
                <div class="hero-mini-card">
                  <div class="hero-mini-label">Roadmap Progress</div>
                  <div class="hero-mini-value">
                    <span>${m.rmStats.pct}%</span>
                    <span class="hero-mini-sub">${m.rmStats.doneSteps}/${m.rmStats.totalSteps} steps</span>
                  </div>
                  <div class="progress-track" style="margin-top:8px;background:rgba(255,255,255,0.12)">
                    <div class="progress-fill" style="width:${m.rmStats.pct}%"></div>
                  </div>
                </div>
                <div class="hero-mini-card">
                  <div class="hero-mini-label">Portfolio Readiness</div>
                  <div class="hero-mini-value">
                    <span>${m.readiness}%</span>
                    <span class="hero-mini-sub" style="color:#34d399">${m.completedProjects.length} shipped</span>
                  </div>
                  <div class="progress-track" style="margin-top:8px;background:rgba(255,255,255,0.12)">
                    <div class="progress-fill progress-fill-emerald" style="width:${m.readiness}%"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="hero-float hero-float-2">
              <div class="hero-float-icon" style="background: linear-gradient(135deg,#059669,#10b981)">${icon('award')}</div>
              <div>
                <strong>Resume Score: ${m.resumeInfo.score}/100</strong>
                <span>Ready for ATS PDF export</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  /* ---------------- CAREER EXPLORER ---------------- */
  function renderCareers() {
    const el = document.getElementById('careers-root');
    if (!el) return;
    const { CAREERS } = window.SkillBridge.data;
    const { icon } = window.SkillBridge.icons;
    const st = window.SkillBridge.store.getState();
    const cats = ['All', 'AI & Data', 'Engineering', 'Security & Cloud'];

    const filtered = CAREERS.filter(c => {
      const catOk = stateUI.careerCategory === 'All' || c.category === stateUI.careerCategory;
      const q = stateUI.careerQuery.trim().toLowerCase();
      const qOk = !q || c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q) || c.skills.some(s => s.toLowerCase().includes(q));
      return catOk && qOk;
    });

    el.innerHTML = `
      <div class="toolbar">
        <div class="filter-pills" role="group" aria-label="Filter career categories">
          ${cats.map(cat => `<button type="button" class="pill-btn ${stateUI.careerCategory === cat ? 'is-active' : ''}" data-career-cat="${esc(cat)}">${esc(cat)}</button>`).join('')}
        </div>
        <div class="search-box">
          ${icon('search')}
          <input type="search" class="input" id="career-search" placeholder="Search careers or skills..." value="${esc(stateUI.careerQuery)}" aria-label="Search careers or skills">
        </div>
      </div>

      ${filtered.length === 0 ? `
        <div class="card" style="text-align:center;padding:42px 24px">
          <p style="font-weight:700;color:var(--navy-900);margin-bottom:6px">No matching career paths found</p>
          <p style="color:var(--text-muted);font-size:14px;margin-bottom:14px">Try clearing your search term or selecting "All".</p>
          <button type="button" class="btn btn-soft btn-sm" id="career-clear-filter">Reset Filters</button>
        </div>
      ` : `
        <div class="grid-3">
          ${filtered.map(c => {
            const isSelected = st.selectedCareerId === c.id;
            return `
              <article class="card card-hover career-card ${isSelected ? 'is-selected' : ''}" style="--accent-grad:${c.gradient}">
                <div class="career-head">
                  <div class="career-icon">${icon(c.icon)}</div>
                  <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px">
                    <span class="badge badge-purple">${esc(c.demand)}</span>
                    ${isSelected ? `<span class="badge badge-beginner">${icon('check')} Active Path</span>` : ''}
                  </div>
                </div>
                <div>
                  <h3 class="career-title">${esc(c.title)}</h3>
                </div>
                <p class="career-desc">${esc(c.description)}</p>
                <div>
                  <div class="career-block-label">Required Technical Skills</div>
                  <div class="chip-list">
                    ${c.skills.slice(0, 5).map(s => `<span class="chip">${esc(s)}</span>`).join('')}
                  </div>
                </div>
                <div>
                  <div class="career-block-label">Beginner Learning Recommendations</div>
                  <ul class="career-rec-list">
                    ${c.recommendations.slice(0, 2).map(r => `<li>${icon('chevronRight')}<span>${esc(r)}</span></li>`).join('')}
                  </ul>
                </div>
                <div class="career-foot">
                  <span class="badge badge-slate">${icon('graduation')} ${esc(c.beginnerFriendly)}</span>
                  <button type="button" class="btn btn-navy btn-sm" data-open-career="${esc(c.id)}">
                    Explore Career ${icon('arrowRight')}
                  </button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `}
    `;

    el.querySelectorAll('[data-career-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        stateUI.careerCategory = btn.dataset.careerCat;
        renderCareers();
      });
    });

    const searchEl = el.querySelector('#career-search');
    if (searchEl) {
      searchEl.addEventListener('input', e => {
        stateUI.careerQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderCareers();
        const next = document.getElementById('career-search');
        if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (_) {} }
      });
    }

    const resetBtn = el.querySelector('#career-clear-filter');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        stateUI.careerCategory = 'All';
        stateUI.careerQuery = '';
        renderCareers();
      });
    }

    el.querySelectorAll('[data-open-career]').forEach(btn => {
      btn.addEventListener('click', () => openCareerModal(btn.dataset.openCareer));
    });
  }

  function openCareerModal(careerId) {
    const D = window.SkillBridge.data;
    const { icon } = window.SkillBridge.icons;
    const c = D.CAREERS.find(x => x.id === careerId);
    if (!c) return;
    const st = window.SkillBridge.store.getState();
    const isActive = st.selectedCareerId === c.id;
    const projects = D.PROJECTS.filter(p => c.starterProjects.includes(p.id));
    const rm = D.ROADMAPS.find(r => r.id === c.roadmapId);

    const body = `
      <p style="font-size:15px;color:var(--text-secondary);line-height:1.65;margin-bottom:20px">${esc(c.overview)}</p>
      <div class="grid-2" style="margin-bottom:20px">
        <div style="background:var(--surface-50);border:1px solid var(--border-subtle);border-radius:14px;padding:16px">
          <div class="career-block-label">Core Technical Skills</div>
          <div class="chip-list">${c.skills.map(s => `<span class="chip chip-purple">${esc(s)}</span>`).join('')}</div>
          <div class="career-block-label" style="margin-top:16px">Example Entry-Level Roles</div>
          <div class="chip-list">${c.roles.map(r => `<span class="chip">${esc(r)}</span>`).join('')}</div>
        </div>
        <div style="background:var(--surface-50);border:1px solid var(--border-subtle);border-radius:14px;padding:16px">
          <div class="career-block-label">Typical Day-to-Day Work</div>
          <ul class="career-rec-list">${c.dayInLife.map(d => `<li>${icon('checkCircle')}<span>${esc(d)}</span></li>`).join('')}</ul>
        </div>
      </div>
      <div style="margin-bottom:18px">
        <div class="career-block-label">Beginner Learning Sequence</div>
        <ul class="career-rec-list">${c.recommendations.map(r => `<li>${icon('arrowRight')}<span>${esc(r)}</span></li>`).join('')}</ul>
      </div>
      <div style="background:var(--purple-50);border:1px solid var(--purple-200);border-radius:14px;padding:16px">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">
          <div>
            <div style="font-size:12px;font-weight:700;color:var(--purple-700);text-transform:uppercase;letter-spacing:.06em">Linked Roadmap &amp; Projects</div>
            <div style="font-weight:800;color:var(--navy-900)">${esc(rm ? rm.title : '')}</div>
            <div style="font-size:12.5px;color:var(--text-secondary)">Starter builds: ${projects.map(p => esc(p.title)).join(' • ')}</div>
          </div>
          <a href="#roadmaps" class="btn btn-soft btn-sm" data-modal-jump-roadmap="${esc(c.roadmapId)}">Open Roadmap ${icon('arrowRight')}</a>
        </div>
      </div>
    `;

    const footer = `
      <button type="button" class="btn btn-outline" data-close-modal>Close</button>
      <button type="button" class="btn ${isActive ? 'btn-success-soft' : 'btn-primary'}" id="modal-set-career">
        ${icon(isActive ? 'checkCircle' : 'target')} ${isActive ? 'Active Career Path' : 'Set as My Career Path'}
      </button>
    `;

    window.SkillBridge.ui.openModal({
      eyebrow: c.category + ' • ' + c.demand,
      title: c.title,
      body,
      footer,
      onMount(overlay) {
        const setBtn = overlay.querySelector('#modal-set-career');
        if (setBtn) {
          setBtn.addEventListener('click', () => {
            window.SkillBridge.store.actions.setCareer(c.id, true);
            window.SkillBridge.ui.toast(`Career path updated to ${c.shortTitle} & roadmap synced!`, 'success');
            window.SkillBridge.ui.closeModal();
          });
        }
        const rmBtn = overlay.querySelector('[data-modal-jump-roadmap]');
        if (rmBtn) {
          rmBtn.addEventListener('click', () => {
            window.SkillBridge.store.actions.setActiveRoadmap(rmBtn.dataset.modalJumpRoadmap);
            window.SkillBridge.ui.closeModal();
          });
        }
      }
    });
  }

  /* ---------------- AI CAREER ASSESSMENT (Rule-Based Demo) ---------------- */
  function computeAssessmentResult(answers) {
    const D = window.SkillBridge.data;
    const scores = {};
    const reasons = {};
    D.CAREERS.forEach(c => { scores[c.id] = 0; reasons[c.id] = []; });
    let weeklyHours = 10;

    D.ASSESSMENT_QUESTIONS.forEach(q => {
      const optId = answers[q.id];
      const opt = q.options.find(o => o.id === optId);
      if (!opt) return;
      if (opt.hours) weeklyHours = opt.hours;
      Object.entries(opt.weights || {}).forEach(([cid, pts]) => {
        if (scores[cid] !== undefined) {
          scores[cid] += pts;
          if (pts >= 3) reasons[cid].push(`${q.category.replace(/^\d+\s•\s/, '')}: "${opt.title}" (+${pts} pts)`);
        }
      });
    });

    const maxScore = Math.max(1, ...Object.values(scores));
    const ranked = D.CAREERS.map(c => ({
      careerId: c.id,
      title: c.title,
      shortTitle: c.shortTitle,
      roadmapId: c.roadmapId,
      rawScore: scores[c.id],
      matchPct: Math.max(38, Math.min(98, Math.round((scores[c.id] / maxScore) * 94))),
      reasons: reasons[c.id].slice(0, 3)
    })).sort((a, b) => b.rawScore - a.rawScore);

    return {
      ranked: ranked.slice(0, 3),
      allScores: scores,
      weeklyHours,
      engine: 'Transparent Rule-Based Scoring Engine (Demo)'
    };
  }

  function renderAssessment() {
    const el = document.getElementById('assessment-root');
    if (!el) return;
    const D = window.SkillBridge.data;
    const { icon } = window.SkillBridge.icons;
    const st = window.SkillBridge.store.getState();

    if (stateUI.assessmentDraft === null) {
      stateUI.assessmentDraft = { ...(st.assessment.answers || {}) };
    }

    const showingResult = st.assessment.lastResult && stateUI.assessmentStep === -1;

    if (showingResult) {
      const res = st.assessment.lastResult;
      const top = res.ranked[0];
      const weeksEst = res.weeklyHours >= 20 ? '8–10 weeks' : res.weeklyHours >= 15 ? '10–13 weeks' : res.weeklyHours >= 8 ? '14–18 weeks' : '20–24 weeks';

      el.innerHTML = `
        <div class="assessment-shell">
          <div class="assessment-top">
            <div>
              <span class="badge badge-demo-dark">${icon('alertTriangle')} Demo • Rule-Based Recommendation (No Live AI API)</span>
              <h3 style="font-size:22px;font-weight:800;margin-top:8px">Your Personalized Career Match Report</h3>
              <p style="font-size:13.5px;color:#cbd5e1;margin-top:4px">Estimated foundation timeline at ${res.weeklyHours} hrs/week: <strong style="color:#fff">${weeksEst}</strong></p>
            </div>
            <button type="button" class="btn btn-glass btn-sm" id="assess-retake">${icon('refresh')} Retake Quiz</button>
          </div>
          <div class="assessment-body">
            <div class="grid-3" style="margin-bottom:22px">
              ${res.ranked.map((item, idx) => {
                const c = D.CAREERS.find(x => x.id === item.careerId);
                return `
                  <div class="match-card ${idx === 0 ? 'is-top' : ''}">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                      <span class="badge ${idx === 0 ? 'badge-purple' : 'badge-slate'}">${idx === 0 ? 'Best Match #1' : `Match #${idx + 1}`}</span>
                      <span class="match-score-pill">${item.matchPct}%</span>
                    </div>
                    <h4 style="font-size:16px;font-weight:800;color:var(--navy-900);line-height:1.3">${esc(item.title)}</h4>
                    <div style="font-size:12px;color:var(--text-muted)">Weighted score: <strong>${item.rawScore} pts</strong></div>
                    <ul class="match-reasons">
                      ${(item.reasons.length ? item.reasons : ['Balanced alignment across your answers.']).map(r => `<li>${icon('checkCircle')}<span>${esc(r)}</span></li>`).join('')}
                    </ul>
                    <button type="button" class="btn ${idx === 0 ? 'btn-primary' : 'btn-outline'} btn-sm btn-block" data-activate-match="${esc(item.careerId)}" style="margin-top:auto">
                      ${icon('target')} Set as Active Path
                    </button>
                  </div>
                `;
              }).join('')}
            </div>

            <div style="background:var(--surface-50);border:1px solid var(--border-subtle);border-radius:14px;padding:16px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px">
              <div style="font-size:13.5px;color:var(--text-secondary)">
                <strong style="color:var(--navy-900)">How this demo scored your answers:</strong> Every option awards fixed integer weights (1–4 pts) to relevant career tracks. No external AI API or personal data upload is used.
              </div>
              <a href="#roadmaps" class="btn btn-navy btn-sm" id="assess-go-roadmap">View ${esc(top.shortTitle)} Roadmap ${icon('arrowRight')}</a>
            </div>
          </div>
        </div>
      `;

      el.querySelector('#assess-retake').addEventListener('click', () => {
        stateUI.assessmentStep = 0;
        renderAssessment();
      });
      el.querySelectorAll('[data-activate-match]').forEach(btn => {
        btn.addEventListener('click', () => {
          const cid = btn.dataset.activateMatch;
          const c = D.CAREERS.find(x => x.id === cid);
          window.SkillBridge.store.actions.setCareer(cid, true);
          window.SkillBridge.ui.toast(`Activated ${c ? c.shortTitle : cid} career path & synced your dashboard!`, 'success');
        });
      });
      const goRm = el.querySelector('#assess-go-roadmap');
      if (goRm) {
        goRm.addEventListener('click', () => {
          window.SkillBridge.store.actions.setCareer(top.careerId, true);
        });
      }
      return;
    }

    const total = D.ASSESSMENT_QUESTIONS.length;
    const step = Math.max(0, Math.min(total - 1, stateUI.assessmentStep));
    const q = D.ASSESSMENT_QUESTIONS[step];
    const selectedOpt = stateUI.assessmentDraft[q.id];
    const pct = Math.round(((step + (selectedOpt ? 1 : 0)) / total) * 100);

    el.innerHTML = `
      <div class="assessment-shell">
        <div class="assessment-top">
          <div>
            <span class="badge badge-demo-dark">${icon('alertTriangle')} Demo Mode • Rule-Based Engine (No Live AI API)</span>
            <h3 style="font-size:20px;font-weight:800;margin-top:8px">Interactive Career-Interest Questionnaire</h3>
          </div>
          <div style="text-align:right">
            <div style="font-size:12px;color:#cbd5e1">Question ${step + 1} of ${total}</div>
            <div style="font-size:18px;font-weight:800;color:#c4b5fd">${pct}%</div>
          </div>
        </div>

        <div class="assessment-progress-wrap">
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <div class="assessment-dots" aria-label="Question steps">
            ${D.ASSESSMENT_QUESTIONS.map((item, i) => `
              <button type="button" class="step-dot ${i === step ? 'is-current' : stateUI.assessmentDraft[item.id] ? 'is-answered' : ''}" data-assess-dot="${i}" title="Question ${i + 1}">${i + 1}</button>
            `).join('')}
            ${st.assessment.lastResult ? `<button type="button" class="btn btn-soft btn-xs" id="assess-view-last" style="margin-left:auto">View Last Result</button>` : ''}
          </div>
        </div>

        <div class="assessment-body">
          <div class="question-category">${esc(q.category)}</div>
          <h4 class="question-text">${esc(q.question)}</h4>
          <div class="options-grid" role="radiogroup" aria-label="${esc(q.question)}">
            ${q.options.map(opt => `
              <button type="button" role="radio" aria-checked="${selectedOpt === opt.id}" class="option-card ${selectedOpt === opt.id ? 'is-selected' : ''}" data-assess-opt="${esc(opt.id)}">
                <span class="option-radio" aria-hidden="true"></span>
                <span>
                  <span class="option-title" style="display:block">${esc(opt.title)}</span>
                  <span class="option-sub" style="display:block">${esc(opt.sub)}</span>
                </span>
              </button>
            `).join('')}
          </div>
          <p id="assess-error" class="field-error" style="margin-top:12px;display:none">Please select one option to continue.</p>
        </div>

        <div class="assessment-foot">
          <button type="button" class="btn btn-outline btn-sm" id="assess-prev" ${step === 0 ? 'disabled style="opacity:.45;pointer-events:none"' : ''}>
            ${icon('arrowLeft')} Previous
          </button>
          <span style="font-size:12px;color:var(--text-muted)">Transparent weighted matching • Saved locally</span>
          <button type="button" class="btn btn-primary btn-sm" id="assess-next">
            ${step === total - 1 ? `See Career Matches ${icon('sparkles')}` : `Next ${icon('arrowRight')}`}
          </button>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-assess-opt]').forEach(btn => {
      btn.addEventListener('click', () => {
        stateUI.assessmentDraft[q.id] = btn.dataset.assessOpt;
        renderAssessment();
      });
    });

    el.querySelectorAll('[data-assess-dot]').forEach(dot => {
      dot.addEventListener('click', () => {
        stateUI.assessmentStep = Number(dot.dataset.assessDot);
        renderAssessment();
      });
    });

    const viewLast = el.querySelector('#assess-view-last');
    if (viewLast) {
      viewLast.addEventListener('click', () => {
        stateUI.assessmentStep = -1;
        renderAssessment();
      });
    }

    el.querySelector('#assess-prev').addEventListener('click', () => {
      if (stateUI.assessmentStep > 0) {
        stateUI.assessmentStep -= 1;
        renderAssessment();
      }
    });

    el.querySelector('#assess-next').addEventListener('click', () => {
      if (!stateUI.assessmentDraft[q.id]) {
        const err = el.querySelector('#assess-error');
        if (err) err.style.display = 'block';
        window.SkillBridge.ui.toast('Please pick an option before proceeding.', 'warning');
        return;
      }
      if (step < total - 1) {
        stateUI.assessmentStep = step + 1;
        renderAssessment();
      } else {
        const unanswered = D.ASSESSMENT_QUESTIONS.findIndex(item => !stateUI.assessmentDraft[item.id]);
        if (unanswered !== -1) {
          stateUI.assessmentStep = unanswered;
          renderAssessment();
          window.SkillBridge.ui.toast(`Please answer Question ${unanswered + 1} to generate your match report.`, 'warning');
          return;
        }
        const result = computeAssessmentResult(stateUI.assessmentDraft);
        window.SkillBridge.store.actions.saveAssessment(stateUI.assessmentDraft, result, result.weeklyHours);
        stateUI.assessmentStep = -1;
        renderAssessment();
        window.SkillBridge.ui.toast('Career assessment completed! View your transparent match report.', 'success');
      }
    });
  }

  /* ---------------- SKILL DEVELOPMENT HUB ---------------- */
  function renderSkills() {
    const el = document.getElementById('skills-root');
    if (!el) return;
    const { SKILLS } = window.SkillBridge.data;
    const { icon } = window.SkillBridge.icons;
    const st = window.SkillBridge.store.getState();

    const diffs = ['All', 'Beginner', 'Intermediate', 'Advanced'];
    const filtered = SKILLS.filter(sk => {
      const status = st.skillStatuses[sk.id] || 'not-started';
      const dOk = stateUI.skillDifficulty === 'All' || sk.difficulty === stateUI.skillDifficulty;
      const sOk = stateUI.skillStatus === 'All' || status === stateUI.skillStatus;
      const q = stateUI.skillQuery.trim().toLowerCase();
      const qOk = !q || sk.title.toLowerCase().includes(q) || sk.description.toLowerCase().includes(q) || sk.topics.some(t => t.toLowerCase().includes(q));
      return dOk && sOk && qOk;
    });

    const diffClass = d => d === 'Beginner' ? 'badge-beginner' : d === 'Intermediate' ? 'badge-intermediate' : 'badge-advanced';

    el.innerHTML = `
      <div class="toolbar">
        <div class="filter-pills">
          ${diffs.map(d => `<button type="button" class="pill-btn ${stateUI.skillDifficulty === d ? 'is-active' : ''}" data-skill-diff="${d}">${d}</button>`).join('')}
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center">
          <select class="select" id="skill-status-filter" style="width:auto;min-width:150px;border-radius:999px;padding:8px 14px" aria-label="Filter by learning status">
            <option value="All" ${stateUI.skillStatus === 'All' ? 'selected' : ''}>All Statuses</option>
            <option value="not-started" ${stateUI.skillStatus === 'not-started' ? 'selected' : ''}>Not Started</option>
            <option value="in-progress" ${stateUI.skillStatus === 'in-progress' ? 'selected' : ''}>In Progress</option>
            <option value="mastered" ${stateUI.skillStatus === 'mastered' ? 'selected' : ''}>Mastered</option>
          </select>
          <div class="search-box">
            ${icon('search')}
            <input type="search" class="input" id="skill-search" placeholder="Search skills or topics..." value="${esc(stateUI.skillQuery)}" aria-label="Search skills or topics">
          </div>
        </div>
      </div>

      ${filtered.length === 0 ? `
        <div class="card" style="text-align:center;padding:38px">
          <p style="font-weight:700;color:var(--navy-900);margin-bottom:8px">No skills match your current filter</p>
          <button type="button" class="btn btn-soft btn-sm" id="skill-reset">Show All 7 Skills</button>
        </div>
      ` : `
        <div class="grid-3">
          ${filtered.map(sk => {
            const status = st.skillStatuses[sk.id] || 'not-started';
            return `
              <article class="card card-hover skill-card">
                <div class="skill-top">
                  <div class="skill-icon">${icon(sk.icon)}</div>
                  <div style="display:flex;flex-direction:column;align-items:flex-end;gap:4px">
                    <span class="badge ${diffClass(sk.difficulty)}">${esc(sk.difficulty)}</span>
                    <span style="font-size:11.5px;color:var(--text-muted);display:inline-flex;align-items:center;gap:4px">${icon('clock')} ${esc(sk.hours)}</span>
                  </div>
                </div>
                <div>
                  <div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--purple-600);margin-bottom:3px">${esc(sk.category)}</div>
                  <h3 style="font-size:17.5px;font-weight:800;color:var(--navy-900);line-height:1.25">${esc(sk.title)}</h3>
                </div>
                <p style="font-size:13.5px;color:var(--text-secondary);line-height:1.56">${esc(sk.description)}</p>
                <div class="chip-list">
                  ${sk.topics.slice(0, 4).map(t => `<span class="chip">${esc(t)}</span>`).join('')}
                </div>
                <div>
                  <div class="career-block-label">Recommended Free Resources</div>
                  <div class="resource-list">
                    ${sk.resources.map(r => `
                      <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer" class="resource-link">
                        <span>${esc(r.label)}</span>
                        <span style="display:inline-flex;align-items:center;gap:4px;font-size:11px;color:var(--purple-600);font-weight:700">${esc(r.type)} ${icon('external')}</span>
                      </a>
                    `).join('')}
                  </div>
                </div>
                <div class="skill-status-row">
                  <label class="field-label" style="font-size:12px;color:var(--text-muted)" for="sk-st-${esc(sk.id)}">Track Status</label>
                  <select class="select" id="sk-st-${esc(sk.id)}" data-skill-select="${esc(sk.id)}" style="width:auto;padding:6px 10px;font-size:12.5px;font-weight:600">
                    <option value="not-started" ${status === 'not-started' ? 'selected' : ''}>Not Started</option>
                    <option value="in-progress" ${status === 'in-progress' ? 'selected' : ''}>In Progress</option>
                    <option value="mastered" ${status === 'mastered' ? 'selected' : ''}>Mastered</option>
                  </select>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `}
    `;

    el.querySelectorAll('[data-skill-diff]').forEach(btn => {
      btn.addEventListener('click', () => {
        stateUI.skillDifficulty = btn.dataset.skillDiff;
        renderSkills();
      });
    });

    const statusSel = el.querySelector('#skill-status-filter');
    if (statusSel) {
      statusSel.addEventListener('change', e => {
        stateUI.skillStatus = e.target.value;
        renderSkills();
      });
    }

    const search = el.querySelector('#skill-search');
    if (search) {
      search.addEventListener('input', e => {
        stateUI.skillQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderSkills();
        const next = document.getElementById('skill-search');
        if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (_) {} }
      });
    }

    const resetBtn = el.querySelector('#skill-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        stateUI.skillDifficulty = 'All';
        stateUI.skillStatus = 'All';
        stateUI.skillQuery = '';
        renderSkills();
      });
    }

    el.querySelectorAll('[data-skill-select]').forEach(sel => {
      sel.addEventListener('change', () => {
        const sk = SKILLS.find(x => x.id === sel.dataset.skillSelect);
        window.SkillBridge.store.actions.setSkillStatus(sel.dataset.skillSelect, sel.value);
        window.SkillBridge.ui.toast(`"${sk ? sk.title : 'Skill'}" marked as ${sel.value.replace('-', ' ')}.`, 'success');
      });
    });
  }

  window.SkillBridge.viewsCore = { renderHero, renderCareers, renderAssessment, renderSkills };
})();
