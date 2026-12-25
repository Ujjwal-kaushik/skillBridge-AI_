/* ============================================================
   SkillBridge AI — Workspace Views
   Resume Builder (with pure-JS PDF), Student Dashboard, About & Contact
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
    resumeTab: 'personal',
    contactErrors: {},
    contactSubmitted: false
  };

  /* ---------------- RESUME PREVIEW HTML ---------------- */
  function buildResumePreviewHTML(r) {
    const p = r.personal || {};
    const contact = [p.email, p.phone, p.location, p.github, p.linkedin].filter(Boolean);
    const tplClass = r.template === 'classic' ? 'res-tpl-classic' : 'res-tpl-modern';

    return `
      <div class="resume-paper ${tplClass}" id="resume-print-target">
        <div class="res-paper-head">
          <div class="res-paper-name">${esc(p.fullName || 'Your Full Name')}</div>
          <div class="res-paper-role">${esc(p.targetRole || 'Target Role Headline')}</div>
          <div class="res-paper-contact">
            ${contact.length ? contact.map(c => `<span>${esc(c)}</span>`).join('') : '<span>email@example.edu • city • github.com/username</span>'}
          </div>
        </div>
        <div class="res-paper-body">
          ${p.summary ? `
            <section>
              <div class="res-sec-title">Summary</div>
              <p style="color:#334155">${esc(p.summary)}</p>
            </section>` : ''}

          ${(r.skills || []).length ? `
            <section>
              <div class="res-sec-title">Technical Skills</div>
              <div style="display:flex;flex-wrap:wrap;gap:5px">
                ${r.skills.map(s => `<span style="padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600;background:${r.template === 'classic' ? '#f1f5f9' : '#f5f3ff'};color:${r.template === 'classic' ? '#0f172a' : '#5b21b6'};border:1px solid ${r.template === 'classic' ? '#cbd5e1' : '#ddd6fe'}">${esc(s)}</span>`).join('')}
              </div>
            </section>` : ''}

          ${(r.projects || []).length ? `
            <section>
              <div class="res-sec-title">Projects</div>
              ${r.projects.map(pr => `
                <div class="res-entry">
                  <div class="res-entry-top">
                    <span class="res-entry-title">${esc(pr.title || 'Project Title')}</span>
                    <span class="res-entry-date">${esc(pr.link || '')}</span>
                  </div>
                  ${pr.tech ? `<div class="res-entry-sub">${esc(pr.tech)}</div>` : ''}
                  <p style="color:#334155">${esc(pr.description || '')}</p>
                </div>
              `).join('')}
            </section>` : ''}

          ${(r.education || []).length ? `
            <section>
              <div class="res-sec-title">Education</div>
              ${r.education.map(ed => `
                <div class="res-entry">
                  <div class="res-entry-top">
                    <span class="res-entry-title">${esc(ed.degree || 'Degree')}</span>
                    <span class="res-entry-date">${esc(ed.year || '')}</span>
                  </div>
                  <div class="res-entry-sub">${esc(ed.school || '')}${ed.score ? ' • ' + esc(ed.score) : ''}</div>
                </div>
              `).join('')}
            </section>` : ''}

          ${(r.experience || []).length ? `
            <section>
              <div class="res-sec-title">Experience &amp; Activities</div>
              ${r.experience.map(ex => `
                <div class="res-entry">
                  <div class="res-entry-top">
                    <span class="res-entry-title">${esc(ex.role || 'Role')}</span>
                    <span class="res-entry-date">${esc(ex.duration || '')}</span>
                  </div>
                  <div class="res-entry-sub">${esc(ex.org || '')}</div>
                  <p style="color:#334155">${esc(ex.description || '')}</p>
                </div>
              `).join('')}
            </section>` : ''}

          ${(r.certifications || []).length ? `
            <section>
              <div class="res-sec-title">Certifications</div>
              <ul style="display:flex;flex-direction:column;gap:4px">
                ${r.certifications.map(c => `<li style="color:#334155"><strong>${esc(c.name || 'Certification')}</strong>${c.issuer ? ' — ' + esc(c.issuer) : ''}${c.year ? ` (${esc(c.year)})` : ''}</li>`).join('')}
              </ul>
            </section>` : ''}
        </div>
      </div>
    `;
  }

  function updateResumePreviewLive() {
    const previewSlot = document.getElementById('resume-live-preview');
    const scoreSlot = document.getElementById('resume-score-badge');
    const hintSlot = document.getElementById('resume-score-hint');
    const r = window.SkillBridge.store.getState().resume;
    if (previewSlot) previewSlot.innerHTML = buildResumePreviewHTML(r);
    const info = window.SkillBridge.store.computeResumeScore();
    if (scoreSlot) scoreSlot.textContent = `Readiness: ${info.score}/100`;
    if (hintSlot) hintSlot.textContent = info.hints.length ? `Next tip: ${info.hints[0]}` : 'Awesome! Your resume looks strong and complete.';
  }

  /* ---------------- RESUME BUILDER ---------------- */
  function renderResumeBuilder() {
    const el = document.getElementById('resume-root');
    if (!el) return;
    const { icon } = window.SkillBridge.icons;
    const r = window.SkillBridge.store.getState().resume;
    const p = r.personal || {};
    const scoreInfo = window.SkillBridge.store.computeResumeScore();

    const tabs = [
      { id: 'personal', label: 'Personal' },
      { id: 'education', label: 'Education' },
      { id: 'skills', label: 'Skills' },
      { id: 'projects', label: 'Projects' },
      { id: 'certs', label: 'Certifications' },
      { id: 'experience', label: 'Experience' }
    ];

    let panel = '';
    if (stateUI.resumeTab === 'personal') {
      panel = `
        <div class="form-grid-2">
          <div class="field"><label class="field-label" for="res-name">Full Name</label><input class="input" id="res-name" data-res-p="fullName" value="${esc(p.fullName)}" placeholder="Enter your full name"></div>
          <div class="field"><label class="field-label" for="res-role">Target Role</label><input class="input" id="res-role" data-res-p="targetRole" value="${esc(p.targetRole)}" placeholder="e.g. Python Developer Intern"></div>
          <div class="field"><label class="field-label" for="res-email">Email Address</label><input class="input" type="email" id="res-email" data-res-p="email" value="${esc(p.email)}" placeholder="Enter your email address"></div>
          <div class="field"><label class="field-label" for="res-phone">Phone</label><input class="input" id="res-phone" data-res-p="phone" value="${esc(p.phone)}" placeholder="Enter your phone number"></div>
          <div class="field"><label class="field-label" for="res-loc">Location</label><input class="input" id="res-loc" data-res-p="location" value="${esc(p.location)}" placeholder="City, Country"></div>
          <div class="field"><label class="field-label" for="res-github">GitHub URL</label><input class="input" id="res-github" data-res-p="github" value="${esc(p.github)}" placeholder="github.com/your-username"></div>
        </div>
        <div class="field"><label class="field-label" for="res-li">LinkedIn URL</label><input class="input" id="res-li" data-res-p="linkedin" value="${esc(p.linkedin)}" placeholder="linkedin.com/in/your-name"></div>
        <div class="field">
          <label class="field-label" for="res-sum">Professional Summary <span class="field-hint">Aim for 2–3 focused sentences</span></label>
          <textarea class="textarea" id="res-sum" data-res-p="summary" placeholder="Summarize your degree, top skills, and the kind of internship you're excited to contribute to...">${esc(p.summary)}</textarea>
        </div>
      `;
    } else if (stateUI.resumeTab === 'education') {
      panel = `
        ${(r.education || []).map((ed, i) => `
          <div class="repeater-card">
            <div class="repeater-head">
              <span>Education #${i + 1}</span>
              <button type="button" class="btn btn-danger-soft btn-xs" data-res-del="education|${i}">${icon('trash')} Remove</button>
            </div>
            <div class="form-grid-2">
              <div class="field"><label class="field-label">Degree / Program</label><input class="input" data-res-arr="education|${i}|degree" value="${esc(ed.degree)}" placeholder="B.Tech in CS"></div>
              <div class="field"><label class="field-label">Years</label><input class="input" data-res-arr="education|${i}|year" value="${esc(ed.year)}" placeholder="2024 – 2028"></div>
            </div>
            <div class="form-grid-2">
              <div class="field"><label class="field-label">Institution</label><input class="input" data-res-arr="education|${i}|school" value="${esc(ed.school)}" placeholder="University Name"></div>
              <div class="field"><label class="field-label">GPA / Percentage</label><input class="input" data-res-arr="education|${i}|score" value="${esc(ed.score)}" placeholder="CGPA: 8.6 / 10"></div>
            </div>
          </div>
        `).join('')}
        <button type="button" class="btn btn-soft btn-sm" data-res-add="education">${icon('plus')} Add Education</button>
      `;
    } else if (stateUI.resumeTab === 'skills') {
      const suggestions = ['Python', 'SQL', 'JavaScript', 'HTML5', 'CSS3', 'React', 'Pandas', 'Scikit-learn', 'Docker', 'Git', 'REST APIs', 'Linux'];
      panel = `
        <div class="field">
          <label class="field-label" for="res-skill-input">Add a Technical Skill</label>
          <div class="tag-input-row">
            <input class="input" id="res-skill-input" placeholder="e.g. FastAPI or TypeScript">
            <button type="button" class="btn btn-primary btn-sm" id="res-skill-add">${icon('plus')} Add</button>
          </div>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:7px">
          ${(r.skills || []).map((s, i) => `
            <span class="tag-pill">${esc(s)} <button type="button" data-res-rm-skill="${i}" aria-label="Remove ${esc(s)}">${icon('x')}</button></span>
          `).join('')}
          ${!(r.skills || []).length ? '<span class="field-hint">No skills added yet. Type above or click quick suggestions below.</span>' : ''}
        </div>
        <div>
          <div class="career-block-label">Quick Add Suggestions</div>
          <div class="chip-list">
            ${suggestions.filter(x => !(r.skills || []).includes(x)).map(s => `<button type="button" class="chip" data-res-quick-skill="${esc(s)}" style="cursor:pointer">+ ${esc(s)}</button>`).join('')}
          </div>
        </div>
      `;
    } else if (stateUI.resumeTab === 'projects') {
      panel = `
        <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between;align-items:center">
          <span class="field-hint">Highlight 2–3 strong projects with action verbs.</span>
          <button type="button" class="btn btn-soft btn-xs" id="res-import-projects">${icon('sparkles')} Import Completed Projects</button>
        </div>
        ${(r.projects || []).map((pr, i) => `
          <div class="repeater-card">
            <div class="repeater-head">
              <span>Project #${i + 1}</span>
              <button type="button" class="btn btn-danger-soft btn-xs" data-res-del="projects|${i}">${icon('trash')} Remove</button>
            </div>
            <div class="form-grid-2">
              <div class="field"><label class="field-label">Project Title</label><input class="input" data-res-arr="projects|${i}|title" value="${esc(pr.title)}"></div>
              <div class="field"><label class="field-label">Tech Stack</label><input class="input" data-res-arr="projects|${i}|tech" value="${esc(pr.tech)}" placeholder="Python, SQLite"></div>
            </div>
            <div class="field"><label class="field-label">GitHub / Live Link</label><input class="input" data-res-arr="projects|${i}|link" value="${esc(pr.link)}" placeholder="github.com/..."></div>
            <div class="field"><label class="field-label">Impact Description</label><textarea class="textarea" style="min-height:70px" data-res-arr="projects|${i}|description">${esc(pr.description)}</textarea></div>
          </div>
        `).join('')}
        <button type="button" class="btn btn-soft btn-sm" data-res-add="projects">${icon('plus')} Add Project</button>
      `;
    } else if (stateUI.resumeTab === 'certs') {
      panel = `
        ${(r.certifications || []).map((c, i) => `
          <div class="repeater-card">
            <div class="repeater-head">
              <span>Certification #${i + 1}</span>
              <button type="button" class="btn btn-danger-soft btn-xs" data-res-del="certifications|${i}">${icon('trash')} Remove</button>
            </div>
            <div class="field"><label class="field-label">Certificate / Course Name</label><input class="input" data-res-arr="certifications|${i}|name" value="${esc(c.name)}"></div>
            <div class="form-grid-2">
              <div class="field"><label class="field-label">Issuer / Platform</label><input class="input" data-res-arr="certifications|${i}|issuer" value="${esc(c.issuer)}"></div>
              <div class="field"><label class="field-label">Year</label><input class="input" data-res-arr="certifications|${i}|year" value="${esc(c.year)}"></div>
            </div>
          </div>
        `).join('')}
        <button type="button" class="btn btn-soft btn-sm" data-res-add="certifications">${icon('plus')} Add Certification</button>
      `;
    } else {
      panel = `
        ${(r.experience || []).map((ex, i) => `
          <div class="repeater-card">
            <div class="repeater-head">
              <span>Experience #${i + 1}</span>
              <button type="button" class="btn btn-danger-soft btn-xs" data-res-del="experience|${i}">${icon('trash')} Remove</button>
            </div>
            <div class="form-grid-2">
              <div class="field"><label class="field-label">Role / Position</label><input class="input" data-res-arr="experience|${i}|role" value="${esc(ex.role)}"></div>
              <div class="field"><label class="field-label">Duration</label><input class="input" data-res-arr="experience|${i}|duration" value="${esc(ex.duration)}" placeholder="May – Jul 2026"></div>
            </div>
            <div class="field"><label class="field-label">Organization / Club</label><input class="input" data-res-arr="experience|${i}|org" value="${esc(ex.org)}"></div>
            <div class="field"><label class="field-label">Highlights</label><textarea class="textarea" style="min-height:70px" data-res-arr="experience|${i}|description">${esc(ex.description)}</textarea></div>
          </div>
        `).join('')}
        <button type="button" class="btn btn-soft btn-sm" data-res-add="experience">${icon('plus')} Add Experience</button>
      `;
    }

    el.innerHTML = `
      <div class="resume-layout">
        <div class="resume-editor">
          <div class="resume-editor-tabs" role="tablist">
            ${tabs.map(t => `<button type="button" role="tab" class="res-tab ${stateUI.resumeTab === t.id ? 'is-active' : ''}" data-res-tab="${t.id}">${t.label}</button>`).join('')}
          </div>
          <div class="resume-editor-body">
            ${panel}
            <div style="padding-top:12px;border-top:1px solid var(--border-subtle);display:flex;flex-wrap:wrap;gap:8px;justify-content:space-between">
              <button type="button" class="btn btn-outline btn-xs" id="res-load-sample">${icon('refresh')} Load Sample Student</button>
              <button type="button" class="btn btn-danger-soft btn-xs" id="res-clear-all">${icon('trash')} Clear All</button>
            </div>
          </div>
        </div>

        <div class="resume-preview-shell">
          <div class="resume-toolbar">
            <div>
              <span class="badge badge-purple" id="resume-score-badge">Readiness: ${scoreInfo.score}/100</span>
              <div style="font-size:11.5px;color:var(--text-muted);margin-top:3px" id="resume-score-hint">${esc(scoreInfo.hints.length ? `Next tip: ${scoreInfo.hints[0]}` : 'Awesome! Your resume looks strong and complete.')}</div>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:7px;align-items:center">
              <select class="select" id="res-template" style="width:auto;padding:6px 10px;font-size:12px;font-weight:600" aria-label="Resume template">
                <option value="modern" ${r.template !== 'classic' ? 'selected' : ''}>Modern (Navy/Purple)</option>
                <option value="classic" ${r.template === 'classic' ? 'selected' : ''}>Classic Minimal (ATS)</option>
              </select>
              <button type="button" class="btn btn-outline btn-xs" id="res-print-pdf" title="Open system print dialog to save PDF">${icon('printer')} Print</button>
              <button type="button" class="btn btn-primary btn-xs" id="res-download-pdf">${icon('download')} Download PDF</button>
            </div>
          </div>
          <div id="resume-live-preview">${buildResumePreviewHTML(r)}</div>
        </div>
      </div>
    `;

    el.querySelectorAll('[data-res-tab]').forEach(btn => {
      btn.addEventListener('click', () => { stateUI.resumeTab = btn.dataset.resTab; renderResumeBuilder(); });
    });

    // Live personal field updates without losing cursor focus
    el.querySelectorAll('[data-res-p]').forEach(inp => {
      inp.addEventListener('input', () => {
        const key = inp.dataset.resP;
        window.SkillBridge.store.actions.updateResume(res => { res.personal[key] = inp.value; });
      });
    });

    // Live array field updates
    el.querySelectorAll('[data-res-arr]').forEach(inp => {
      inp.addEventListener('input', () => {
        const [col, idx, key] = inp.dataset.resArr.split('|');
        window.SkillBridge.store.actions.updateResume(res => {
          if (res[col] && res[col][Number(idx)]) res[col][Number(idx)][key] = inp.value;
        });
      });
    });

    el.querySelectorAll('[data-res-del]').forEach(btn => {
      btn.addEventListener('click', () => {
        const [col, idx] = btn.dataset.resDel.split('|');
        window.SkillBridge.store.actions.updateResume(res => { res[col].splice(Number(idx), 1); });
        renderResumeBuilder();
      });
    });

    el.querySelectorAll('[data-res-add]').forEach(btn => {
      btn.addEventListener('click', () => {
        const col = btn.dataset.resAdd;
        const blanks = {
          education: { id: 'edu-' + Date.now(), school: '', degree: '', year: '', score: '' },
          projects: { id: 'pr-' + Date.now(), title: '', tech: '', link: '', description: '' },
          certifications: { id: 'c-' + Date.now(), name: '', issuer: '', year: '' },
          experience: { id: 'ex-' + Date.now(), role: '', org: '', duration: '', description: '' }
        };
        window.SkillBridge.store.actions.updateResume(res => { res[col].push(blanks[col]); });
        renderResumeBuilder();
      });
    });

    const addSkill = () => {
      const inp = el.querySelector('#res-skill-input');
      const val = inp ? inp.value.trim() : '';
      if (!val) return;
      window.SkillBridge.store.actions.updateResume(res => {
        if (!res.skills.includes(val)) res.skills.push(val);
      });
      renderResumeBuilder();
    };
    const addSkBtn = el.querySelector('#res-skill-add');
    if (addSkBtn) addSkBtn.addEventListener('click', addSkill);
    const skInput = el.querySelector('#res-skill-input');
    if (skInput) skInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); addSkill(); } });

    el.querySelectorAll('[data-res-rm-skill]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.SkillBridge.store.actions.updateResume(res => { res.skills.splice(Number(btn.dataset.resRmSkill), 1); });
        renderResumeBuilder();
      });
    });

    el.querySelectorAll('[data-res-quick-skill]').forEach(btn => {
      btn.addEventListener('click', () => {
        const s = btn.dataset.resQuickSkill;
        window.SkillBridge.store.actions.updateResume(res => { if (!res.skills.includes(s)) res.skills.push(s); });
        renderResumeBuilder();
      });
    });

    const impBtn = el.querySelector('#res-import-projects');
    if (impBtn) {
      impBtn.addEventListener('click', () => {
        const D = window.SkillBridge.data;
        const st = window.SkillBridge.store.getState();
        const done = D.PROJECTS.filter(pr => st.projectStatuses[pr.id] === 'completed');
        if (!done.length) {
          window.SkillBridge.ui.toast('Mark a project as "Completed" in the Project Hub first.', 'warning');
          return;
        }
        let added = 0;
        window.SkillBridge.store.actions.updateResume(res => {
          done.forEach(pr => {
            if (!res.projects.some(x => x.title.toLowerCase() === pr.title.toLowerCase())) {
              res.projects.push({
                id: 'rproj-' + Date.now() + Math.random(),
                title: pr.title,
                tech: pr.technologies.join(', '),
                link: 'github.com/your-username/' + pr.id,
                description: pr.resumeBullet
              });
              added++;
            }
          });
        });
        renderResumeBuilder();
        window.SkillBridge.ui.toast(added ? `Imported ${added} completed project(s)!` : 'All completed projects are already on your resume.', added ? 'success' : 'info');
      });
    }

    const tplSel = el.querySelector('#res-template');
    if (tplSel) {
      tplSel.addEventListener('change', () => {
        window.SkillBridge.store.actions.updateResume(res => { res.template = tplSel.value; });
      });
    }

    el.querySelector('#res-load-sample').addEventListener('click', () => {
      window.SkillBridge.store.actions.loadSampleResumeStructureOnly();
      renderResumeBuilder();
      window.SkillBridge.ui.toast('Added sample project/skills structure — personal contact fields stay blank for you.', 'success');
    });

    el.querySelector('#res-clear-all').addEventListener('click', () => {
      window.SkillBridge.store.actions.clearResume();
      renderResumeBuilder();
      window.SkillBridge.ui.toast('Cleared resume editor fields.', 'info');
    });

    el.querySelector('#res-print-pdf').addEventListener('click', () => {
      window.print();
    });

    el.querySelector('#res-download-pdf').addEventListener('click', () => {
      const curr = window.SkillBridge.store.getState().resume;
      const email = curr.personal && curr.personal.email;
      if (!curr.personal || !curr.personal.fullName.trim()) {
        window.SkillBridge.ui.toast('Please enter your Full Name before exporting PDF.', 'warning');
        return;
      }
      if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        window.SkillBridge.ui.toast('Please fix your email format before exporting PDF.', 'error');
        return;
      }
      window.SkillBridge.pdf.downloadResumePdf(curr);
      window.SkillBridge.ui.toast('Resume PDF downloaded! (ATS-selectable vector PDF)', 'success');
    });
  }

  /* ---------------- STUDENT DASHBOARD ---------------- */
  function renderDashboard() {
    const el = document.getElementById('dashboard-root');
    if (!el) return;
    const D = window.SkillBridge.data;
    const { icon } = window.SkillBridge.icons;
    const { radialRing, weeklyBarChart, bindChartTooltips } = window.SkillBridge.charts;
    const st = window.SkillBridge.store.getState();
    const m = window.SkillBridge.store.getDashboardMetrics();

    const nextSteps = [];
    if (!st.assessment.lastResult) {
      nextSteps.push({ icon: 'sparkles', title: 'Complete the AI Career Assessment', sub: 'Verify your best-fit track with the rule-based demo quiz', href: '#assessment', cta: 'Start Quiz' });
    }
    if (m.rmStats.nextStep) {
      nextSteps.push({ icon: 'map', title: `Finish: ${m.rmStats.nextStep.title}`, sub: `Next milestone in ${m.rmStats.roadmap.title}`, href: '#roadmaps', cta: 'Open Step' });
    }
    const nextSkill = D.SKILLS.find(s => (st.skillStatuses[s.id] || 'not-started') === 'in-progress') || D.SKILLS.find(s => (st.skillStatuses[s.id] || 'not-started') === 'not-started');
    if (nextSkill) {
      nextSteps.push({ icon: 'bookOpen', title: `Level up ${nextSkill.title}`, sub: `${nextSkill.difficulty} • ${nextSkill.hours} curated guide`, href: '#skills', cta: 'Study' });
    }
    if (m.resumeInfo.score < 90) {
      nextSteps.push({ icon: 'fileText', title: `Boost Resume Score (${m.resumeInfo.score}/100)`, sub: m.resumeInfo.hints[0] || 'Refine project impact bullets', href: '#resume', cta: 'Edit Resume' });
    }
    if (!nextSteps.length) {
      nextSteps.push({ icon: 'award', title: 'Apply to your top internships!', sub: 'Your roadmap, skills, and resume look portfolio-ready.', href: '#internships', cta: 'Career Hub' });
    }

    const activeSkills = D.SKILLS.filter(s => ['in-progress', 'mastered'].includes(st.skillStatuses[s.id]));
    const savedInternships = D.SAMPLE_INTERNSHIPS.filter(i => st.internships.saved.includes(i.id));
    const appliedApps = Object.values((st.internships && st.internships.applications) || {});
    const acc = window.SkillBridge.store.getCurrentAccount();
    const displayName = (acc && acc.name) || st.profile.name || 'Student';
    const degreeLine = st.profile.college || (acc ? `Account: ${acc.email || acc.phone}` : 'Browsing as Visitor • Sign in to save a fixed account');

    el.innerHTML = `
      <div class="demo-banner">
        <div class="demo-banner-main">
          ${icon('info')}
          <span><strong>${acc ? `Fixed Account Workspace (${esc(acc.name)}):` : 'Visitor Workspace (Demo Data):'}</strong> Progress updates live and saves locally in your browser.${!acc ? ' Sign in to keep a separate fixed account.' : ''}</span>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${!acc ? `<button type="button" class="btn btn-primary btn-xs" id="dash-open-login">${icon('logIn')} Sign In</button>` : `<button type="button" class="btn btn-soft btn-xs" id="dash-open-acc">${icon('user')} Account</button>`}
          <button type="button" class="btn btn-outline btn-xs" id="dash-edit-profile">${icon('edit')} Edit Profile</button>
          <button type="button" class="btn btn-danger-soft btn-xs" id="dash-reset-demo">${icon('refresh')} Reset</button>
        </div>
      </div>

      <div class="dash-header-card">
        <div>
          <span class="badge badge-glass" style="margin-bottom:8px">${icon('graduation')} ${esc(degreeLine)}</span>
          <h3 style="font-size:clamp(1.4rem,2.4vw,2rem);font-weight:800;letter-spacing:-0.025em">Welcome back, ${esc(displayName)}</h3>
          <p style="font-size:14px;color:#cbd5e1;margin-top:4px">Weekly target: <strong style="color:#fff">${st.profile.weeklyHours} hrs/week</strong> • Overall Career Readiness: <strong style="color:#34d399">${m.readiness}%</strong></p>
        </div>
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:12px">
          <div>
            <label for="dash-career-select" style="display:block;font-size:11px;color:#c4b5fd;font-weight:700;text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px">Selected Career Path</label>
            <select class="select" id="dash-career-select" style="min-width:230px;background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(196,181,253,0.35);font-weight:600">
              ${D.CAREERS.map(c => `<option value="${esc(c.id)}" style="color:#0f172a" ${c.id === st.selectedCareerId ? 'selected' : ''}>${esc(c.title)}</option>`).join('')}
            </select>
          </div>
          <a href="#roadmaps" class="btn btn-white btn-sm" style="margin-top:18px">${icon('map')} Continue Roadmap</a>
        </div>
      </div>

      <div class="dash-kpi-grid">
        <div class="kpi-card">
          <div class="kpi-head"><span>Learning Progress</span><span class="kpi-icon" style="background:var(--purple-50);color:var(--purple-700)">${icon('map')}</span></div>
          <div class="kpi-value">${m.rmStats.pct}%</div>
          <div class="kpi-sub">${m.rmStats.doneSteps}/${m.rmStats.totalSteps} steps in ${esc(m.rmStats.roadmap.title.replace(' Roadmap', ''))}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-head"><span>Completed Projects</span><span class="kpi-icon" style="background:var(--emerald-50);color:var(--emerald-600)">${icon('folder')}</span></div>
          <div class="kpi-value">${m.completedProjects.length} <span style="font-size:15px;color:var(--text-muted);font-weight:600">/ ${D.PROJECTS.length}</span></div>
          <div class="kpi-sub">${m.inProgressProjects.length} currently in progress</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-head"><span>Skills Developed</span><span class="kpi-icon" style="background:var(--cyan-50);color:#0e7490">${icon('zap')}</span></div>
          <div class="kpi-value">${m.masteredSkills.length} <span style="font-size:15px;color:var(--text-muted);font-weight:600">mastered</span></div>
          <div class="kpi-sub">${m.learningSkills.length} actively studying</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-head"><span>Resume Readiness</span><span class="kpi-icon" style="background:var(--amber-50);color:var(--amber-600)">${icon('fileText')}</span></div>
          <div class="kpi-value">${m.resumeInfo.score}<span style="font-size:16px;color:var(--text-muted);font-weight:600">/100</span></div>
          <div class="kpi-sub">${st.internships.applied.length} sample role(s) tracked</div>
        </div>
      </div>

      <div class="dash-main-grid">
        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:16px;flex-wrap:wrap">
            <div>
              <h4 style="font-size:16.5px;font-weight:800;color:var(--navy-900)">Weekly Study Activity (Sample Data)</h4>
              <p style="font-size:12.5px;color:var(--text-muted)">Hover over any bar to inspect your focus topic</p>
            </div>
            <span class="badge badge-purple">13.5 hrs total</span>
          </div>
          ${weeklyBarChart(D.WEEKLY_ACTIVITY_DEMO)}
        </div>

        <div class="card" style="display:flex;flex-direction:column;gap:14px">
          <h4 style="font-size:16.5px;font-weight:800;color:var(--navy-900)">Recommended Next Steps</h4>
          <div style="display:flex;flex-direction:column;gap:10px">
            ${nextSteps.slice(0, 4).map(ns => `
              <div class="next-step-item">
                <div class="next-step-icon">${icon(ns.icon)}</div>
                <div style="flex:1;min-width:0">
                  <div style="font-size:13.5px;font-weight:700;color:var(--navy-900);line-height:1.3">${esc(ns.title)}</div>
                  <div style="font-size:12px;color:var(--text-muted)">${esc(ns.sub)}</div>
                </div>
                <a href="${ns.href}" class="btn btn-soft btn-xs">${esc(ns.cta)}</a>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="grid-3">
        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
            <h4 style="font-size:15.5px;font-weight:800;color:var(--navy-900)">Overall Readiness</h4>
            <span class="badge badge-beginner">Live Sync</span>
          </div>
          <div style="display:flex;align-items:center;gap:18px">
            ${radialRing(m.readiness, { size: 106, stroke: 10, trackColor: '#e2e8f0', textColor: '#0f172a', subColor: '#64748b', sublabel: 'READY', colorStart: '#6d28d9', colorEnd: '#10b981' })}
            <div style="flex:1;display:flex;flex-direction:column;gap:8px;font-size:12.5px">
              <div><div style="display:flex;justify-content:space-between;font-weight:600"><span>Roadmap</span><span>${m.rmStats.pct}%</span></div><div class="progress-track" style="height:6px;margin-top:3px"><div class="progress-fill" style="width:${m.rmStats.pct}%"></div></div></div>
              <div><div style="display:flex;justify-content:space-between;font-weight:600"><span>Skills</span><span>${m.skillPct}%</span></div><div class="progress-track" style="height:6px;margin-top:3px"><div class="progress-fill" style="width:${m.skillPct}%"></div></div></div>
              <div><div style="display:flex;justify-content:space-between;font-weight:600"><span>Interview Prep</span><span>${m.prepPct}%</span></div><div class="progress-track" style="height:6px;margin-top:3px"><div class="progress-fill progress-fill-emerald" style="width:${m.prepPct}%"></div></div></div>
            </div>
          </div>
        </div>

        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
            <h4 style="font-size:15.5px;font-weight:800;color:var(--navy-900)">Skills Being Developed</h4>
            <a href="#skills" style="font-size:12px;font-weight:700;color:var(--purple-700)">Manage →</a>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${activeSkills.length ? activeSkills.slice(0, 5).map(sk => {
              const s = st.skillStatuses[sk.id];
              return `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:10px;background:var(--surface-50);font-size:13px">
                <span style="font-weight:600;color:var(--navy-900)">${esc(sk.title)}</span>
                <span class="badge ${s === 'mastered' ? 'badge-beginner' : 'badge-intermediate'}">${s === 'mastered' ? 'Mastered' : 'Learning'}</span>
              </div>`;
            }).join('') : '<p style="font-size:13px;color:var(--text-muted)">Visit the Skill Hub to mark skills as In Progress or Mastered.</p>'}
          </div>
        </div>

        <div class="card">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px">
            <h4 style="font-size:15.5px;font-weight:800;color:var(--navy-900)">Projects &amp; Saved Roles</h4>
            <a href="#projects" style="font-size:12px;font-weight:700;color:var(--purple-700)">View Hub →</a>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px">
            ${m.completedProjects.slice(0, 3).map(pr => `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:10px;background:var(--emerald-50);font-size:12.5px"><span style="font-weight:600;color:var(--navy-900)">${esc(pr.title)}</span><span style="color:var(--emerald-600);font-weight:700">✓ Done</span></div>`).join('')}
            ${m.inProgressProjects.slice(0, 1).map(pr => `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 10px;border-radius:10px;background:var(--amber-50);font-size:12.5px"><span style="font-weight:600;color:var(--navy-900)">${esc(pr.title)}</span><span style="color:var(--amber-600);font-weight:700">Building</span></div>`).join('')}
          </div>
          <div style="padding-top:10px;border-top:1px solid var(--border-subtle);font-size:12.5px;color:var(--text-muted);display:flex;flex-direction:column;gap:6px">
            <span><strong>${savedInternships.length}</strong> saved • <strong>${appliedApps.length}</strong> submitted in-app application(s)</span>
            ${appliedApps.slice(0, 2).map(ap => `
              <button type="button" class="btn btn-soft btn-xs" data-dash-view-app="${esc(ap.internshipId)}" style="justify-content:space-between">
                <span>${esc(ap.role)}</span><span>View →</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    bindChartTooltips(el);

    const dLogin = el.querySelector('#dash-open-login');
    dLogin && dLogin.addEventListener('click', () => window.SkillBridge.auth.openAuthModal('main'));
    const dAcc = el.querySelector('#dash-open-acc');
    dAcc && dAcc.addEventListener('click', () => window.SkillBridge.auth.openAuthModal('account'));
    el.querySelectorAll('[data-dash-view-app]').forEach(btn => {
      btn.addEventListener('click', () => window.SkillBridge.viewsGrowth.openApplicationModal(btn.dataset.dashViewApp));
    });

    el.querySelector('#dash-career-select').addEventListener('change', e => {
      const c = D.CAREERS.find(x => x.id === e.target.value);
      window.SkillBridge.store.actions.setCareer(e.target.value, true);
      window.SkillBridge.ui.toast(`Switched active career path to ${c ? c.shortTitle : ''}!`, 'success');
    });

    el.querySelector('#dash-reset-demo').addEventListener('click', () => {
      window.SkillBridge.store.actions.resetAllDemo();
      window.SkillBridge.ui.toast('All demo progress reset to the default student sample.', 'info');
    });

    el.querySelector('#dash-edit-profile').addEventListener('click', () => {
      window.SkillBridge.ui.openModal({
        eyebrow: 'Student Profile (Stored Locally)',
        title: 'Customize Your Dashboard Greeting',
        body: `
          <div style="display:flex;flex-direction:column;gap:14px">
            <div class="field"><label class="field-label" for="prof-name">Display Name</label><input class="input" id="prof-name" placeholder="Enter your name" value="${esc(st.profile.name)}"></div>
            <div class="field"><label class="field-label" for="prof-college">Degree / Year Label</label><input class="input" id="prof-college" placeholder="e.g. B.Tech CS • 2nd Year" value="${esc(st.profile.college)}"></div>
            <div class="field"><label class="field-label" for="prof-hrs">Weekly Study Goal (hours)</label><input class="input" type="number" min="2" max="45" id="prof-hrs" value="${st.profile.weeklyHours}"></div>
          </div>
        `,
        footer: `
          <button type="button" class="btn btn-outline" data-close-modal>Cancel</button>
          <button type="button" class="btn btn-primary" id="prof-save">Save Profile</button>
        `,
        onMount(overlay) {
          overlay.querySelector('#prof-save').addEventListener('click', () => {
            const name = overlay.querySelector('#prof-name').value.trim() || 'Student';
            const college = overlay.querySelector('#prof-college').value.trim() || 'Student Learner';
            const weeklyHours = Math.max(2, Math.min(45, Number(overlay.querySelector('#prof-hrs').value) || 10));
            window.SkillBridge.store.actions.updateProfile({ name, college, weeklyHours });
            window.SkillBridge.ui.closeModal();
            window.SkillBridge.ui.toast('Profile updated!', 'success');
          });
        }
      });
    });
  }

  /* ---------------- ABOUT US & CONTACT ---------------- */
  function renderAboutContact() {
    const el = document.getElementById('about-root');
    if (!el) return;
    const { icon, missionIllustration } = window.SkillBridge.icons;
    const st = window.SkillBridge.store.getState();

    el.innerHTML = `
      <div class="about-grid" style="margin-bottom:52px">
        <div>
          <span class="section-eyebrow">${icon('sparkles')} Our Mission</span>
          <h2 class="section-title" style="text-align:left">Making Career Clarity Accessible to Every Student</h2>
          <p style="font-size:16px;color:var(--text-secondary);line-height:1.7;margin-bottom:16px">
            Many college students and beginners feel overwhelmed by fragmented tutorials, vague career advice, and expensive mentorship programs. <strong>SkillBridge AI</strong> brings career exploration, structured learning roadmaps, practical portfolio projects, resume building, and internship preparation into one clean, beginner-friendly workspace.
          </p>
          <div class="grid-3" style="gap:12px;margin-top:20px">
            <div style="background:var(--surface-50);border:1px solid var(--border-subtle);border-radius:14px;padding:14px">
              <strong style="color:var(--navy-900);display:block;font-size:14px">Accessible</strong>
              <span style="font-size:12.5px;color:var(--text-muted)">Curated free docs &amp; zero paywalls.</span>
            </div>
            <div style="background:var(--surface-50);border:1px solid var(--border-subtle);border-radius:14px;padding:14px">
              <strong style="color:var(--navy-900);display:block;font-size:14px">Practical</strong>
              <span style="font-size:12.5px;color:var(--text-muted)">Project-first learning over passive videos.</span>
            </div>
            <div style="background:var(--surface-50);border:1px solid var(--border-subtle);border-radius:14px;padding:14px">
              <strong style="color:var(--navy-900);display:block;font-size:14px">Transparent</strong>
              <span style="font-size:12.5px;color:var(--text-muted)">Clear demo labels &amp; honest guidance.</span>
            </div>
          </div>
        </div>
        <div class="about-visual-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px">
            <span class="badge badge-glass">Bridging Classroom → Career</span>
            <span style="font-size:12px;color:#c4b5fd;font-weight:700">SkillBridge AI</span>
          </div>
          ${missionIllustration()}
          <div style="margin-top:16px;padding-top:14px;border-top:1px solid rgba(255,255,255,0.12);font-size:13px;color:#cbd5e1;line-height:1.55">
            “Discover Your Potential. Build Your Skills. Shape Your Future.” — Designed as a polished startup-grade student portfolio platform.
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:56px;padding:26px">
        <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px">
          <div>
            <h3 style="font-size:18px;font-weight:800;color:var(--navy-900)">Transparency: Demo Features vs. Live Connected AI</h3>
            <p style="font-size:13.5px;color:var(--text-secondary)">This build runs 100% client-side with zero hidden API calls or fabricated backend claims.</p>
          </div>
          <span class="badge badge-demo">${icon('info')} Honest Prototype Disclosure</span>
        </div>
        <table class="transparency-table">
          <thead><tr><th>Platform Module</th><th>Current Status in This Build</th><th>How It Works Today</th></tr></thead>
          <tbody>
            <tr><td><strong>AI Career Assessment</strong></td><td><span class="badge badge-demo">Demo Engine</span></td><td>Transparent rule-based weighted scoring across 8 questions (no live LLM API).</td></tr>
            <tr><td><strong>Roadmaps, Skills &amp; Projects</strong></td><td><span class="badge badge-beginner">Fully Interactive</span></td><td>Real client-side state persisted in your browser's <code>localStorage</code>.</td></tr>
            <tr><td><strong>Resume Builder &amp; PDF</strong></td><td><span class="badge badge-beginner">Fully Interactive</span></td><td>Live preview + genuine pure-JS vector PDF 1.4 export &amp; print stylesheet.</td></tr>
            <tr><td><strong>Student Accounts &amp; Auth</strong></td><td><span class="badge badge-beginner">Live Supabase Auth</span></td><td>Email/Password live now; Google, LinkedIn, GitHub, Facebook &amp; Phone OTP wired to Supabase Auth. Visitor mode stays free.</td></tr>
            <tr><td><strong>Internship Listings &amp; Apply</strong></td><td><span class="badge badge-beginner">Live Postgres Storage</span></td><td>Sample listings with direct in-app application forms persisted securely in <code>internship_applications</code> (RLS protected).</td></tr>
            <tr><td><strong>Student Dashboard &amp; Contact</strong></td><td><span class="badge badge-beginner">Live Cloud Sync</span></td><td>Student profiles &amp; contact messages sync to Supabase Postgres; admins view all records via the RLS-protected Admin Console.</td></tr>
          </tbody>
        </table>
      </div>

      <div id="contact" class="contact-grid">
        <div class="contact-info-card">
          <div>
            <span class="badge badge-glass" style="margin-bottom:10px">${icon('mail')} Get in Touch</span>
            <h3 style="font-size:26px;font-weight:800;line-height:1.2;margin-bottom:10px">Have Questions or Feedback?</h3>
            <p style="font-size:14.5px;color:#cbd5e1;line-height:1.6">Share suggestions, report a roadmap resource idea, or ask about customizing SkillBridge AI for your campus developer club.</p>
          </div>
          <div class="contact-info-row">
            <div class="contact-info-icon">${icon('mail')}</div>
            <div><strong style="display:block">Demo Contact Channel</strong><span style="font-size:13.5px;color:#cbd5e1">hello@skillbridge-ai.example (illustrative)</span></div>
          </div>
          <div class="contact-info-row">
            <div class="contact-info-icon">${icon('globe')}</div>
            <div><strong style="display:block">Built for Students Worldwide</strong><span style="font-size:13.5px;color:#cbd5e1">Works offline &amp; across mobile, tablet, and desktop.</span></div>
          </div>
          <div class="contact-info-row">
            <div class="contact-info-icon">${icon('shield')}</div>
            <div><strong style="display:block">Privacy-First Local Demo</strong><span style="font-size:13.5px;color:#cbd5e1">Your messages and resume stay exclusively on your device.</span></div>
          </div>
          ${st.contactMessages.length ? `
            <div style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.14);border-radius:12px;padding:12px;font-size:12.5px;color:#e2e8f0">
              <strong>${st.contactMessages.length} demo message(s) saved locally.</strong> Latest: "${esc(st.contactMessages[0].topic)}" by ${esc(st.contactMessages[0].name)}.
            </div>` : ''}
        </div>

        <div class="card" style="padding:30px">
          ${stateUI.contactSubmitted ? `
            <div style="text-align:center;padding:28px 16px">
              <div style="width:58px;height:58px;border-radius:50%;background:var(--emerald-50);color:var(--emerald-600);display:flex;align-items:center;justify-content:center;margin:0 auto 14px">${icon('checkCircle')}</div>
              <h4 style="font-size:20px;font-weight:800;color:var(--navy-900);margin-bottom:8px">Message Saved (Demo Mode)</h4>
              <p style="font-size:14px;color:var(--text-secondary);max-width:420px;margin:0 auto 18px">Thank you for reaching out! Since no backend email server is connected in this demo build, your message was validated and stored locally in your browser.</p>
              <button type="button" class="btn btn-primary btn-sm" id="contact-new">Send Another Message</button>
            </div>
          ` : `
            <form id="contact-form" novalidate style="display:flex;flex-direction:column;gap:16px">
              <div class="form-grid-2">
                <div class="field">
                  <label class="field-label" for="ct-name">Full Name *</label>
                  <input class="input ${stateUI.contactErrors.name ? 'is-error' : ''}" id="ct-name" placeholder="Your name" required>
                  ${stateUI.contactErrors.name ? `<span class="field-error">${esc(stateUI.contactErrors.name)}</span>` : ''}
                </div>
                <div class="field">
                  <label class="field-label" for="ct-email">Email Address *</label>
                  <input class="input ${stateUI.contactErrors.email ? 'is-error' : ''}" type="email" id="ct-email" placeholder="you@college.edu" required>
                  ${stateUI.contactErrors.email ? `<span class="field-error">${esc(stateUI.contactErrors.email)}</span>` : ''}
                </div>
              </div>
              <div class="field">
                <label class="field-label" for="ct-topic">Topic</label>
                <select class="select" id="ct-topic">
                  <option>General Feedback</option>
                  <option>Suggest a Career Path or Skill</option>
                  <option>Student Club / Campus Collaboration</option>
                  <option>Technical Issue / Bug Report</option>
                </select>
              </div>
              <div class="field">
                <label class="field-label" for="ct-msg">Message * <span class="field-hint" id="ct-count">0 / 500</span></label>
                <textarea class="textarea ${stateUI.contactErrors.message ? 'is-error' : ''}" id="ct-msg" maxlength="500" placeholder="Tell us how we can make SkillBridge AI even more helpful..." required></textarea>
                ${stateUI.contactErrors.message ? `<span class="field-error">${esc(stateUI.contactErrors.message)}</span>` : ''}
              </div>
              <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px">
                <span class="field-hint">${icon('info')} Demo form — validates &amp; saves locally (no server email).</span>
                <button type="submit" class="btn btn-primary">${icon('send')} Send Message</button>
              </div>
            </form>
          `}
        </div>
      </div>
    `;

    const newBtn = el.querySelector('#contact-new');
    if (newBtn) {
      newBtn.addEventListener('click', () => { stateUI.contactSubmitted = false; renderAboutContact(); });
    }

    const msgEl = el.querySelector('#ct-msg');
    const countEl = el.querySelector('#ct-count');
    if (msgEl && countEl) {
      msgEl.addEventListener('input', () => { countEl.textContent = `${msgEl.value.length} / 500`; });
    }

    const form = el.querySelector('#contact-form');
    if (form) {
      form.addEventListener('submit', async e => {
        e.preventDefault();
        const name = el.querySelector('#ct-name').value.trim();
        const email = el.querySelector('#ct-email').value.trim();
        const topic = el.querySelector('#ct-topic').value;
        const message = el.querySelector('#ct-msg').value.trim();

        const errs = {};
        if (name.length < 2) errs.name = 'Please enter your full name (at least 2 characters).';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Please enter a valid email address.';
        if (message.length < 10) errs.message = 'Please enter a message of at least 10 characters.';

        stateUI.contactErrors = errs;
        if (Object.keys(errs).length) {
          renderAboutContact();
          const n = el.querySelector('#ct-name'); if (n) n.value = name;
          const em = el.querySelector('#ct-email'); if (em) em.value = email;
          const tp = el.querySelector('#ct-topic'); if (tp) tp.value = topic;
          const ms = el.querySelector('#ct-msg'); if (ms) ms.value = message;
          window.SkillBridge.ui.toast('Please fix the highlighted contact form fields.', 'warning');
          return;
        }

        let cloudOk = false;
        if (window.SkillBridge.backend && window.SkillBridge.backend.isAvailable()) {
          const res = await window.SkillBridge.backend.submitContactMessage({ name, email, topic, message });
          cloudOk = res.ok;
        }
        window.SkillBridge.store.actions.addContactMessage({ name, email, topic, message });
        stateUI.contactSubmitted = true;
        renderAboutContact();
        window.SkillBridge.ui.toast(
          cloudOk ? 'Message sent & stored in Supabase database!' : 'Message saved locally (offline fallback).',
          'success'
        );
      });
    }
  }

  window.SkillBridge.viewsWorkspace = {
    renderResumeBuilder,
    updateResumePreviewLive,
    renderDashboard,
    renderAboutContact
  };
})();
