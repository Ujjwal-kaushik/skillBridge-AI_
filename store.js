/* ============================================================
   SkillBridge AI — Multi-Account Reactive LocalStorage Store
   Supports fixed per-account workspaces + Visitor mode
   ============================================================ */
(function () {
  window.SkillBridge = window.SkillBridge || {};

  const ACCOUNTS_KEY = 'skillbridge_ai_accounts_v2';
  const SESSION_KEY = 'skillbridge_ai_session_v2';
  const DATA_PREFIX = 'skillbridge_ai_data_v2_';
  const listeners = new Set();

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function safeReadJSON(storage, key, fallback) {
    try {
      const raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeWriteJSON(storage, key, val) {
    try {
      storage.setItem(key, JSON.stringify(val));
    } catch (e) {
      // ignore quota/private-mode errors
    }
  }

  function createDefaultState(account) {
    const D = window.SkillBridge.data;
    const isRealAcc = account && account.id && account.id !== 'visitor';
    const resume = clone(D.DEFAULT_RESUME);
    if (isRealAcc) {
      resume.personal.fullName = account.name || '';
      resume.personal.email = account.email || '';
      resume.personal.phone = account.phone || '';
    }
    return {
      profile: {
        name: isRealAcc ? (account.name || '') : '',
        college: '',
        weeklyHours: 10
      },
      selectedCareerId: 'software-eng',
      activeRoadmapId: 'python-dev',
      assessment: {
        answers: {},
        lastResult: null,
        completedAt: null
      },
      skillStatuses: {
        python: 'in-progress',
        sql: 'not-started',
        dsa: 'not-started',
        web: 'not-started',
        ai: 'not-started',
        ml: 'not-started',
        analytics: 'not-started'
      },
      roadmapProgress: {
        'python-dev': {
          doneSteps: [],
          doneSubtasks: {}
        }
      },
      projectStatuses: {},
      internships: {
        saved: [],
        applied: [],
        applications: {}
      },
      practicedQA: [],
      searchChecklist: [],
      resume,
      contactMessages: []
    };
  }

  // Accounts registry (stored locally in browser)
  let accounts = safeReadJSON(localStorage, ACCOUNTS_KEY, []);
  if (!Array.isArray(accounts)) accounts = [];

  // Active session: { mode: 'account' | 'visitor' | 'guest', accountId: string | null }
  let session = safeReadJSON(localStorage, SESSION_KEY, { mode: 'guest', accountId: null });

  function getCurrentAccount() {
    if (session.mode === 'account' && session.accountId) {
      return accounts.find(a => a.id === session.accountId) || null;
    }
    return null;
  }

  function storageKeyForSession() {
    const acc = getCurrentAccount();
    return DATA_PREFIX + (acc ? acc.id : 'visitor');
  }

  function loadStateForCurrentSession() {
    const acc = getCurrentAccount();
    const base = createDefaultState(acc);
    const parsed = safeReadJSON(localStorage, storageKeyForSession(), null);
    if (!parsed) return base;
    return {
      ...base,
      ...parsed,
      profile: { ...base.profile, ...(parsed.profile || {}) },
      assessment: { ...base.assessment, ...(parsed.assessment || {}) },
      skillStatuses: { ...base.skillStatuses, ...(parsed.skillStatuses || {}) },
      roadmapProgress: parsed.roadmapProgress || base.roadmapProgress,
      projectStatuses: parsed.projectStatuses || base.projectStatuses,
      internships: {
        saved: [],
        applied: [],
        applications: {},
        ...(parsed.internships || {})
      },
      resume: parsed.resume
        ? {
            ...base.resume,
            ...parsed.resume,
            personal: { ...base.resume.personal, ...(parsed.resume.personal || {}) }
          }
        : base.resume
    };
  }

  let state = loadStateForCurrentSession();

  function save() {
    safeWriteJSON(localStorage, storageKeyForSession(), state);
    safeWriteJSON(localStorage, ACCOUNTS_KEY, accounts);
    safeWriteJSON(localStorage, SESSION_KEY, session);
    if (window.SkillBridge.backend && window.SkillBridge.backend.getUser()) {
      window.SkillBridge.backend.scheduleSync(state);
    }
  }

  function notify(topic) {
    save();
    listeners.forEach(fn => {
      try { fn(state, topic || 'all'); } catch (e) { /* ignore */ }
    });
  }

  function getState() {
    return state;
  }

  function getSession() {
    return {
      mode: session.mode,
      account: getCurrentAccount(),
      accounts: clone(accounts)
    };
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  function getRoadmapStats(roadmapId) {
    const D = window.SkillBridge.data;
    const rm = D.ROADMAPS.find(r => r.id === roadmapId) || D.ROADMAPS[0];
    const progress = state.roadmapProgress[rm.id] || { doneSteps: [], doneSubtasks: {} };
    const totalSteps = rm.steps.length;
    const doneSteps = rm.steps.filter(s => progress.doneSteps.includes(s.id)).length;
    const pct = totalSteps ? Math.round((doneSteps / totalSteps) * 100) : 0;
    const nextStep = rm.steps.find(s => !progress.doneSteps.includes(s.id)) || null;
    return { roadmap: rm, totalSteps, doneSteps, pct, nextStep, progress };
  }

  function computeResumeScore() {
    const r = state.resume || {};
    const p = r.personal || {};
    let score = 0;
    const hints = [];

    if (p.fullName && p.fullName.trim()) score += 10; else hints.push('Add your full name');
    if (p.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) score += 10; else hints.push('Add a valid email address');
    if (p.targetRole && p.targetRole.trim()) score += 5; else hints.push('Add a clear target role headline');
    if (p.summary && p.summary.trim().length >= 50) score += 15; else hints.push('Write a 2-sentence summary (50+ characters)');
    if (p.github || p.linkedin) score += 5; else hints.push('Add GitHub or LinkedIn profile link');
    if ((r.education || []).length >= 1) score += 12; else hints.push('Add at least 1 education entry');
    if ((r.skills || []).length >= 5) score += 13; else hints.push('List at least 5 technical skills');
    if ((r.projects || []).length >= 2) score += 18; else hints.push('Showcase at least 2 practical projects');
    if ((r.certifications || []).length >= 1) score += 6; else hints.push('Add a certification or course milestone');
    if ((r.experience || []).length >= 1) score += 6; else hints.push('Add experience, club, or volunteer work');

    return { score: Math.min(100, score), hints };
  }

  function getDashboardMetrics() {
    const D = window.SkillBridge.data;
    const career = D.CAREERS.find(c => c.id === state.selectedCareerId) || D.CAREERS[0];
    const rmStats = getRoadmapStats(state.activeRoadmapId || career.roadmapId);
    const completedProjects = D.PROJECTS.filter(p => state.projectStatuses[p.id] === 'completed');
    const inProgressProjects = D.PROJECTS.filter(p => state.projectStatuses[p.id] === 'in-progress');
    const masteredSkills = D.SKILLS.filter(s => state.skillStatuses[s.id] === 'mastered');
    const learningSkills = D.SKILLS.filter(s => state.skillStatuses[s.id] === 'in-progress');
    const resumeInfo = computeResumeScore();

    const skillPct = Math.round(((masteredSkills.length + learningSkills.length * 0.45) / D.SKILLS.length) * 100);
    const projPct = Math.min(100, Math.round((completedProjects.length / 3) * 100));
    const prepPct = Math.round(((state.practicedQA.length / D.INTERVIEW_QA.length) * 0.6 + (state.searchChecklist.length / D.SEARCH_CHECKLIST.length) * 0.4) * 100);
    const readiness = Math.round(rmStats.pct * 0.35 + skillPct * 0.25 + projPct * 0.2 + resumeInfo.score * 0.12 + prepPct * 0.08);

    return {
      career,
      rmStats,
      completedProjects,
      inProgressProjects,
      masteredSkills,
      learningSkills,
      resumeInfo,
      readiness,
      skillPct,
      prepPct
    };
  }

  function simpleHash(str) {
    let h = 5381;
    const s = String(str || '');
    for (let i = 0; i < s.length; i++) {
      h = ((h << 5) + h) ^ s.charCodeAt(i);
    }
    return 'h' + (h >>> 0).toString(16);
  }

  const actions = {
    hydrateFromCloud(user, row, apps) {
      if (!user) return;
      const meta = user.user_metadata || {};
      const appMeta = user.app_metadata || {};
      const acc = {
        id: 'sb_' + user.id,
        supabaseUserId: user.id,
        provider: appMeta.provider || 'email',
        name: (row && row.full_name) || meta.full_name || meta.name || (user.email ? user.email.split('@')[0] : user.phone || 'Student'),
        email: (row && row.email) || user.email || '',
        phone: (row && row.phone) || user.phone || '',
        isAdmin: appMeta.role === 'admin',
        lastLoginAt: new Date().toISOString()
      };
      const idx = accounts.findIndex(a => a.id === acc.id);
      if (idx >= 0) accounts[idx] = acc; else accounts.unshift(acc);
      session = { mode: 'account', accountId: acc.id };

      const base = createDefaultState(acc);
      if (row) {
        base.profile = {
          name: row.full_name || acc.name,
          college: row.college || '',
          weeklyHours: row.weekly_hours || 10
        };
        base.selectedCareerId = row.selected_career_id || base.selectedCareerId;
        base.activeRoadmapId = row.active_roadmap_id || base.activeRoadmapId;
        base.roadmapProgress = row.roadmap_progress && Object.keys(row.roadmap_progress).length ? row.roadmap_progress : base.roadmapProgress;
        base.skillStatuses = row.skill_statuses && Object.keys(row.skill_statuses).length ? { ...base.skillStatuses, ...row.skill_statuses } : base.skillStatuses;
        base.projectStatuses = row.project_statuses || {};
        base.assessment = row.assessment && Object.keys(row.assessment).length ? row.assessment : base.assessment;
        base.resume = row.resume && row.resume.personal ? { ...base.resume, ...row.resume, personal: { ...base.resume.personal, ...row.resume.personal } } : base.resume;
        base.internships.saved = Array.isArray(row.saved_internships) ? row.saved_internships : [];
        base.practicedQA = Array.isArray(row.practiced_qa) ? row.practiced_qa : [];
        base.searchChecklist = Array.isArray(row.search_checklist) ? row.search_checklist : [];
      }
      if (Array.isArray(apps)) {
        base.internships.applications = {};
        base.internships.applied = [];
        apps.forEach(a => {
          base.internships.applications[a.internship_id] = {
            id: a.id,
            internshipId: a.internship_id,
            role: a.role_title,
            org: a.organization,
            fullName: a.full_name,
            email: a.email,
            phone: a.phone,
            gradYear: a.grad_year,
            college: a.college,
            github: a.github_url,
            linkedin: a.linkedin_url,
            coverNote: a.cover_note,
            resumeLabel: a.resume_label,
            status: a.status,
            submittedAt: new Date(a.created_at).toLocaleString()
          };
          if (!base.internships.applied.includes(a.internship_id)) base.internships.applied.push(a.internship_id);
        });
      }
      state = base;
      safeWriteJSON(localStorage, storageKeyForSession(), state);
      safeWriteJSON(localStorage, ACCOUNTS_KEY, accounts);
      safeWriteJSON(localStorage, SESSION_KEY, session);
      listeners.forEach(fn => { try { fn(state, 'all'); } catch (e) {} });
    },
    /* ---------- ACCOUNT & AUTH (Local Multi-Account Demo) ---------- */
    signInWithProvider({ provider, name, email, phone, password }) {
      const cleanEmail = (email || '').trim().toLowerCase();
      const cleanPhone = (phone || '').trim();
      const cleanName = (name || '').trim();

      // Match existing account cleanly by email, phone, or provider+identifier
      let acc = accounts.find(a =>
        (cleanEmail && a.email && a.email.toLowerCase() === cleanEmail) ||
        (cleanPhone && a.phone && a.phone === cleanPhone)
      );

      if (acc) {
        if (provider === 'email' && acc.passwordHash && password && acc.passwordHash !== simpleHash(password)) {
          return { ok: false, error: 'Incorrect password for this account.' };
        }
        acc.lastLoginAt = new Date().toISOString();
        if (cleanName && !acc.name) acc.name = cleanName;
      } else {
        const id = 'acc_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
        acc = {
          id,
          provider,
          name: cleanName || (cleanEmail ? cleanEmail.split('@')[0] : cleanPhone || 'Student'),
          email: cleanEmail,
          phone: cleanPhone,
          passwordHash: password ? simpleHash(password) : null,
          createdAt: new Date().toISOString(),
          lastLoginAt: new Date().toISOString()
        };
        accounts.unshift(acc);
      }

      session = { mode: 'account', accountId: acc.id };
      state = loadStateForCurrentSession();
      // Keep profile synced if empty
      if (acc.name && !state.profile.name) state.profile.name = acc.name;
      if (acc.name && !state.resume.personal.fullName) state.resume.personal.fullName = acc.name;
      if (acc.email && !state.resume.personal.email) state.resume.personal.email = acc.email;
      if (acc.phone && !state.resume.personal.phone) state.resume.personal.phone = acc.phone;

      notify('all');
      return { ok: true, account: clone(acc) };
    },
    switchAccount(accountId) {
      const acc = accounts.find(a => a.id === accountId);
      if (!acc) return false;
      acc.lastLoginAt = new Date().toISOString();
      session = { mode: 'account', accountId: acc.id };
      state = loadStateForCurrentSession();
      notify('all');
      return true;
    },
    continueAsVisitor() {
      session = { mode: 'visitor', accountId: null };
      state = loadStateForCurrentSession();
      notify('all');
    },
    signOut() {
      session = { mode: 'visitor', accountId: null };
      state = loadStateForCurrentSession();
      notify('all');
    },
    deleteAccount(accountId) {
      accounts = accounts.filter(a => a.id !== accountId);
      try { localStorage.removeItem(DATA_PREFIX + accountId); } catch (e) {}
      if (session.accountId === accountId) {
        session = { mode: 'visitor', accountId: null };
        state = loadStateForCurrentSession();
      }
      notify('all');
    },

    /* ---------- CAREER / SKILLS / ROADMAP / PROJECTS ---------- */
    setCareer(careerId, syncRoadmap) {
      const D = window.SkillBridge.data;
      const career = D.CAREERS.find(c => c.id === careerId);
      if (!career) return;
      state.selectedCareerId = careerId;
      if (syncRoadmap !== false) {
        state.activeRoadmapId = career.roadmapId;
      }
      notify('career');
    },
    setActiveRoadmap(roadmapId) {
      state.activeRoadmapId = roadmapId;
      notify('roadmap');
    },
    setSkillStatus(skillId, status) {
      state.skillStatuses[skillId] = status;
      notify('skills');
    },
    toggleRoadmapStep(roadmapId, stepId) {
      const D = window.SkillBridge.data;
      const rm = D.ROADMAPS.find(r => r.id === roadmapId);
      if (!rm) return;
      if (!state.roadmapProgress[roadmapId]) {
        state.roadmapProgress[roadmapId] = { doneSteps: [], doneSubtasks: {} };
      }
      const prog = state.roadmapProgress[roadmapId];
      const idx = prog.doneSteps.indexOf(stepId);
      const step = rm.steps.find(s => s.id === stepId);
      if (idx >= 0) {
        prog.doneSteps.splice(idx, 1);
      } else {
        prog.doneSteps.push(stepId);
        if (step) prog.doneSubtasks[stepId] = step.subtasks.map((_, i) => i);
      }
      notify('roadmap');
    },
    toggleSubtask(roadmapId, stepId, subIdx) {
      const D = window.SkillBridge.data;
      const rm = D.ROADMAPS.find(r => r.id === roadmapId);
      const step = rm && rm.steps.find(s => s.id === stepId);
      if (!step) return;
      if (!state.roadmapProgress[roadmapId]) {
        state.roadmapProgress[roadmapId] = { doneSteps: [], doneSubtasks: {} };
      }
      const prog = state.roadmapProgress[roadmapId];
      const list = prog.doneSubtasks[stepId] || [];
      const pos = list.indexOf(subIdx);
      if (pos >= 0) list.splice(pos, 1); else list.push(subIdx);
      prog.doneSubtasks[stepId] = list;
      const allDone = list.length === step.subtasks.length;
      const stepPos = prog.doneSteps.indexOf(stepId);
      if (allDone && stepPos === -1) prog.doneSteps.push(stepId);
      if (!allDone && stepPos >= 0) prog.doneSteps.splice(stepPos, 1);
      notify('roadmap');
    },
    markNextStepComplete(roadmapId) {
      const stats = getRoadmapStats(roadmapId);
      if (stats.nextStep) {
        actions.toggleRoadmapStep(roadmapId, stats.nextStep.id);
        return stats.nextStep;
      }
      return null;
    },
    resetRoadmap(roadmapId) {
      state.roadmapProgress[roadmapId] = { doneSteps: [], doneSubtasks: {} };
      notify('roadmap');
    },
    setProjectStatus(projectId, status) {
      if (status === 'not-started') delete state.projectStatuses[projectId];
      else state.projectStatuses[projectId] = status;
      notify('projects');
    },
    saveAssessment(answers, result, weeklyHours) {
      state.assessment = {
        answers: clone(answers),
        lastResult: clone(result),
        completedAt: new Date().toISOString()
      };
      if (weeklyHours) state.profile.weeklyHours = weeklyHours;
      notify('assessment');
    },
    clearAssessment() {
      state.assessment = { answers: {}, lastResult: null, completedAt: null };
      notify('assessment');
    },

    /* ---------- INTERNSHIPS: Save + Real In-App Applications ---------- */
    toggleInternshipSaved(id) {
      const arr = state.internships.saved;
      const i = arr.indexOf(id);
      if (i >= 0) arr.splice(i, 1); else arr.push(id);
      notify('internships');
    },
    submitApplication(internshipId, payload) {
      if (!state.internships.applications) state.internships.applications = {};
      const record = {
        id: 'app-' + Date.now(),
        internshipId,
        status: 'Submitted (Demo)',
        submittedAt: new Date().toLocaleString(),
        ...payload
      };
      state.internships.applications[internshipId] = record;
      if (!state.internships.applied.includes(internshipId)) state.internships.applied.push(internshipId);
      if (!state.internships.saved.includes(internshipId)) state.internships.saved.push(internshipId);
      notify('internships');
      return record;
    },
    withdrawApplication(internshipId) {
      if (state.internships.applications) delete state.internships.applications[internshipId];
      state.internships.applied = state.internships.applied.filter(x => x !== internshipId);
      notify('internships');
    },
    togglePracticedQA(id) {
      const arr = state.practicedQA;
      const i = arr.indexOf(id);
      if (i >= 0) arr.splice(i, 1); else arr.push(id);
      notify('internships');
    },
    toggleChecklistItem(id) {
      const arr = state.searchChecklist;
      const i = arr.indexOf(id);
      if (i >= 0) arr.splice(i, 1); else arr.push(id);
      notify('internships');
    },

    /* ---------- PROFILE / RESUME / CONTACT ---------- */
    updateProfile(patch) {
      state.profile = { ...state.profile, ...patch };
      const acc = getCurrentAccount();
      if (acc && patch.name) acc.name = patch.name;
      notify('profile');
    },
    updateResume(mutator) {
      mutator(state.resume);
      notify('resume');
    },
    clearResume() {
      state.resume = {
        template: state.resume.template || 'modern',
        personal: { fullName: '', targetRole: '', email: '', phone: '', location: '', github: '', linkedin: '', summary: '' },
        education: [],
        skills: [],
        projects: [],
        certifications: [],
        experience: []
      };
      notify('resume');
    },
    loadSampleResumeStructureOnly() {
      // Keeps personal contact fields blank so user fills their own details!
      const cur = state.resume.personal || {};
      state.resume = {
        template: state.resume.template || 'modern',
        personal: {
          fullName: cur.fullName || '',
          targetRole: cur.targetRole || 'Aspiring Software Engineering Intern',
          email: cur.email || '',
          phone: cur.phone || '',
          location: cur.location || '',
          github: cur.github || '',
          linkedin: cur.linkedin || '',
          summary: 'Motivated Computer Science student focused on Python, databases, and responsive web development. Seeking an internship to build reliable, user-centered software.'
        },
        education: [
          { id: 'edu-1', school: '', degree: 'B.Tech / B.Sc. in Computer Science', year: '', score: '' }
        ],
        skills: ['Python', 'SQL', 'HTML5', 'CSS3', 'JavaScript', 'Git & GitHub', 'Data Structures'],
        projects: [
          { id: 'rproj-1', title: 'Student Management System', tech: 'Python, SQLite, SQL', link: '', description: 'Built a CRUD student record manager with parameterized SQL queries, input validation, and CSV export.' }
        ],
        certifications: [],
        experience: []
      };
      notify('resume');
    },
    addContactMessage(msg) {
      state.contactMessages.unshift({
        ...msg,
        id: 'msg-' + Date.now(),
        createdAt: new Date().toLocaleString()
      });
      notify('contact');
    },
    resetAllDemo() {
      state = createDefaultState(getCurrentAccount());
      notify('all');
    }
  };

  window.SkillBridge.store = {
    getState,
    getSession,
    getCurrentAccount,
    subscribe,
    getRoadmapStats,
    computeResumeScore,
    getDashboardMetrics,
    actions
  };
})();
