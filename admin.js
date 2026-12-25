/* ============================================================
   SkillBridge AI — Secure Admin Database Console
   Protected by real Supabase Auth + Postgres RLS (app_metadata.role = 'admin')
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

  function csvEscape(val) {
    const s = String(val == null ? '' : val).replace(/"/g, '""');
    return `"${s}"`;
  }

  function downloadCsv(filename, headers, rows) {
    const csv = [headers.map(csvEscape).join(','), ...rows.map(r => r.map(csvEscape).join(','))].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  const adminState = {
    tab: 'students',
    query: '',
    data: null
  };

  function countDoneSteps(roadmapProgress, roadmapId) {
    const D = window.SkillBridge.data;
    const rm = D.ROADMAPS.find(r => r.id === roadmapId) || D.ROADMAPS[0];
    const done = (roadmapProgress && roadmapProgress[rm.id] && roadmapProgress[rm.id].doneSteps) || [];
    return `${done.length}/${rm.steps.length} (${Math.round((done.length / rm.steps.length) * 100)}%)`;
  }

  function countCompletedProjects(projectStatuses) {
    if (!projectStatuses) return 0;
    return Object.values(projectStatuses).filter(v => v === 'completed').length;
  }

  async function openAdminPanel() {
    const backend = window.SkillBridge.backend;
    const { icon } = window.SkillBridge.icons;

    if (!backend || !backend.isAvailable()) {
      window.SkillBridge.ui.toast('Supabase backend is offline. Check your internet connection.', 'error');
      return;
    }

    if (!backend.getUser()) {
      window.SkillBridge.ui.toast('Please sign in with your Admin account first.', 'warning');
      window.SkillBridge.auth && window.SkillBridge.auth.openAuthModal('main');
      return;
    }

    if (!backend.isAdmin()) {
      window.SkillBridge.ui.openModal({
        eyebrow: 'Access Restricted • Protected by RLS',
        title: 'Admin Account Required',
        body: `
          <p style="font-size:14.5px;color:var(--text-secondary);line-height:1.65;margin-bottom:14px">
            Your signed-in account (<strong>${esc(backend.getUser().email || backend.getUser().phone || 'User')}</strong>) does not have the <code>admin</code> role in Supabase <code>app_metadata</code>.
          </p>
          <div class="auth-demo-note">
            ${icon('lock')}
            <span>For security, only accounts granted <code>role = "admin"</code> inside Supabase can read other students' profiles, internship applications, or contact messages.</span>
          </div>
        `,
        footer: `<button type="button" class="btn btn-navy btn-sm" data-close-modal>Close</button>`
      });
      return;
    }

    window.SkillBridge.ui.openModal({
      eyebrow: 'Live Supabase Database • RLS Admin',
      title: 'SkillBridge AI — Admin Console',
      body: `<div style="padding:36px;text-align:center;color:var(--text-muted)">Loading live database records from Supabase...</div>`,
      footer: `<button type="button" class="btn btn-outline btn-sm" data-close-modal>Close</button>`
    });

    const dialog = document.querySelector('#app-modal .modal-dialog');
    if (dialog) dialog.style.maxWidth = '1060px';

    const res = await backend.adminFetchAll();
    if (!res.ok) {
      window.SkillBridge.ui.openModal({
        eyebrow: 'Admin Fetch Error',
        title: 'Could Not Load Database',
        body: `<p class="field-error">${esc(res.error)}</p>`,
        footer: `<button type="button" class="btn btn-navy btn-sm" data-close-modal>Close</button>`
      });
      return;
    }

    adminState.data = res;
    renderAdminModalContent();
  }

  function renderAdminModalContent() {
    const backend = window.SkillBridge.backend;
    const { icon } = window.SkillBridge.icons;
    const data = adminState.data;
    if (!data) return;

    const q = adminState.query.trim().toLowerCase();
    const students = data.students.filter(s =>
      !q || [s.full_name, s.email, s.phone, s.college, s.selected_career_id].join(' ').toLowerCase().includes(q)
    );
    const apps = data.applications.filter(a =>
      !q || [a.full_name, a.email, a.phone, a.role_title, a.college, a.status].join(' ').toLowerCase().includes(q)
    );
    const msgs = data.messages.filter(m =>
      !q || [m.name, m.email, m.topic, m.message].join(' ').toLowerCase().includes(q)
    );

    let tableHTML = '';
    if (adminState.tab === 'students') {
      tableHTML = students.length ? `
        <div style="overflow-x:auto">
          <table class="transparency-table" style="min-width:780px">
            <thead>
              <tr>
                <th>Student</th>
                <th>Contact</th>
                <th>College</th>
                <th>Track</th>
                <th>Roadmap</th>
                <th>Projects</th>
                <th>Updated</th>
              </tr>
            </thead>
            <tbody>
              ${students.map(s => `
                <tr>
                  <td>
                    <strong style="color:var(--navy-900)">${esc(s.full_name || '(Not set)')}</strong><br>
                    <span class="badge badge-slate" style="margin-top:3px;font-size:10px">${esc(s.provider)}</span>
                  </td>
                  <td style="font-size:12.5px">
                    ${s.email ? `<div>${esc(s.email)}</div>` : ''}
                    ${s.phone ? `<div style="color:var(--text-muted)">${esc(s.phone)}</div>` : ''}
                  </td>
                  <td style="font-size:12.5px">${esc(s.college || '—')}</td>
                  <td><span class="badge badge-purple">${esc(s.selected_career_id)}</span></td>
                  <td style="font-size:12.5px;font-weight:600">${esc(countDoneSteps(s.roadmap_progress, s.active_roadmap_id))}</td>
                  <td style="font-size:12.5px;font-weight:700">${countCompletedProjects(s.project_statuses)} done</td>
                  <td style="font-size:11.5px;color:var(--text-muted)">${esc(new Date(s.updated_at).toLocaleDateString())}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : `<div class="card" style="text-align:center;color:var(--text-muted);padding:32px">No student records match your search yet.</div>`;
    } else if (adminState.tab === 'applications') {
      const statuses = ['Submitted', 'Under Review', 'Shortlisted', 'Rejected', 'Withdrawn'];
      tableHTML = apps.length ? `
        <div style="overflow-x:auto">
          <table class="transparency-table" style="min-width:840px">
            <thead>
              <tr>
                <th>Applicant</th>
                <th>Role</th>
                <th>College &amp; Year</th>
                <th>Resume &amp; Cover Note</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${apps.map(a => `
                <tr>
                  <td>
                    <strong style="color:var(--navy-900)">${esc(a.full_name)}</strong>
                    <div style="font-size:12px;color:var(--text-secondary)">${esc(a.email)}</div>
                    <div style="font-size:11.5px;color:var(--text-muted)">${esc(a.phone)}</div>
                  </td>
                  <td>
                    <strong style="font-size:13px">${esc(a.role_title)}</strong>
                    <div style="font-size:11.5px;color:var(--text-muted)">${esc(a.organization)}</div>
                  </td>
                  <td style="font-size:12.5px">${esc(a.college)}<br><span style="color:var(--text-muted)">Class of ${esc(a.grad_year)}</span></td>
                  <td style="font-size:12px;max-width:260px">
                    <div style="font-weight:600;color:var(--purple-700);margin-bottom:4px">${esc(a.resume_label)}</div>
                    <div style="color:var(--text-secondary);line-height:1.45">${esc(a.cover_note)}</div>
                    ${a.github_url ? `<div style="margin-top:3px;color:var(--text-muted)">GitHub: ${esc(a.github_url)}</div>` : ''}
                  </td>
                  <td>
                    <select class="select" data-adm-status="${esc(a.id)}" style="width:auto;padding:5px 8px;font-size:12px;font-weight:600">
                      ${statuses.map(st => `<option value="${st}" ${a.status === st ? 'selected' : ''}>${st}</option>`).join('')}
                    </select>
                    <div style="font-size:11px;color:var(--text-muted);margin-top:4px">${esc(new Date(a.created_at).toLocaleDateString())}</div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : `<div class="card" style="text-align:center;color:var(--text-muted);padding:32px">No internship applications submitted yet.</div>`;
    } else {
      tableHTML = msgs.length ? `
        <div style="overflow-x:auto">
          <table class="transparency-table" style="min-width:740px">
            <thead>
              <tr>
                <th>From</th>
                <th>Topic</th>
                <th>Message</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              ${msgs.map(m => `
                <tr>
                  <td>
                    <strong style="color:var(--navy-900)">${esc(m.name)}</strong>
                    <div style="font-size:12px;color:var(--text-muted)">${esc(m.email)}</div>
                  </td>
                  <td><span class="badge badge-slate">${esc(m.topic)}</span></td>
                  <td style="font-size:13px;color:var(--text-secondary);max-width:320px">${esc(m.message)}</td>
                  <td style="font-size:11.5px;color:var(--text-muted)">${esc(new Date(m.created_at).toLocaleDateString())}</td>
                  <td><button type="button" class="btn btn-danger-soft btn-xs" data-adm-del-msg="${esc(m.id)}" aria-label="Delete message">${icon('trash')}</button></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : `<div class="card" style="text-align:center;color:var(--text-muted);padding:32px">No contact messages yet.</div>`;
    }

    const body = `
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin-bottom:18px">
        <div style="background:var(--purple-50);border:1px solid var(--purple-200);border-radius:12px;padding:14px">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--purple-700)">Registered Students</div>
          <div style="font-size:26px;font-weight:800;color:var(--navy-900)">${data.students.length}</div>
        </div>
        <div style="background:var(--emerald-50);border:1px solid #a7f3d0;border-radius:12px;padding:14px">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--emerald-600)">Internship Applications</div>
          <div style="font-size:26px;font-weight:800;color:var(--navy-900)">${data.applications.length}</div>
        </div>
        <div style="background:var(--surface-100);border:1px solid var(--border-subtle);border-radius:12px;padding:14px">
          <div style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--text-muted)">Contact Messages</div>
          <div style="font-size:26px;font-weight:800;color:var(--navy-900)">${data.messages.length}</div>
        </div>
      </div>

      <div class="tabs-bar" style="margin-bottom:14px">
        <button type="button" class="tab-btn ${adminState.tab === 'students' ? 'is-active' : ''}" data-adm-tab="students">${icon('users')} Students (${data.students.length})</button>
        <button type="button" class="tab-btn ${adminState.tab === 'applications' ? 'is-active' : ''}" data-adm-tab="applications">${icon('briefcase')} Applications (${data.applications.length})</button>
        <button type="button" class="tab-btn ${adminState.tab === 'messages' ? 'is-active' : ''}" data-adm-tab="messages">${icon('mail')} Messages (${data.messages.length})</button>
      </div>

      <div class="toolbar" style="margin-bottom:14px">
        <div class="search-box" style="flex:1;max-width:360px">
          ${icon('search')}
          <input class="input" id="adm-search" placeholder="Search name, email, role, college..." value="${esc(adminState.query)}">
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" class="btn btn-outline btn-xs" id="adm-refresh">${icon('refresh')} Refresh</button>
          <button type="button" class="btn btn-primary btn-xs" id="adm-export-csv">${icon('download')} Export CSV</button>
        </div>
      </div>

      ${tableHTML}
    `;

    window.SkillBridge.ui.openModal({
      eyebrow: 'Live Supabase Database • RLS Admin',
      title: 'SkillBridge AI — Admin Console',
      body,
      footer: `<button type="button" class="btn btn-navy btn-sm" data-close-modal>Close</button>`,
      onMount(overlay) {
        const dialog = overlay.querySelector('.modal-dialog');
        if (dialog) dialog.style.maxWidth = '1060px';

        overlay.querySelectorAll('[data-adm-tab]').forEach(b => {
          b.addEventListener('click', () => { adminState.tab = b.dataset.admTab; renderAdminModalContent(); });
        });

        const sInput = overlay.querySelector('#adm-search');
        sInput && sInput.addEventListener('input', e => {
          adminState.query = e.target.value;
          const pos = e.target.selectionStart;
          renderAdminModalContent();
          const next = document.getElementById('adm-search');
          if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (_) {} }
        });

        overlay.querySelector('#adm-refresh').addEventListener('click', async () => {
          const r = await backend.adminFetchAll();
          if (r.ok) { adminState.data = r; renderAdminModalContent(); window.SkillBridge.ui.toast('Database refreshed!', 'success'); }
        });

        overlay.querySelector('#adm-export-csv').addEventListener('click', () => {
          if (adminState.tab === 'students') {
            downloadCsv('skillbridge-students.csv',
              ['Name', 'Email', 'Phone', 'College', 'Provider', 'Career Path', 'Roadmap', 'Projects Done', 'Updated At'],
              students.map(s => [s.full_name, s.email, s.phone, s.college, s.provider, s.selected_career_id, countDoneSteps(s.roadmap_progress, s.active_roadmap_id), countCompletedProjects(s.project_statuses), s.updated_at])
            );
          } else if (adminState.tab === 'applications') {
            downloadCsv('skillbridge-applications.csv',
              ['Role', 'Organization', 'Applicant Name', 'Email', 'Phone', 'College', 'Grad Year', 'Resume', 'GitHub', 'LinkedIn', 'Status', 'Cover Note', 'Submitted At'],
              apps.map(a => [a.role_title, a.organization, a.full_name, a.email, a.phone, a.college, a.grad_year, a.resume_label, a.github_url, a.linkedin_url, a.status, a.cover_note, a.created_at])
            );
          } else {
            downloadCsv('skillbridge-messages.csv',
              ['Name', 'Email', 'Topic', 'Message', 'Created At'],
              msgs.map(m => [m.name, m.email, m.topic, m.message, m.created_at])
            );
          }
          window.SkillBridge.ui.toast('Exported CSV file!', 'success');
        });

        overlay.querySelectorAll('[data-adm-status]').forEach(sel => {
          sel.addEventListener('change', async () => {
            const appId = sel.dataset.admStatus;
            const newSt = sel.value;
            const r = await backend.adminUpdateApplicationStatus(appId, newSt);
            if (r.ok) {
              const target = adminState.data.applications.find(x => x.id === appId);
              if (target) target.status = newSt;
              window.SkillBridge.ui.toast(`Updated application status to "${newSt}".`, 'success');
            } else {
              window.SkillBridge.ui.toast(r.error || 'Could not update status.', 'error');
            }
          });
        });

        overlay.querySelectorAll('[data-adm-del-msg]').forEach(btn => {
          btn.addEventListener('click', async () => {
            const msgId = btn.dataset.admDelMsg;
            const r = await backend.adminDeleteMessage(msgId);
            if (r.ok) {
              adminState.data.messages = adminState.data.messages.filter(m => m.id !== msgId);
              renderAdminModalContent();
              window.SkillBridge.ui.toast('Deleted contact message.', 'info');
            } else {
              window.SkillBridge.ui.toast(r.error || 'Delete failed.', 'error');
            }
          });
        });
      }
    });
  }

  window.SkillBridge.admin = { openAdminPanel };
})();
