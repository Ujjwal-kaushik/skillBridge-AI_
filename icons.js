/* ============================================================
   SkillBridge AI — Crisp Inline SVG Icons, Logo & Illustrations
   ============================================================ */
(function () {
  window.SkillBridge = window.SkillBridge || {};

  const ICONS = {
    sparkles: '<path d="M12 3l1.9 5.8a2 2 0 001.3 1.3L21 12l-5.8 1.9a2 2 0 00-1.3 1.3L12 21l-1.9-5.8a2 2 0 00-1.3-1.3L3 12l5.8-1.9a2 2 0 001.3-1.3L12 3z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/>',
    compass: '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
    rocket: '<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
    brain: '<path d="M12 5a3 3 0 10-5.997.125 4 4 0 00-2.526 5.77 4 4 0 00.556 6.588A4 4 0 1012 18Z"/><path d="M12 5a3 3 0 115.997.125 4 4 0 012.526 5.77 4 4 0 01-.556 6.588A4 4 0 1112 18Z"/><path d="M12 5v13"/>',
    code: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/>',
    barChart: '<line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
    cloud: '<path d="M17.5 19H9a7 7 0 116.71-9h1.79a4.5 4.5 0 110 9Z"/>',
    terminal: '<polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/>',
    cpu: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    bookOpen: '<path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z"/><path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z"/>',
    map: '<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>',
    folder: '<path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z"/>',
    briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>',
    fileText: '<path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/>',
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 01-2.06 0L2 7"/>',
    users: '<path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/>',
    check: '<polyline points="20 6 9 17 4 12"/>',
    checkCircle: '<path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>',
    arrowRight: '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
    arrowLeft: '<line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/>',
    arrowUp: '<line x1="12" y1="19" x2="12" y2="5"/><polyline points="5 12 12 5 19 12"/>',
    chevronDown: '<polyline points="6 9 12 15 18 9"/>',
    chevronRight: '<polyline points="9 18 15 12 9 6"/>',
    x: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
    menu: '<line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/>',
    search: '<circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
    award: '<circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>',
    external: '<path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
    download: '<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
    printer: '<polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    plus: '<line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>',
    trash: '<polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 011-1h4a1 1 0 011 1v2"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/>',
    info: '<circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/>',
    alertTriangle: '<path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
    refresh: '<path d="M23 4v6h-6"/><path d="M1 20v-6h6"/><path d="M3.51 9a9 9 0 0114.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0020.49 15"/>',
    bookmark: '<path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/>',
    send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
    graduation: '<path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/>',
    lightbulb: '<path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 006 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6M10 22h4"/>',
    globe: '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>',
    star: '<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>',
    edit: '<path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>',
    mapPin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>',
    zap: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
    user: '<path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    logIn: '<path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>',
    logOut: '<path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/>',
    phone: '<path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>',
    upload: '<path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',
    eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'
  };

  function brandIcon(provider) {
    if (provider === 'google') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/><path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/><path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/></svg>';
    }
    if (provider === 'linkedin') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#0A66C2" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0z"/></svg>';
    }
    if (provider === 'github') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.72.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.16 1.18a10.94 10.94 0 015.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.83 1.18 3.08 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.8.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"/></svg>';
    }
    if (provider === 'facebook') {
      return '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="#1877F2" d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.09 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.09 24 18.1 24 12.07z"/></svg>';
    }
    return icon(provider || 'user');
  }

  function icon(name, cls) {
    const body = ICONS[name] || ICONS.sparkles;
    return `<svg class="${cls || ''}" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  function logoMark(size) {
    const s = size || 36;
    return `<svg width="${s}" height="${s}" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="sbLogoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#1E3A8A"/>
          <stop offset="52%" stop-color="#6D28D9"/>
          <stop offset="100%" stop-color="#A78BFA"/>
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#sbLogoGrad)"/>
      <path d="M7 27C10.5 18 16 14 20 14C24 14 29.5 18 33 27" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M11 27H29" stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-linecap="round"/>
      <line x1="15" y1="17.5" x2="15" y2="27" stroke="rgba(255,255,255,0.7)" stroke-width="1.6"/>
      <line x1="25" y1="17.5" x2="25" y2="27" stroke="rgba(255,255,255,0.7)" stroke-width="1.6"/>
      <circle cx="20" cy="14" r="3" fill="#22D3EE"/>
      <path d="M29.5 8.5L30.5 11L33 12L30.5 13L29.5 15.5L28.5 13L26 12L28.5 11L29.5 8.5Z" fill="#EDE9FE"/>
    </svg>`;
  }

  function heroIllustration() {
    return `<svg viewBox="0 0 460 225" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Abstract illustration of students bridging skills to technology careers">
      <defs>
        <linearGradient id="hbBridge" x1="26" y1="160" x2="430" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38BDF8"/>
          <stop offset="48%" stop-color="#8B5CF6"/>
          <stop offset="100%" stop-color="#C4B5FD"/>
        </linearGradient>
        <linearGradient id="hbArea" x1="0" y1="80" x2="0" y2="215" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#7C3AED" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#0B1228" stop-opacity="0"/>
        </linearGradient>
        <radialGradient id="hbGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#A78BFA" stop-opacity="0.55"/>
          <stop offset="100%" stop-color="#0B1228" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <!-- Subtle backdrop grid -->
      <g opacity="0.14" stroke="#94A3B8" stroke-width="0.7">
        <line x1="0" y1="45" x2="460" y2="45"/><line x1="0" y1="90" x2="460" y2="90"/>
        <line x1="0" y1="135" x2="460" y2="135"/><line x1="0" y1="180" x2="460" y2="180"/>
        <line x1="92" y1="0" x2="92" y2="225"/><line x1="184" y1="0" x2="184" y2="225"/>
        <line x1="276" y1="0" x2="276" y2="225"/><line x1="368" y1="0" x2="368" y2="225"/>
      </g>
      <circle cx="330" cy="82" r="95" fill="url(#hbGlow)"/>
      <!-- Filled growth curve -->
      <path d="M24 188 C95 178, 128 134, 198 128 C262 122, 300 78, 412 52 L434 52 L434 218 L24 218 Z" fill="url(#hbArea)"/>
      <!-- Main bridge trajectory -->
      <path d="M24 188 C95 178, 128 134, 198 128 C262 122, 300 78, 412 52" stroke="url(#hbBridge)" stroke-width="4" stroke-linecap="round"/>
      <!-- Animated pulse overlay -->
      <path d="M24 188 C95 178, 128 134, 198 128 C262 122, 300 78, 412 52" stroke="#FFFFFF" stroke-width="1.5" stroke-dasharray="6 14" stroke-linecap="round" opacity="0.7" style="animation: dashFlow 2.6s linear infinite"/>
      <!-- Neural side nodes -->
      <g stroke="rgba(196,181,253,0.3)" stroke-width="1.2">
        <line x1="88" y1="68" x2="148" y2="100"/><line x1="148" y1="100" x2="206" y2="54"/>
        <line x1="206" y1="54" x2="282" y2="96"/><line x1="282" y1="96" x2="338" y2="40"/>
        <line x1="338" y1="40" x2="412" y2="52"/>
      </g>
      <circle cx="88" cy="68" r="4" fill="#38BDF8" opacity="0.8"/>
      <circle cx="148" cy="100" r="3.5" fill="#A78BFA"/>
      <circle cx="206" cy="54" r="4.5" fill="#C4B5FD"/>
      <circle cx="338" cy="40" r="3.5" fill="#22D3EE"/>
      <!-- Stylized Student Milestones on the Bridge -->
      <g>
        <circle cx="72" cy="176" r="14" fill="#1E2F61" stroke="#38BDF8" stroke-width="2"/>
        <circle cx="72" cy="172" r="4" fill="#E0F2FE"/>
        <path d="M64 183c2-3.5 14-3.5 16 0" stroke="#E0F2FE" stroke-width="2" stroke-linecap="round"/>
        <text x="72" y="206" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="sans-serif" font-weight="600">DISCOVER</text>
      </g>
      <g>
        <circle cx="182" cy="130" r="15" fill="#312E81" stroke="#A78BFA" stroke-width="2"/>
        <path d="M176 130l4-4M176 130l4 4M188 130l-4-4M188 130l-4 4" stroke="#EDE9FE" stroke-width="1.8" stroke-linecap="round"/>
        <text x="182" y="162" text-anchor="middle" fill="#CBD5E1" font-size="9.5" font-family="sans-serif" font-weight="600">SKILLS</text>
      </g>
      <g>
        <circle cx="292" cy="96" r="16" fill="#4C1D95" stroke="#C4B5FD" stroke-width="2"/>
        <rect x="285" y="90" width="14" height="10" rx="2" stroke="#FFFFFF" stroke-width="1.6"/>
        <line x1="289" y1="103" x2="295" y2="103" stroke="#FFFFFF" stroke-width="1.6" stroke-linecap="round"/>
        <text x="292" y="128" text-anchor="middle" fill="#E2E8F0" font-size="9.5" font-family="sans-serif" font-weight="600">PROJECTS</text>
      </g>
      <g>
        <circle cx="408" cy="52" r="20" fill="url(#sbLogoGrad)" stroke="#FFFFFF" stroke-width="2.2"/>
        <path d="M408 42l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6-4.5-4.2 6.1-.7L408 42z" fill="#FDE68A"/>
        <text x="408" y="88" text-anchor="middle" fill="#EDE9FE" font-size="9.5" font-family="sans-serif" font-weight="700">CAREER</text>
      </g>
      <!-- Mini code panel decoration -->
      <g transform="translate(20, 20)">
        <rect width="110" height="58" rx="10" fill="rgba(15,25,54,0.86)" stroke="rgba(196,181,253,0.28)"/>
        <circle cx="14" cy="13" r="2.6" fill="#FB7185"/><circle cx="23" cy="13" r="2.6" fill="#FBBF24"/><circle cx="32" cy="13" r="2.6" fill="#34D399"/>
        <rect x="12" y="25" width="46" height="5" rx="2.5" fill="#A78BFA"/>
        <rect x="64" y="25" width="32" height="5" rx="2.5" fill="#38BDF8" opacity="0.7"/>
        <rect x="12" y="36" width="76" height="5" rx="2.5" fill="#CBD5E1" opacity="0.45"/>
        <rect x="12" y="46" width="58" height="4" rx="2" fill="#34D399" opacity="0.7"/>
      </g>
    </svg>`;
  }

  function projectPreview(kind) {
    const visuals = {
      chatbot: `<svg viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="14" width="150" height="32" rx="12" fill="rgba(255,255,255,0.14)" stroke="rgba(196,181,253,0.4)"/>
        <circle cx="36" cy="30" r="8" fill="#8B5CF6"/><circle cx="36" cy="30" r="3" fill="#fff"/>
        <rect x="52" y="23" width="96" height="5" rx="2.5" fill="#EDE9FE"/><rect x="52" y="32" width="64" height="4" rx="2" fill="#A78BFA"/>
        <rect x="92" y="56" width="150" height="28" rx="12" fill="rgba(124,58,237,0.55)" stroke="rgba(221,214,254,0.45)"/>
        <rect x="108" y="67" width="110" height="6" rx="3" fill="#fff" opacity="0.9"/>
        <rect x="18" y="92" width="90" height="12" rx="6" fill="rgba(56,189,248,0.28)"/>
        <circle cx="30" cy="98" r="2.5" fill="#22D3EE"/><circle cx="40" cy="98" r="2.5" fill="#A78BFA"/><circle cx="50" cy="98" r="2.5" fill="#EDE9FE"/>
      </svg>`,
      portfolio: `<svg viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="20" y="12" width="220" height="88" rx="10" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)"/>
        <rect x="34" y="26" width="90" height="10" rx="3" fill="#C4B5FD"/>
        <rect x="34" y="42" width="128" height="6" rx="2" fill="#CBD5E1" opacity="0.7"/>
        <rect x="34" y="54" width="60" height="16" rx="5" fill="#7C3AED"/>
        <circle cx="200" cy="46" r="20" fill="rgba(167,139,250,0.3)" stroke="#C4B5FD" stroke-width="1.5"/>
        <rect x="34" y="78" width="58" height="14" rx="4" fill="rgba(255,255,255,0.14)"/>
        <rect x="101" y="78" width="58" height="14" rx="4" fill="rgba(255,255,255,0.14)"/>
        <rect x="168" y="78" width="58" height="14" rx="4" fill="rgba(255,255,255,0.14)"/>
      </svg>`,
      sms: `<svg viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="12" width="224" height="88" rx="10" fill="rgba(15,25,54,0.8)" stroke="rgba(167,139,250,0.3)"/>
        <rect x="30" y="24" width="200" height="14" rx="4" fill="rgba(124,58,237,0.45)"/>
        <rect x="30" y="46" width="46" height="8" rx="2" fill="#CBD5E1" opacity="0.7"/><rect x="84" y="46" width="84" height="8" rx="2" fill="#94A3B8" opacity="0.5"/><rect x="180" y="46" width="50" height="8" rx="4" fill="#34D399" opacity="0.8"/>
        <rect x="30" y="62" width="46" height="8" rx="2" fill="#CBD5E1" opacity="0.7"/><rect x="84" y="62" width="70" height="8" rx="2" fill="#94A3B8" opacity="0.5"/><rect x="180" y="62" width="50" height="8" rx="4" fill="#A78BFA" opacity="0.8"/>
        <rect x="30" y="78" width="46" height="8" rx="2" fill="#CBD5E1" opacity="0.7"/><rect x="84" y="78" width="90" height="8" rx="2" fill="#94A3B8" opacity="0.5"/><rect x="180" y="78" width="50" height="8" rx="4" fill="#38BDF8" opacity="0.8"/>
      </svg>`,
      weather: `<svg viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="96" cy="48" r="22" fill="#FBBF24" opacity="0.9"/>
        <path d="M84 74h58a14 14 0 002-27.8A18 18 0 00109 42a15 15 0 00-25 14v18z" fill="#E0E7FF"/>
        <rect x="166" y="24" width="68" height="64" rx="12" fill="rgba(255,255,255,0.1)" stroke="rgba(196,181,253,0.3)"/>
        <rect x="180" y="38" width="40" height="12" rx="3" fill="#fff"/>
        <rect x="180" y="56" width="32" height="5" rx="2.5" fill="#93C5FD"/>
        <rect x="180" y="68" width="38" height="5" rx="2.5" fill="#A78BFA"/>
      </svg>`,
      analytics: `<svg viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="18" y="14" width="224" height="84" rx="10" fill="rgba(15,25,54,0.8)" stroke="rgba(167,139,250,0.3)"/>
        <rect x="34" y="60" width="18" height="26" rx="3" fill="#38BDF8" opacity="0.85"/>
        <rect x="60" y="42" width="18" height="44" rx="3" fill="#8B5CF6"/>
        <rect x="86" y="52" width="18" height="34" rx="3" fill="#A78BFA"/>
        <rect x="112" y="28" width="18" height="58" rx="3" fill="#22D3EE"/>
        <circle cx="190" cy="56" r="24" stroke="rgba(255,255,255,0.15)" stroke-width="8"/>
        <path d="M190 32a24 24 0 0122 33" stroke="#A78BFA" stroke-width="8" stroke-linecap="round"/>
        <path d="M190 32a24 24 0 0114 5" stroke="#34D399" stroke-width="8" stroke-linecap="round"/>
      </svg>`,
      ml: `<svg viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g stroke="rgba(196,181,253,0.45)" stroke-width="1.3">
          <line x1="58" y1="30" x2="130" y2="24"/><line x1="58" y1="30" x2="130" y2="56"/><line x1="58" y1="30" x2="130" y2="88"/>
          <line x1="58" y1="80" x2="130" y2="24"/><line x1="58" y1="80" x2="130" y2="56"/><line x1="58" y1="80" x2="130" y2="88"/>
          <line x1="130" y1="24" x2="202" y2="42"/><line x1="130" y1="56" x2="202" y2="42"/><line x1="130" y1="56" x2="202" y2="72"/><line x1="130" y1="88" x2="202" y2="72"/>
        </g>
        <circle cx="58" cy="30" r="9" fill="#38BDF8"/><circle cx="58" cy="80" r="9" fill="#38BDF8"/>
        <circle cx="130" cy="24" r="9" fill="#8B5CF6"/><circle cx="130" cy="56" r="10" fill="#A78BFA"/><circle cx="130" cy="88" r="9" fill="#8B5CF6"/>
        <circle cx="202" cy="42" r="10" fill="#34D399"/><circle cx="202" cy="72" r="9" fill="#FBBF24"/>
      </svg>`,
      security: `<svg viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M130 14l42 15v29c0 24-18 39-42 46-24-7-42-22-42-46V29l42-15z" fill="rgba(124,58,237,0.35)" stroke="#C4B5FD" stroke-width="2.2"/>
        <rect x="116" y="52" width="28" height="22" rx="4" fill="#EDE9FE"/>
        <path d="M122 52v-6a8 8 0 0116 0v6" stroke="#EDE9FE" stroke-width="2.5"/>
        <circle cx="130" cy="63" r="3" fill="#4C1D95"/>
        <rect x="30" y="34" width="44" height="6" rx="3" fill="#34D399" opacity="0.6"/>
        <rect x="30" y="50" width="34" height="6" rx="3" fill="#A78BFA" opacity="0.6"/>
        <rect x="186" y="42" width="44" height="6" rx="3" fill="#38BDF8" opacity="0.6"/>
        <rect x="186" y="58" width="36" height="6" rx="3" fill="#34D399" opacity="0.6"/>
      </svg>`,
      cloud: `<svg viewBox="0 0 260 112" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M78 72h104a20 20 0 004-39.6A28 28 0 00134 22a24 24 0 00-44 10A20 20 0 0078 72z" fill="rgba(167,139,250,0.28)" stroke="#C4B5FD" stroke-width="2"/>
        <rect x="92" y="82" width="20" height="14" rx="3" fill="#38BDF8"/>
        <rect x="120" y="82" width="20" height="14" rx="3" fill="#A78BFA"/>
        <rect x="148" y="82" width="20" height="14" rx="3" fill="#34D399"/>
        <path d="M102 72v10M130 72v10M158 72v10" stroke="#EDE9FE" stroke-width="1.5" stroke-dasharray="3 2"/>
      </svg>`
    };
    return visuals[kind] || visuals.portfolio;
  }

  function missionIllustration() {
    return `<svg viewBox="0 0 420 210" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SkillBridge AI mission bridge connecting students to future careers">
      <defs>
        <linearGradient id="msGrad" x1="0" y1="0" x2="420" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#38BDF8"/><stop offset="50%" stop-color="#8B5CF6"/><stop offset="100%" stop-color="#E9D5FF"/>
        </linearGradient>
      </defs>
      <rect x="16" y="138" width="90" height="46" rx="10" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.2)"/>
      <text x="61" y="159" text-anchor="middle" fill="#EDE9FE" font-size="11" font-weight="700" font-family="sans-serif">STUDENTS</text>
      <text x="61" y="174" text-anchor="middle" fill="#94A3B8" font-size="9.5" font-family="sans-serif">&amp; Beginners</text>
      <rect x="314" y="40" width="90" height="46" rx="10" fill="rgba(124,58,237,0.38)" stroke="#C4B5FD"/>
      <text x="359" y="61" text-anchor="middle" fill="#FFFFFF" font-size="11" font-weight="700" font-family="sans-serif">CAREERS</text>
      <text x="359" y="76" text-anchor="middle" fill="#DDD6FE" font-size="9.5" font-family="sans-serif">&amp; Internships</text>
      <path d="M106 154 C178 154, 186 64, 314 64" stroke="url(#msGrad)" stroke-width="5" stroke-linecap="round"/>
      <path d="M106 154 C178 154, 186 64, 314 64" stroke="#fff" stroke-width="1.5" stroke-dasharray="5 12" style="animation: dashFlow 2.8s linear infinite"/>
      <g>
        <circle cx="164" cy="136" r="14" fill="#142147" stroke="#38BDF8" stroke-width="2"/>
        <text x="164" y="140" text-anchor="middle" fill="#fff" font-size="10" font-weight="700" font-family="sans-serif">01</text>
        <text x="164" y="168" text-anchor="middle" fill="#CBD5E1" font-size="9" font-family="sans-serif">Clarity</text>
      </g>
      <g>
        <circle cx="212" cy="108" r="14" fill="#312E81" stroke="#A78BFA" stroke-width="2"/>
        <text x="212" y="112" text-anchor="middle" fill="#fff" font-size="10" font-weight="700" font-family="sans-serif">02</text>
        <text x="212" y="140" text-anchor="middle" fill="#CBD5E1" font-size="9" font-family="sans-serif">Roadmaps</text>
      </g>
      <g>
        <circle cx="262" cy="78" r="14" fill="#5B21B6" stroke="#DDD6FE" stroke-width="2"/>
        <text x="262" y="82" text-anchor="middle" fill="#fff" font-size="10" font-weight="700" font-family="sans-serif">03</text>
        <text x="262" y="110" text-anchor="middle" fill="#CBD5E1" font-size="9" font-family="sans-serif">Projects</text>
      </g>
    </svg>`;
  }

  window.SkillBridge.icons = { icon, brandIcon, logoMark, heroIllustration, projectPreview, missionIllustration };
})();
