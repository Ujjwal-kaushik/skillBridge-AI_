/* ============================================================
   SkillBridge AI — Growth Views
   Learning Roadmaps, Project Hub, Internship & Career Hub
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
    expandedStepId: 'py-3',
    projectDifficulty: 'All',
    projectQuery: '',
    internshipTab: 'opportunities',
    internshipTrack: 'All',
    qaTrack: 'All',
    openQaId: 'qa-1'
  };

  /* ---------------- LEARNING ROADMAPS ---------------- */
  function renderRoadmaps() {
    const el = document.getElementById('roadmaps-root');
    if (!el) return;
    const D = window.SkillBridge.data;
    const { icon } = window.SkillBridge.icons;
    const { radialRing } = window.SkillBridge.charts;
    const st = window.SkillBridge.store.getState();
    const activeId = st.activeRoadmapId || 'python-dev';
    const stats = window.SkillBridge.store.getRoadmapStats(activeId);
    const rm = stats.roadmap;
    const prog = stats.progress;

    if (!rm.steps.some(s => s.id === stateUI.expandedStepId)) {
      stateUI.expandedStepId = (stats.nextStep && stats.nextStep.id) || rm.steps[0].id;
    }

    el.innerHTML = `
      <div class="tabs-bar" role="tablist" aria-label="Select learning roadmap">
        ${D.ROADMAPS.map(r => {
          const rs = window.SkillBridge.store.getRoadmapStats(r.id);
          return `<button type="button" role="tab" aria-selected="${r.id === rm.id}" class="tab-btn ${r.id === rm.id ? 'is-active' : ''}" data-roadmap-tab="${esc(r.id)}">
            ${esc(r.title.replace(' Roadmap', ''))}
            <span class="badge ${r.id === rm.id ? 'badge-purple' : 'badge-slate'}" style="padding:2px 7px;font-size:10.5px">${rs.pct}%</span>
          </button>`;
        }).join('')}
      </div>

      <div class="roadmap-layout">
        <aside class="roadmap-summary-card">
          <div style="display:flex;justify-content:center;margin-bottom:16px">
            ${radialRing(stats.pct, { size: 138, stroke: 12, sublabel: 'COMPLETED', label: 'roadmap complete' })}
          </div>
          <span class="badge badge-glass" style="margin-bottom:10px">${icon('map')} ${esc(rm.level)}</span>
          <h3 style="font-size:21px;font-weight:800;line-height:1.22;margin-bottom:8px">${esc(rm.title)}</h3>
          <p style="font-size:13.5px;color:#cbd5e1;line-height:1.58;margin-bottom:18px">${esc(rm.summary)}</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:18px">
            <div style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:12px;padding:10px">
              <div style="font-size:11px;color:#94a3b8;text-transform:uppercase;font-weight:600">Completed</div>
              <div style="font-size:18px;font-weight:800">${stats.doneSteps} / ${stats.totalSteps}</div>
            </div>
            <div style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);border-radius:12px;padding:10px">
              <div style="font-size:11px;color:#94a3b8;text-transform:uppercase;font-weight:600">Est. Pace</div>
              <div style="font-size:15px;font-weight:800;margin-top:2px">${esc(rm.duration)}</div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px">
            <button type="button" class="btn btn-white btn-sm btn-block" id="rm-complete-next" ${!stats.nextStep ? 'disabled style="opacity:.6"' : ''}>
              ${icon('checkCircle')} ${stats.nextStep ? 'Complete Next Step' : 'All Steps Completed!'}
            </button>
            <button type="button" class="btn btn-glass btn-sm btn-block" id="rm-reset-track">
              ${icon('refresh')} Reset Track Progress
            </button>
          </div>
        </aside>

        <div class="roadmap-steps">
          ${rm.steps.map((step, i) => {
            const isDone = prog.doneSteps.includes(step.id);
            const isOpen = stateUI.expandedStepId === step.id;
            const checkedSubs = prog.doneSubtasks[step.id] || [];
            return `
              <div class="roadmap-step ${isDone ? 'is-done' : ''}">
                <div class="roadmap-step-head" data-rm-expand="${esc(step.id)}">
                  <button type="button" class="roadmap-check ${isDone ? 'is-done' : ''}" data-rm-toggle="${esc(step.id)}" aria-label="Mark ${esc(step.title)} as ${isDone ? 'incomplete' : 'complete'}">
                    ${isDone ? icon('check') : ''}
                  </button>
                  <div class="roadmap-step-info">
                    <div class="roadmap-step-kicker">Step ${i + 1} ${isDone ? '• Completed' : stats.nextStep && stats.nextStep.id === step.id ? '• Up Next' : ''}</div>
                    <div class="roadmap-step-title">${esc(step.title)}</div>
                    <div class="roadmap-step-meta">
                      <span>${icon('clock')} ${esc(step.duration)}</span>
                      <span>${checkedSubs.length}/${step.subtasks.length} sub-tasks done</span>
                    </div>
                  </div>
                  <span style="color:var(--purple-600);transition:transform 200ms ease;transform:${isOpen ? 'rotate(180deg)' : 'rotate(0deg)'}">${icon('chevronDown')}</span>
                </div>
                ${isOpen ? `
                  <div class="roadmap-step-body">
                    <p style="font-size:14px;color:var(--text-secondary);line-height:1.6">${esc(step.description)}</p>
                    <div class="subtask-list">
                      ${step.subtasks.map((task, idx) => {
                        const checked = checkedSubs.includes(idx);
                        return `
                          <label class="subtask-item ${checked ? 'is-checked' : ''}">
                            <input type="checkbox" ${checked ? 'checked' : ''} data-rm-sub="${esc(step.id)}|${idx}">
                            <span>${esc(task)}</span>
                          </label>
                        `;
                      }).join('')}
                    </div>
                    <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:10px;background:var(--purple-50);border:1px solid var(--purple-200);font-size:12.5px">
                      <span><strong style="color:var(--purple-800)">Milestone:</strong> ${esc(step.milestone)}</span>
                      <button type="button" class="btn ${isDone ? 'btn-outline' : 'btn-primary'} btn-xs" data-rm-toggle-btn="${esc(step.id)}">
                        ${isDone ? 'Mark Incomplete' : 'Mark Step Complete'}
                      </button>
                    </div>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    el.querySelectorAll('[data-roadmap-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.SkillBridge.store.actions.setActiveRoadmap(btn.dataset.roadmapTab);
        stateUI.expandedStepId = '';
        renderRoadmaps();
      });
    });

    el.querySelectorAll('[data-rm-toggle]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        window.SkillBridge.store.actions.toggleRoadmapStep(rm.id, btn.dataset.rmToggle);
        window.SkillBridge.ui.toast('Roadmap progress saved to your Dashboard.', 'success');
      });
    });

    el.querySelectorAll('[data-rm-toggle-btn]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.SkillBridge.store.actions.toggleRoadmapStep(rm.id, btn.dataset.rmToggleBtn);
      });
    });

    el.querySelectorAll('[data-rm-expand]').forEach(head => {
      head.addEventListener('click', () => {
        const sid = head.dataset.rmExpand;
        stateUI.expandedStepId = stateUI.expandedStepId === sid ? '' : sid;
        renderRoadmaps();
      });
    });

    el.querySelectorAll('[data-rm-sub]').forEach(cb => {
      cb.addEventListener('change', () => {
        const [sid, idxStr] = cb.dataset.rmSub.split('|');
        window.SkillBridge.store.actions.toggleSubtask(rm.id, sid, Number(idxStr));
      });
    });

    const nextBtn = el.querySelector('#rm-complete-next');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const done = window.SkillBridge.store.actions.markNextStepComplete(rm.id);
        if (done) {
          stateUI.expandedStepId = '';
          window.SkillBridge.ui.toast(`Completed "${done.title}"! Keep the momentum going.`, 'success');
        }
      });
    }

    const resetBtn = el.querySelector('#rm-reset-track');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        window.SkillBridge.store.actions.resetRoadmap(rm.id);
        window.SkillBridge.ui.toast(`Reset progress for ${rm.title}.`, 'info');
      });
    }
  }

  /* ---------------- PROJECT HUB ---------------- */
  function renderProjects() {
    const el = document.getElementById('projects-root');
    if (!el) return;
    const D = window.SkillBridge.data;
    const { icon, projectPreview } = window.SkillBridge.icons;
    const st = window.SkillBridge.store.getState();

    const diffs = ['All', 'Beginner', 'Intermediate', 'Advanced'];
    const filtered = D.PROJECTS.filter(p => {
      const dOk = stateUI.projectDifficulty === 'All' || p.difficulty === stateUI.projectDifficulty;
      const q = stateUI.projectQuery.trim().toLowerCase();
      const qOk = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.technologies.some(t => t.toLowerCase().includes(q));
      return dOk && qOk;
    });

    const diffBadge = d => d === 'Beginner' ? 'badge-beginner' : d === 'Intermediate' ? 'badge-intermediate' : 'badge-advanced';

    el.innerHTML = `
      <div class="toolbar">
        <div class="filter-pills">
          ${diffs.map(d => `<button type="button" class="pill-btn ${stateUI.projectDifficulty === d ? 'is-active' : ''}" data-proj-diff="${d}">${d}</button>`).join('')}
        </div>
        <div class="search-box">
          ${icon('search')}
          <input type="search" class="input" id="project-search" placeholder="Search projects or tech..." value="${esc(stateUI.projectQuery)}" aria-label="Search projects or technologies">
        </div>
      </div>

      ${filtered.length === 0 ? `
        <div class="card" style="text-align:center;padding:38px">
          <p style="font-weight:700;color:var(--navy-900);margin-bottom:8px">No matching projects found</p>
          <button type="button" class="btn btn-soft btn-sm" id="proj-reset">Show All Projects</button>
        </div>
      ` : `
        <div class="grid-4">
          ${filtered.map(p => {
            const pStatus = st.projectStatuses[p.id] || 'not-started';
            const statusLabel = pStatus === 'completed' ? 'Completed' : pStatus === 'in-progress' ? 'Building' : 'Explore';
            const statusCls = pStatus === 'completed' ? 'badge-beginner' : pStatus === 'in-progress' ? 'badge-demo' : 'badge-glass';
            return `
              <article class="card card-hover project-card">
                <div class="project-preview">
                  <span class="badge ${diffBadge(p.difficulty)} project-preview-badge">${esc(p.difficulty)}</span>
                  <span class="badge ${statusCls} project-preview-status">${esc(statusLabel)}</span>
                  ${projectPreview(p.visual)}
                </div>
                <div class="project-body">
                  <div>
                    <div style="font-size:11px;color:var(--text-muted);display:inline-flex;align-items:center;gap:4px;margin-bottom:3px">${icon('clock')} ${esc(p.duration)}</div>
                    <h3 style="font-size:16px;font-weight:800;color:var(--navy-900);line-height:1.25">${esc(p.title)}</h3>
                  </div>
                  <p style="font-size:13px;color:var(--text-secondary);line-height:1.52">${esc(p.description)}</p>
                  <div class="chip-list">
                    ${p.technologies.map(t => `<span class="chip" style="font-size:11px;padding:3px 8px">${esc(t)}</span>`).join('')}
                  </div>
                  <div class="project-foot">
                    <select class="select" data-proj-status="${esc(p.id)}" aria-label="Status for ${esc(p.title)}" style="width:auto;padding:5px 8px;font-size:12px;font-weight:600">
                      <option value="not-started" ${pStatus === 'not-started' ? 'selected' : ''}>Not Started</option>
                      <option value="in-progress" ${pStatus === 'in-progress' ? 'selected' : ''}>In Progress</option>
                      <option value="completed" ${pStatus === 'completed' ? 'selected' : ''}>Completed</option>
                    </select>
                    <button type="button" class="btn btn-soft btn-xs" data-open-proj="${esc(p.id)}">Details ${icon('arrowRight')}</button>
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `}
    `;

    el.querySelectorAll('[data-proj-diff]').forEach(btn => {
      btn.addEventListener('click', () => {
        stateUI.projectDifficulty = btn.dataset.projDiff;
        renderProjects();
      });
    });

    const search = el.querySelector('#project-search');
    if (search) {
      search.addEventListener('input', e => {
        stateUI.projectQuery = e.target.value;
        const pos = e.target.selectionStart;
        renderProjects();
        const next = document.getElementById('project-search');
        if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (_) {} }
      });
    }

    const resetBtn = el.querySelector('#proj-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        stateUI.projectDifficulty = 'All';
        stateUI.projectQuery = '';
        renderProjects();
      });
    }

    el.querySelectorAll('[data-proj-status]').forEach(sel => {
      sel.addEventListener('change', () => {
        const p = D.PROJECTS.find(x => x.id === sel.dataset.projStatus);
        window.SkillBridge.store.actions.setProjectStatus(sel.dataset.projStatus, sel.value);
        window.SkillBridge.ui.toast(`Project "${p ? p.title : ''}" set to ${sel.value.replace('-', ' ')}.`, 'success');
      });
    });

    el.querySelectorAll('[data-open-proj]').forEach(btn => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.openProj));
    });
  }

  function openProjectModal(projectId) {
    const D = window.SkillBridge.data;
    const { icon } = window.SkillBridge.icons;
    const p = D.PROJECTS.find(x => x.id === projectId);
    if (!p) return;
    const st = window.SkillBridge.store.getState();
    const status = st.projectStatuses[p.id] || 'not-started';

    const body = `
      <p style="font-size:15px;color:var(--text-secondary);line-height:1.65;margin-bottom:18px">${esc(p.description)}</p>
      <div class="chip-list" style="margin-bottom:20px">
        ${p.technologies.map(t => `<span class="chip chip-purple">${esc(t)}</span>`).join('')}
        <span class="chip">${icon('clock')} ${esc(p.duration)}</span>
      </div>
      <div class="grid-2" style="margin-bottom:18px">
        <div style="background:var(--surface-50);border:1px solid var(--border-subtle);border-radius:14px;padding:16px">
          <div class="career-block-label">Step-by-Step Build Architecture</div>
          <ol style="display:flex;flex-direction:column;gap:8px;font-size:13.5px;color:var(--text-secondary);padding-left:18px;list-style:decimal">
            ${p.architecture.map(a => `<li>${esc(a)}</li>`).join('')}
          </ol>
        </div>
        <div style="background:var(--surface-50);border:1px solid var(--border-subtle);border-radius:14px;padding:16px">
          <div class="career-block-label">Portfolio Deliverables</div>
          <ul class="career-rec-list">
            ${p.deliverables.map(d => `<li>${icon('checkCircle')}<span>${esc(d)}</span></li>`).join('')}
          </ul>
        </div>
      </div>
      <div style="background:var(--purple-50);border:1px solid var(--purple-200);border-radius:14px;padding:15px">
        <div class="career-block-label" style="color:var(--purple-700)">Suggested Resume Bullet Point</div>
        <p style="font-size:13.5px;color:var(--navy-900);line-height:1.55;margin-bottom:10px">"${esc(p.resumeBullet)}"</p>
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          <button type="button" class="btn btn-primary btn-xs" id="modal-add-to-resume">${icon('plus')} Add Project to Resume Builder</button>
          <button type="button" class="btn btn-outline btn-xs" id="modal-copy-bullet">${icon('copy')} Copy Bullet</button>
        </div>
      </div>
    `;

    const footer = `
      <button type="button" class="btn btn-outline" data-close-modal>Close</button>
      <button type="button" class="btn ${status === 'completed' ? 'btn-success-soft' : 'btn-navy'}" id="modal-complete-proj">
        ${icon('checkCircle')} ${status === 'completed' ? 'Completed' : 'Mark as Completed'}
      </button>
    `;

    window.SkillBridge.ui.openModal({
      eyebrow: `${p.difficulty} Project Brief • ${p.duration}`,
      title: p.title,
      body,
      footer,
      onMount(overlay) {
        overlay.querySelector('#modal-copy-bullet').addEventListener('click', () => {
          window.SkillBridge.ui.copyText(p.resumeBullet, 'Resume bullet copied to clipboard!');
        });
        overlay.querySelector('#modal-add-to-resume').addEventListener('click', () => {
          window.SkillBridge.store.actions.updateResume(res => {
            if (!res.projects.some(x => x.title.toLowerCase() === p.title.toLowerCase())) {
              res.projects.push({
                id: 'rproj-' + Date.now(),
                title: p.title,
                tech: p.technologies.join(', '),
                link: 'github.com/your-username/' + p.id,
                description: p.resumeBullet
              });
            }
          });
          window.SkillBridge.ui.toast(`"${p.title}" added to your Resume Builder!`, 'success');
        });
        overlay.querySelector('#modal-complete-proj').addEventListener('click', () => {
          window.SkillBridge.store.actions.setProjectStatus(p.id, 'completed');
          window.SkillBridge.ui.toast(`Awesome! "${p.title}" marked completed in your Dashboard.`, 'success');
          window.SkillBridge.ui.closeModal();
        });
      }
    });
  }

  /* ---------------- INTERNSHIP & CAREER HUB ---------------- */
  function renderInternships() {
    const el = document.getElementById('internships-root');
    if (!el) return;
    const D = window.SkillBridge.data;
    const { icon } = window.SkillBridge.icons;
    const st = window.SkillBridge.store.getState();

    let content = '';
    if (stateUI.internshipTab === 'opportunities') {
      const tracks = ['All', 'Software Engineering', 'Web Development', 'Data Science', 'AI & ML', 'Cybersecurity', 'Cloud Computing'];
      const items = D.SAMPLE_INTERNSHIPS.filter(i => stateUI.internshipTrack === 'All' || i.track === stateUI.internshipTrack);
      content = `
        <div class="demo-banner">
          <div class="demo-banner-main">
            ${icon('alertTriangle')}
            <span><strong>Sample Opportunities Only:</strong> These fictional demo listings illustrate typical internship requirements so you can practice saving and tracking roles — they are <strong>not live job vacancies</strong>.</span>
          </div>
          <span class="badge badge-demo">Demo Tracker • ${st.internships.applied.length} Applied</span>
        </div>
        <div class="filter-pills" style="margin-bottom:20px">
          ${tracks.map(t => `<button type="button" class="pill-btn ${stateUI.internshipTrack === t ? 'is-active' : ''}" data-int-track="${esc(t)}">${esc(t)}</button>`).join('')}
        </div>
        <div class="grid-3">
          ${items.map(item => {
            const saved = st.internships.saved.includes(item.id);
            const appRec = (st.internships.applications && st.internships.applications[item.id]) || null;
            const applied = Boolean(appRec);
            return `
              <article class="card card-hover" style="display:flex;flex-direction:column;gap:12px">
                <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px">
                  <span class="badge ${applied ? 'badge-beginner' : 'badge-demo'}">${applied ? `${icon('checkCircle')} Applied (In-App)` : 'Sample Listing'}</span>
                  <span class="badge badge-slate">${esc(item.track)}</span>
                </div>
                <div>
                  <h4 style="font-size:16.5px;font-weight:800;color:var(--navy-900)">${esc(item.role)}</h4>
                  <div style="font-size:13px;color:var(--purple-700);font-weight:600;margin-top:2px">${esc(item.org)}</div>
                </div>
                <div style="font-size:12.5px;color:var(--text-muted);display:flex;flex-wrap:wrap;gap:10px">
                  <span>${icon('mapPin')} ${esc(item.type)}</span>
                  <span>${icon('graduation')} ${esc(item.level)}</span>
                </div>
                <p style="font-size:13.5px;color:var(--text-secondary);line-height:1.55">${esc(item.summary)}</p>
                <div class="chip-list">${item.skills.map(s => `<span class="chip">${esc(s)}</span>`).join('')}</div>
                <div style="margin-top:auto;padding-top:12px;border-top:1px solid var(--border-subtle);display:flex;gap:8px">
                  <button type="button" class="btn ${saved ? 'btn-soft' : 'btn-outline'} btn-xs" style="flex:0.85" data-int-save="${esc(item.id)}">
                    ${icon('bookmark')} ${saved ? 'Saved' : 'Save'}
                  </button>
                  <button type="button" class="btn ${applied ? 'btn-success-soft' : 'btn-primary'} btn-xs" style="flex:1.4" data-int-open-apply="${esc(item.id)}">
                    ${applied ? `${icon('eye')} View Application` : `${icon('send')} Apply Now`}
                  </button>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      `;
    } else if (stateUI.internshipTab === 'guides') {
      const doneCount = st.searchChecklist.length;
      const pct = Math.round((doneCount / D.SEARCH_CHECKLIST.length) * 100);
      content = `
        <div class="grid-2">
          <div class="card">
            <span class="badge badge-purple" style="margin-bottom:10px">${icon('compass')} Playbook</span>
            <h4 style="font-size:18px;font-weight:800;color:var(--navy-900);margin-bottom:10px">Internship Search &amp; Resume Strategy</h4>
            <ul class="career-rec-list" style="gap:10px;font-size:14px">
              <li>${icon('checkCircle')}<span><strong>Start early &amp; consistently:</strong> Apply to 5–8 tailored roles weekly rather than 50 identical generic applications.</span></li>
              <li>${icon('checkCircle')}<span><strong>Lead with proof of work:</strong> Keep 2–3 deployed projects near the top of your resume with crisp action verbs (Built, Engineered, Analyzed).</span></li>
              <li>${icon('checkCircle')}<span><strong>One page, ATS-friendly:</strong> Avoid graphics, multi-column chaos, or skill progress bars; export clean selectable PDF text.</span></li>
              <li>${icon('checkCircle')}<span><strong>Quantify outcomes honestly:</strong> Mention test cases written, records analyzed, API routes built, or page load improvements.</span></li>
            </ul>
            <a href="#resume" class="btn btn-primary btn-sm" style="margin-top:18px">${icon('fileText')} Open Resume Builder</a>
          </div>
          <div class="card">
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
              <h4 style="font-size:18px;font-weight:800;color:var(--navy-900)">Application Readiness Checklist</h4>
              <span class="badge badge-purple">${pct}% Done</span>
            </div>
            <div class="progress-track" style="margin-bottom:14px"><div class="progress-fill" style="width:${pct}%"></div></div>
            <div class="subtask-list">
              ${D.SEARCH_CHECKLIST.map(c => {
                const checked = st.searchChecklist.includes(c.id);
                return `<label class="subtask-item ${checked ? 'is-checked' : ''}">
                  <input type="checkbox" ${checked ? 'checked' : ''} data-chk="${esc(c.id)}">
                  <span>${esc(c.title)}</span>
                </label>`;
              }).join('')}
            </div>
          </div>
        </div>
      `;
    } else if (stateUI.internshipTab === 'interview') {
      const qaTracks = ['All', 'Python', 'SQL', 'Web Dev', 'DSA', 'AI & ML', 'Cybersecurity', 'Behavioral'];
      const list = D.INTERVIEW_QA.filter(q => stateUI.qaTrack === 'All' || q.track === stateUI.qaTrack);
      content = `
        <div class="toolbar" style="margin-bottom:18px">
          <div class="filter-pills">
            ${qaTracks.map(t => `<button type="button" class="pill-btn ${stateUI.qaTrack === t ? 'is-active' : ''}" data-qa-track="${esc(t)}">${esc(t)}</button>`).join('')}
          </div>
          <span class="badge badge-purple">${icon('checkCircle')} ${st.practicedQA.length} / ${D.INTERVIEW_QA.length} Practiced</span>
        </div>
        <div class="accordion-list">
          ${list.map(qa => {
            const isOpen = stateUI.openQaId === qa.id;
            const practiced = st.practicedQA.includes(qa.id);
            return `
              <div class="accordion-item ${isOpen ? 'is-open' : ''}">
                <button type="button" class="accordion-trigger" data-qa-toggle="${esc(qa.id)}">
                  <span style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                    <span class="badge ${practiced ? 'badge-beginner' : 'badge-slate'}">${esc(qa.track)}</span>
                    <span>${esc(qa.q)}</span>
                  </span>
                  ${icon('chevronDown')}
                </button>
                ${isOpen ? `
                  <div class="accordion-panel">
                    <p style="margin-bottom:12px">${esc(qa.a)}</p>
                    <button type="button" class="btn ${practiced ? 'btn-success-soft' : 'btn-soft'} btn-xs" data-qa-practice="${esc(qa.id)}">
                      ${icon('checkCircle')} ${practiced ? 'Practiced' : 'Mark as Practiced'}
                    </button>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      content = `
        <div class="grid-3" style="margin-bottom:24px">
          ${D.OUTREACH_TEMPLATES.map(t => `
            <div class="template-card">
              <div>
                <span class="badge badge-purple" style="margin-bottom:6px">${esc(t.audience)}</span>
                <h4 style="font-size:15.5px;font-weight:800;color:var(--navy-900)">${esc(t.title)}</h4>
              </div>
              <div class="template-box">${esc(t.body)}</div>
              <button type="button" class="btn btn-navy btn-sm" style="margin-top:auto" data-copy-tpl="${esc(t.id)}">${icon('copy')} Copy Template</button>
            </div>
          `).join('')}
        </div>
        <div class="card" style="background:linear-gradient(135deg,#0f1936 0%,#3b0764 100%);color:#fff;border:none">
          <h4 style="font-size:18px;font-weight:800;margin-bottom:8px">${icon('star')} Portfolio-Building Golden Rules</h4>
          <div class="grid-3" style="margin-top:14px">
            <div><strong style="color:#c4b5fd">1. Clear READMEs</strong><p style="font-size:13px;color:#cbd5e1;margin-top:4px">Include what it solves, tech stack, setup commands, and a clear screenshot or live link.</p></div>
            <div><strong style="color:#c4b5fd">2. Show Your Thinking</strong><p style="font-size:13px;color:#cbd5e1;margin-top:4px">Explain trade-offs, bugs you solved, and how you tested edge cases — interviewers love clarity.</p></div>
            <div><strong style="color:#c4b5fd">3. Quality Over Quantity</strong><p style="font-size:13px;color:#cbd5e1;margin-top:4px">Two polished, deployed, well-documented apps beat ten half-finished tutorial clones every time.</p></div>
          </div>
        </div>
      `;
    }

    el.innerHTML = `
      <div class="tabs-bar" role="tablist" aria-label="Internship and career resources">
        <button type="button" role="tab" class="tab-btn ${stateUI.internshipTab === 'opportunities' ? 'is-active' : ''}" data-int-tab="opportunities">${icon('briefcase')} Sample Opportunities</button>
        <button type="button" role="tab" class="tab-btn ${stateUI.internshipTab === 'guides' ? 'is-active' : ''}" data-int-tab="guides">${icon('bookOpen')} Search &amp; Resume Guide</button>
        <button type="button" role="tab" class="tab-btn ${stateUI.internshipTab === 'interview' ? 'is-active' : ''}" data-int-tab="interview">${icon('lightbulb')} Interview Prep &amp; Q&amp;A</button>
        <button type="button" role="tab" class="tab-btn ${stateUI.internshipTab === 'comms' ? 'is-active' : ''}" data-int-tab="comms">${icon('mail')} Communication &amp; Portfolio</button>
      </div>
      ${content}
    `;

    el.querySelectorAll('[data-int-tab]').forEach(btn => {
      btn.addEventListener('click', () => { stateUI.internshipTab = btn.dataset.intTab; renderInternships(); });
    });
    el.querySelectorAll('[data-int-track]').forEach(btn => {
      btn.addEventListener('click', () => { stateUI.internshipTrack = btn.dataset.intTrack; renderInternships(); });
    });
    el.querySelectorAll('[data-int-save]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.SkillBridge.store.actions.toggleInternshipSaved(btn.dataset.intSave);
        window.SkillBridge.ui.toast('Updated saved sample opportunity.', 'info');
      });
    });
    el.querySelectorAll('[data-int-open-apply]').forEach(btn => {
      btn.addEventListener('click', () => openApplicationModal(btn.dataset.intOpenApply));
    });
    el.querySelectorAll('[data-chk]').forEach(cb => {
      cb.addEventListener('change', () => window.SkillBridge.store.actions.toggleChecklistItem(cb.dataset.chk));
    });
    el.querySelectorAll('[data-qa-track]').forEach(btn => {
      btn.addEventListener('click', () => { stateUI.qaTrack = btn.dataset.qaTrack; renderInternships(); });
    });
    el.querySelectorAll('[data-qa-toggle]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.qaToggle;
        stateUI.openQaId = stateUI.openQaId === id ? '' : id;
        renderInternships();
      });
    });
    el.querySelectorAll('[data-qa-practice]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.SkillBridge.store.actions.togglePracticedQA(btn.dataset.qaPractice);
        window.SkillBridge.ui.toast('Interview practice progress saved!', 'success');
      });
    });
    el.querySelectorAll('[data-copy-tpl]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tpl = D.OUTREACH_TEMPLATES.find(x => x.id === btn.dataset.copyTpl);
        if (tpl) window.SkillBridge.ui.copyText(tpl.body, `Copied "${tpl.title}" template!`);
      });
    });
  }

  function openApplicationModal(internshipId) {
    const D = window.SkillBridge.data;
    const { icon } = window.SkillBridge.icons;
    const st = window.SkillBridge.store.getState();
    const item = D.SAMPLE_INTERNSHIPS.find(x => x.id === internshipId);
    if (!item) return;

    const existing = st.internships.applications && st.internships.applications[internshipId];

    // If already submitted, show the live submitted application receipt + withdraw option
    if (existing) {
      const body = `
        <div style="background:var(--emerald-50);border:1px solid #a7f3d0;border-radius:14px;padding:15px;margin-bottom:18px;display:flex;align-items:center;gap:12px">
          <div style="width:40px;height:40px;border-radius:50%;background:var(--emerald-500);color:#fff;display:flex;align-items:center;justify-content:center;flex-shrink:0">${icon('check')}</div>
          <div>
            <div style="font-weight:800;color:var(--navy-900);font-size:15px">Application Submitted Inside SkillBridge AI</div>
            <div style="font-size:12.5px;color:var(--text-secondary)">Status: <strong>${esc(existing.status)}</strong> • Submitted on ${esc(existing.submittedAt)}</div>
          </div>
        </div>
        <div class="grid-2" style="gap:12px;margin-bottom:16px">
          <div style="background:var(--surface-50);border:1px solid var(--border-subtle);border-radius:12px;padding:14px">
            <div class="career-block-label">Applicant Details</div>
            <div style="font-size:13.5px;display:flex;flex-direction:column;gap:4px;color:var(--navy-900)">
              <span><strong>Name:</strong> ${esc(existing.fullName)}</span>
              <span><strong>Email:</strong> ${esc(existing.email)}</span>
              <span><strong>Phone:</strong> ${esc(existing.phone)}</span>
              <span><strong>College:</strong> ${esc(existing.college)} (${esc(existing.gradYear)})</span>
            </div>
          </div>
          <div style="background:var(--surface-50);border:1px solid var(--border-subtle);border-radius:12px;padding:14px">
            <div class="career-block-label">Links &amp; Resume</div>
            <div style="font-size:13.5px;display:flex;flex-direction:column;gap:4px;color:var(--navy-900)">
              <span><strong>Resume:</strong> ${esc(existing.resumeLabel || 'Not attached')}</span>
              ${existing.github ? `<span><strong>GitHub / Portfolio:</strong> ${esc(existing.github)}</span>` : ''}
              ${existing.linkedin ? `<span><strong>LinkedIn:</strong> ${esc(existing.linkedin)}</span>` : ''}
            </div>
          </div>
        </div>
        <div style="background:var(--surface-50);border:1px solid var(--border-subtle);border-radius:12px;padding:14px;margin-bottom:14px">
          <div class="career-block-label">Cover Note</div>
          <p style="font-size:13.5px;color:var(--text-secondary);line-height:1.58">${esc(existing.coverNote)}</p>
        </div>
        <div class="auth-demo-note">
          ${icon('info')}
          <span><strong>Sample Listing Demo:</strong> This application is saved inside your SkillBridge AI account for practice and tracking — it was not sent to an external company.</span>
        </div>
      `;
      window.SkillBridge.ui.openModal({
        eyebrow: `${item.org} • ${item.track}`,
        title: `Application: ${item.role}`,
        body,
        footer: `
          <button type="button" class="btn btn-danger-soft btn-sm" id="app-withdraw">${icon('trash')} Withdraw Application</button>
          <button type="button" class="btn btn-navy btn-sm" data-close-modal>Close</button>
        `,
        onMount(overlay) {
          overlay.querySelector('#app-withdraw').addEventListener('click', async () => {
            if (window.SkillBridge.backend && window.SkillBridge.backend.getUser()) {
              const r = await window.SkillBridge.backend.withdrawApplication(internshipId);
              if (!r.ok && !r.localOnly) {
                window.SkillBridge.ui.toast(`Could not withdraw from cloud: ${r.error}`, 'error');
                return;
              }
            }
            window.SkillBridge.store.actions.withdrawApplication(internshipId);
            window.SkillBridge.ui.closeModal();
            window.SkillBridge.ui.toast(`Withdrew your application for ${item.role}.`, 'info');
          });
        }
      });
      return;
    }

    // Blank defaults — only populate values the user themselves already entered
    const rp = (st.resume && st.resume.personal) || {};
    const acc = window.SkillBridge.store.getCurrentAccount();
    const preName = (acc && acc.name) || rp.fullName || '';
    const preEmail = (acc && acc.email) || rp.email || '';
    const prePhone = (acc && acc.phone) || rp.phone || '';
    const resumeScore = window.SkillBridge.store.computeResumeScore().score;
    let pickedFileName = '';

    const body = `
      <div class="auth-demo-note" style="margin-bottom:16px">
        ${icon('info')}
        <span><strong>Direct In-App Application (Demo):</strong> Apply right here inside SkillBridge AI. Your submission is saved directly to your account &amp; Dashboard (no external employer server connected).</span>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:16px">
        <span class="chip chip-purple">${esc(item.track)}</span>
        <span class="chip">${icon('mapPin')} ${esc(item.type)}</span>
        <span class="chip">${icon('graduation')} ${esc(item.level)}</span>
      </div>
      <form id="int-apply-form" novalidate style="display:flex;flex-direction:column;gap:14px">
        <div class="form-grid-2">
          <div class="field">
            <label class="field-label" for="ap-name">Full Name *</label>
            <input class="input" id="ap-name" placeholder="Enter your full name" value="${esc(preName)}" required>
          </div>
          <div class="field">
            <label class="field-label" for="ap-email">Email Address *</label>
            <input class="input" type="email" id="ap-email" placeholder="you@college.edu" value="${esc(preEmail)}" required>
          </div>
          <div class="field">
            <label class="field-label" for="ap-phone">Phone Number *</label>
            <input class="input" type="tel" id="ap-phone" placeholder="Enter phone number" value="${esc(prePhone)}" required>
          </div>
          <div class="field">
            <label class="field-label" for="ap-year">Graduation Year *</label>
            <select class="select" id="ap-year">
              <option value="">Select year</option>
              <option>2025</option><option>2026</option><option>2027</option><option>2028</option><option>2029</option><option>Other</option>
            </select>
          </div>
        </div>
        <div class="field">
          <label class="field-label" for="ap-college">College / University &amp; Degree *</label>
          <input class="input" id="ap-college" placeholder="e.g. B.Tech Computer Science, University Name" value="${esc(st.profile.college || '')}" required>
        </div>
        <div class="form-grid-2">
          <div class="field">
            <label class="field-label" for="ap-github">GitHub / Portfolio Link</label>
            <input class="input" id="ap-github" placeholder="https://github.com/your-username" value="${esc(rp.github || '')}">
          </div>
          <div class="field">
            <label class="field-label" for="ap-linkedin">LinkedIn Profile</label>
            <input class="input" id="ap-linkedin" placeholder="https://linkedin.com/in/your-name" value="${esc(rp.linkedin || '')}">
          </div>
        </div>
        <div class="field">
          <label class="field-label">Resume Attachment</label>
          <div style="display:flex;flex-direction:column;gap:8px;padding:12px;border-radius:12px;background:var(--surface-50);border:1px solid var(--border-subtle)">
            <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:var(--navy-900);cursor:pointer">
              <input type="checkbox" id="ap-use-builder" checked style="accent-color:var(--purple-600);width:16px;height:16px">
              Attach my SkillBridge Resume Builder profile (Readiness: ${resumeScore}/100)
            </label>
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:12.5px;color:var(--purple-700);font-weight:600;cursor:pointer">
              ${icon('upload')} <span id="ap-file-label">Or upload resume file (.pdf, .doc, .docx)</span>
              <input type="file" id="ap-file" accept=".pdf,.doc,.docx" style="display:none">
            </label>
          </div>
        </div>
        <div class="field">
          <label class="field-label" for="ap-cover">Why are you a strong fit for this role? *</label>
          <textarea class="textarea" id="ap-cover" style="min-height:84px" placeholder="Briefly share your relevant skills, a project you built, and what excites you about this internship..."></textarea>
        </div>
        <p id="ap-err" class="field-error" style="display:none"></p>
      </form>
    `;

    window.SkillBridge.ui.openModal({
      eyebrow: `Apply Directly • ${item.org}`,
      title: `Apply for ${item.role}`,
      body,
      footer: `
        <button type="button" class="btn btn-outline btn-sm" data-close-modal>Cancel</button>
        <button type="button" class="btn btn-primary btn-sm" id="ap-submit-btn">${icon('send')} Submit Application</button>
      `,
      onMount(overlay) {
        const fileInp = overlay.querySelector('#ap-file');
        const fileLbl = overlay.querySelector('#ap-file-label');
        fileInp.addEventListener('change', () => {
          if (fileInp.files && fileInp.files[0]) {
            pickedFileName = fileInp.files[0].name;
            fileLbl.textContent = `Selected: ${pickedFileName}`;
          }
        });

        overlay.querySelector('#ap-submit-btn').addEventListener('click', async () => {
          const fullName = overlay.querySelector('#ap-name').value.trim();
          const email = overlay.querySelector('#ap-email').value.trim();
          const phone = overlay.querySelector('#ap-phone').value.trim();
          const gradYear = overlay.querySelector('#ap-year').value;
          const college = overlay.querySelector('#ap-college').value.trim();
          const github = overlay.querySelector('#ap-github').value.trim();
          const linkedin = overlay.querySelector('#ap-linkedin').value.trim();
          const coverNote = overlay.querySelector('#ap-cover').value.trim();
          const useBuilder = overlay.querySelector('#ap-use-builder').checked;
          const err = overlay.querySelector('#ap-err');

          if (fullName.length < 2) { err.textContent = 'Please enter your full name.'; err.style.display = 'block'; return; }
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { err.textContent = 'Please enter a valid email address.'; err.style.display = 'block'; return; }
          if (phone.replace(/\D/g, '').length < 7) { err.textContent = 'Please enter a valid phone number.'; err.style.display = 'block'; return; }
          if (!gradYear) { err.textContent = 'Please select your graduation year.'; err.style.display = 'block'; return; }
          if (college.length < 3) { err.textContent = 'Please enter your college or degree.'; err.style.display = 'block'; return; }
          if (coverNote.length < 15) { err.textContent = 'Please write a brief cover note (at least 15 characters).'; err.style.display = 'block'; return; }

          const resumeLabel = pickedFileName
            ? `Uploaded: ${pickedFileName}`
            : useBuilder
              ? `SkillBridge Resume Builder (${resumeScore}/100)`
              : 'Not attached';

          const payload = {
            role: item.role,
            org: item.org,
            fullName,
            email,
            phone,
            gradYear,
            college,
            github,
            linkedin,
            coverNote,
            resumeLabel
          };

          const submitBtn = overlay.querySelector('#ap-submit-btn');
          submitBtn.disabled = true;
          submitBtn.textContent = 'Submitting...';
          let savedToCloud = false;

          if (window.SkillBridge.backend && window.SkillBridge.backend.getUser()) {
            const res = await window.SkillBridge.backend.submitApplication(internshipId, payload);
            if (!res.ok && !res.localOnly) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = `${icon('send')} Submit Application`;
              err.textContent = res.error || 'Could not submit application.';
              err.style.display = 'block';
              return;
            }
            savedToCloud = res.ok;
          }

          window.SkillBridge.store.actions.submitApplication(internshipId, {
            ...payload,
            status: savedToCloud ? 'Submitted' : 'Submitted (Local)'
          });

          window.SkillBridge.ui.closeModal();
          window.SkillBridge.ui.toast(
            savedToCloud
              ? `Application saved to Supabase database for ${item.role}!`
              : `Application saved locally for ${item.role}. Sign in to store it in the cloud database!`,
            'success'
          );
        });
      }
    });
  }

  window.SkillBridge.viewsGrowth = { renderRoadmaps, renderProjects, renderInternships, openApplicationModal };
})();
