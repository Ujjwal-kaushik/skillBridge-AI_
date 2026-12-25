/* ============================================================
   SkillBridge AI — Live Supabase Backend Client
   Connects static GitHub Pages frontend to real Postgres + Auth
   Uses ONLY the public publishable key (safe for browser clients)
   ============================================================ */
(function () {
  window.SkillBridge = window.SkillBridge || {};

  const SUPABASE_URL = 'https://rnhwfmeyfjjalaxlvffi.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_uE2pX9twMrOsKFLLcMkUjQ_AKblW4We';

  let client = null;
  let currentUser = null;
  let syncTimer = null;

  function initClient() {
    if (client) return client;
    if (window.supabase && typeof window.supabase.createClient === 'function') {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });
    }
    return client;
  }

  function isAvailable() {
    return Boolean(initClient());
  }

  function getClient() {
    return initClient();
  }

  function getUser() {
    return currentUser;
  }

  // Strictly checks server-controlled app_metadata (NEVER user_metadata!)
  function isAdmin(user) {
    const u = user || currentUser;
    if (!u || !u.app_metadata) return false;
    return u.app_metadata.role === 'admin';
  }

  function redirectUrl() {
    return window.location.origin + window.location.pathname;
  }

  /* ---------------- AUTH METHODS ---------------- */
  async function signUpEmail({ name, email, password }) {
    const sb = initClient();
    if (!sb) return { ok: false, error: 'Database SDK offline. Please check internet connection.' };
    const { data, error } = await sb.auth.signUp({
      email: email.trim().toLowerCase(),
      password,
      options: {
        emailRedirectTo: redirectUrl(),
        data: { full_name: (name || '').trim() }
      }
    });
    if (error) return { ok: false, error: error.message };
    if (data.session && data.user) {
      currentUser = data.user;
      await upsertStudentRow(window.SkillBridge.store.getState(), {
        full_name: (name || '').trim(),
        email: data.user.email || '',
        provider: 'email'
      });
      return { ok: true, user: data.user, needsConfirmation: false };
    }
    return { ok: true, user: data.user, needsConfirmation: true };
  }

  async function signInEmail({ email, password }) {
    const sb = initClient();
    if (!sb) return { ok: false, error: 'Database SDK offline. Please check internet connection.' };
    const { data, error } = await sb.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password
    });
    if (error) return { ok: false, error: error.message };
    currentUser = data.user;
    return { ok: true, user: data.user };
  }

  async function signInOAuth(provider) {
    const sb = initClient();
    if (!sb) return { ok: false, error: 'Database SDK offline. Please check internet connection.' };
    const sbProvider = provider === 'linkedin' ? 'linkedin_oidc' : provider;
    const { error } = await sb.auth.signInWithOAuth({
      provider: sbProvider,
      options: { redirectTo: redirectUrl() }
    });
    if (error) {
      const niceName = provider.charAt(0).toUpperCase() + provider.slice(1);
      return {
        ok: false,
        error: `${niceName} sign-in is not enabled yet in Supabase Auth. Enable it in Supabase Dashboard → Authentication → Providers (${error.message}).`
      };
    }
    return { ok: true };
  }

  async function sendPhoneOtp(phone) {
    const sb = initClient();
    if (!sb) return { ok: false, error: 'Database SDK offline. Please check internet connection.' };
    const { error } = await sb.auth.signInWithOtp({ phone: phone.trim() });
    if (error) {
      return {
        ok: false,
        error: `Phone SMS OTP requires an SMS provider (e.g., Twilio) configured in Supabase Dashboard → Authentication → Providers → Phone (${error.message}).`
      };
    }
    return { ok: true };
  }

  async function verifyPhoneOtp(phone, token, fullName) {
    const sb = initClient();
    if (!sb) return { ok: false, error: 'Database SDK offline.' };
    const { data, error } = await sb.auth.verifyOtp({
      phone: phone.trim(),
      token: token.trim(),
      type: 'sms'
    });
    if (error) return { ok: false, error: error.message };
    currentUser = data.user;
    if (fullName && data.user) {
      await upsertStudentRow(window.SkillBridge.store.getState(), {
        full_name: fullName.trim(),
        phone: phone.trim(),
        provider: 'phone'
      });
    }
    return { ok: true, user: data.user };
  }

  async function signOut() {
    const sb = initClient();
    if (sb) {
      try { await sb.auth.signOut(); } catch (_) {}
    }
    currentUser = null;
  }

  /* ---------------- STUDENT DATA SYNC ---------------- */
  async function fetchStudentData(userId) {
    const sb = initClient();
    if (!sb || !userId) return null;
    const { data, error } = await sb
      .from('students')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();
    if (error) return null;
    return data;
  }

  async function fetchMyApplications(userId) {
    const sb = initClient();
    if (!sb || !userId) return [];
    const { data, error } = await sb
      .from('internship_applications')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
    if (error) return [];
    return data || [];
  }

  async function upsertStudentRow(st, overrides) {
    const sb = initClient();
    if (!sb || !currentUser || !st) return { ok: false };
    const ov = overrides || {};
    const provider = ov.provider || (currentUser.app_metadata && currentUser.app_metadata.provider) || 'email';
    const payload = {
      user_id: currentUser.id,
      full_name: ov.full_name !== undefined ? ov.full_name : (st.profile.name || (st.resume && st.resume.personal && st.resume.personal.fullName) || (currentUser.user_metadata && currentUser.user_metadata.full_name) || ''),
      email: ov.email !== undefined ? ov.email : (currentUser.email || (st.resume && st.resume.personal && st.resume.personal.email) || ''),
      phone: ov.phone !== undefined ? ov.phone : (currentUser.phone || (st.resume && st.resume.personal && st.resume.personal.phone) || ''),
      college: st.profile.college || '',
      provider,
      selected_career_id: st.selectedCareerId || 'software-eng',
      active_roadmap_id: st.activeRoadmapId || 'python-dev',
      weekly_hours: Math.max(1, Math.min(80, Number(st.profile.weeklyHours) || 10)),
      roadmap_progress: st.roadmapProgress || {},
      skill_statuses: st.skillStatuses || {},
      project_statuses: st.projectStatuses || {},
      assessment: st.assessment || {},
      resume: st.resume || {},
      saved_internships: (st.internships && st.internships.saved) || [],
      practiced_qa: st.practicedQA || [],
      search_checklist: st.searchChecklist || []
    };

    const { error } = await sb.from('students').upsert(payload, { onConflict: 'user_id' });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  function scheduleSync(st) {
    if (!currentUser) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(() => {
      upsertStudentRow(st);
    }, 650);
  }

  /* ---------------- INTERNSHIP APPLICATIONS ---------------- */
  async function submitApplication(internshipId, payload) {
    const sb = initClient();
    if (!sb || !currentUser) return { ok: false, localOnly: true };
    const row = {
      user_id: currentUser.id,
      internship_id: internshipId,
      role_title: payload.role || '',
      organization: payload.org || '',
      full_name: payload.fullName || '',
      email: payload.email || '',
      phone: payload.phone || '',
      grad_year: payload.gradYear || '',
      college: payload.college || '',
      github_url: payload.github || '',
      linkedin_url: payload.linkedin || '',
      cover_note: payload.coverNote || '',
      resume_label: payload.resumeLabel || 'Not attached',
      status: 'Submitted'
    };
    const { data, error } = await sb
      .from('internship_applications')
      .upsert(row, { onConflict: 'user_id,internship_id' })
      .select()
      .single();
    if (error) return { ok: false, error: error.message };
    return { ok: true, data };
  }

  async function withdrawApplication(internshipId) {
    const sb = initClient();
    if (!sb || !currentUser) return { ok: false, localOnly: true };
    const { error } = await sb
      .from('internship_applications')
      .delete()
      .eq('user_id', currentUser.id)
      .eq('internship_id', internshipId);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  /* ---------------- CONTACT MESSAGES (works for visitors too!) ---------------- */
  async function submitContactMessage({ name, email, topic, message }) {
    const sb = initClient();
    if (!sb) return { ok: false, localOnly: true };
    const { error } = await sb.from('contact_messages').insert({
      user_id: currentUser ? currentUser.id : null,
      name,
      email,
      topic,
      message
    });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  /* ---------------- ADMIN-ONLY QUERIES (Enforced by Postgres RLS!) ---------------- */
  async function adminFetchAll() {
    const sb = initClient();
    if (!sb || !isAdmin()) return { ok: false, error: 'Admin privileges required.' };
    const [studentsRes, appsRes, msgsRes] = await Promise.all([
      sb.from('students').select('*').order('updated_at', { ascending: false }),
      sb.from('internship_applications').select('*').order('created_at', { ascending: false }),
      sb.from('contact_messages').select('*').order('created_at', { ascending: false })
    ]);
    if (studentsRes.error) return { ok: false, error: studentsRes.error.message };
    if (appsRes.error) return { ok: false, error: appsRes.error.message };
    if (msgsRes.error) return { ok: false, error: msgsRes.error.message };
    return {
      ok: true,
      students: studentsRes.data || [],
      applications: appsRes.data || [],
      messages: msgsRes.data || []
    };
  }

  async function adminUpdateApplicationStatus(appId, status) {
    const sb = initClient();
    if (!sb || !isAdmin()) return { ok: false, error: 'Admin privileges required.' };
    const { error } = await sb
      .from('internship_applications')
      .update({ status })
      .eq('id', appId);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  async function adminDeleteMessage(msgId) {
    const sb = initClient();
    if (!sb || !isAdmin()) return { ok: false, error: 'Admin privileges required.' };
    const { error } = await sb
      .from('contact_messages')
      .delete()
      .eq('id', msgId);
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  }

  /* ---------------- BOOTSTRAP SESSION LISTENER ---------------- */
  async function bootstrapAuth(onUserChange) {
    const sb = initClient();
    if (!sb) return null;
    try {
      const { data } = await sb.auth.getSession();
      currentUser = data && data.session ? data.session.user : null;
      if (currentUser && typeof onUserChange === 'function') {
        await onUserChange(currentUser, 'initial');
      }
      sb.auth.onAuthStateChange(async (event, session) => {
        const nextUser = session ? session.user : null;
        const prevId = currentUser ? currentUser.id : null;
        const nextId = nextUser ? nextUser.id : null;
        currentUser = nextUser;
        if (event === 'SIGNED_IN' || event === 'SIGNED_OUT' || prevId !== nextId) {
          if (typeof onUserChange === 'function') {
            await onUserChange(currentUser, event);
          }
        }
      });
    } catch (_) {}
    return currentUser;
  }

  window.SkillBridge.backend = {
    URL: SUPABASE_URL,
    isAvailable,
    getClient,
    getUser,
    isAdmin,
    signUpEmail,
    signInEmail,
    signInOAuth,
    sendPhoneOtp,
    verifyPhoneOtp,
    signOut,
    fetchStudentData,
    fetchMyApplications,
    upsertStudentRow,
    scheduleSync,
    submitApplication,
    withdrawApplication,
    submitContactMessage,
    adminFetchAll,
    adminUpdateApplicationStatus,
    adminDeleteMessage,
    bootstrapAuth
  };
})();
