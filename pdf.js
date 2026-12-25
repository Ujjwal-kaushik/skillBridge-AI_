/* ============================================================
   SkillBridge AI — Pure-JS Vector PDF 1.4 Resume Exporter
   Generates a genuine, ATS-selectable multi-page PDF offline
   with zero external CDN dependencies.
   ============================================================ */
(function () {
  window.SkillBridge = window.SkillBridge || {};

  // Sanitize characters to WinAnsi / basic printable ASCII for Type1 Helvetica
  function safePdfText(str) {
    if (!str) return '';
    return String(str)
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"')
      .replace(/[\u2013\u2014]/g, '-')
      .replace(/\u2022/g, '*')
      .replace(/\u2026/g, '...')
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');
  }

  // Approximate character width wrapping for Helvetica
  function wrapText(text, maxChars) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    const words = clean.split(' ');
    const lines = [];
    let current = '';
    for (const w of words) {
      if (!current) {
        current = w;
      } else if ((current + ' ' + w).length <= maxChars) {
        current += ' ' + w;
      } else {
        lines.push(current);
        current = w;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function rgb(hex) {
    const h = hex.replace('#', '');
    const r = (parseInt(h.slice(0, 2), 16) / 255).toFixed(3);
    const g = (parseInt(h.slice(2, 4), 16) / 255).toFixed(3);
    const b = (parseInt(h.slice(4, 6), 16) / 255).toFixed(3);
    return `${r} ${g} ${b}`;
  }

  function buildResumePdfBlob(resume) {
    const pageW = 595.28; // A4 width pt
    const pageH = 841.89; // A4 height pt
    const marginX = 46;
    const contentW = pageW - marginX * 2;
    const isModern = (resume.template || 'modern') === 'modern';

    const pages = [];
    let cmds = [];
    let y = pageH - 48;

    function newPage() {
      if (cmds.length) pages.push(cmds.join('\n'));
      cmds = [];
      y = pageH - 50;
    }

    function ensureSpace(needed) {
      if (y - needed < 48) {
        newPage();
      }
    }

    function drawText(txt, x, posY, font, size, colorHex) {
      cmds.push(`${rgb(colorHex)} rg`);
      cmds.push(`BT /${font} ${size} Tf 1 0 0 1 ${x.toFixed(1)} ${posY.toFixed(1)} Tm (${safePdfText(txt)}) Tj ET`);
    }

    function drawRect(x, posY, w, h, fillHex) {
      cmds.push(`${rgb(fillHex)} rg`);
      cmds.push(`${x.toFixed(1)} ${posY.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f`);
    }

    function drawLine(x1, y1, x2, y2, width, colorHex) {
      cmds.push(`${rgb(colorHex)} RG ${width} w`);
      cmds.push(`${x1.toFixed(1)} ${y1.toFixed(1)} m ${x2.toFixed(1)} ${y2.toFixed(1)} l S`);
    }

    const p = resume.personal || {};
    const contactParts = [p.email, p.phone, p.location, p.github, p.linkedin].filter(Boolean);

    // Header
    if (isModern) {
      drawRect(0, pageH - 118, pageW, 118, '#0F1936');
      drawRect(0, pageH - 122, pageW, 4, '#7C3AED');
      drawText(p.fullName || 'Your Name', marginX, pageH - 48, 'F2', 22, '#FFFFFF');
      if (p.targetRole) drawText(p.targetRole, marginX, pageH - 68, 'F2', 11, '#C4B5FD');
      const contactLines = wrapText(contactParts.join('  |  '), 92);
      contactLines.slice(0, 2).forEach((line, i) => {
        drawText(line, marginX, pageH - 88 - i * 13, 'F1', 8.5, '#E2E8F0');
      });
      y = pageH - 148;
    } else {
      drawText((p.fullName || 'YOUR NAME').toUpperCase(), marginX, pageH - 48, 'F2', 20, '#0F1936');
      if (p.targetRole) drawText(p.targetRole, marginX, pageH - 66, 'F1', 10.5, '#475569');
      const contactLines = wrapText(contactParts.join('  |  '), 95);
      contactLines.slice(0, 2).forEach((line, i) => {
        drawText(line, marginX, pageH - 82 - i * 12, 'F1', 8.5, '#475569');
      });
      const lineY = pageH - (contactLines.length > 1 ? 104 : 92);
      drawLine(marginX, lineY, pageW - marginX, lineY, 1.5, '#0F1936');
      y = lineY - 22;
    }

    function sectionHeading(title) {
      ensureSpace(44);
      y -= 6;
      drawText(title.toUpperCase(), marginX, y, 'F2', 9.5, isModern ? '#6D28D9' : '#0F1936');
      drawLine(marginX, y - 5, pageW - marginX, y - 5, 0.9, isModern ? '#DDD6FE' : '#0F1936');
      y -= 19;
    }

    // Summary
    if (p.summary && p.summary.trim()) {
      sectionHeading('Professional Summary');
      const lines = wrapText(p.summary, 94);
      lines.forEach(line => {
        ensureSpace(14);
        drawText(line, marginX, y, 'F1', 9.5, '#334155');
        y -= 13.5;
      });
      y -= 6;
    }

    // Skills
    if ((resume.skills || []).length) {
      sectionHeading('Technical Skills');
      const lines = wrapText(resume.skills.join('  *  '), 92);
      lines.forEach(line => {
        ensureSpace(14);
        drawText(line, marginX, y, 'F1', 9.5, '#1E293B');
        y -= 13.5;
      });
      y -= 6;
    }

    // Projects
    if ((resume.projects || []).length) {
      sectionHeading('Projects');
      resume.projects.forEach(proj => {
        if (!proj.title && !proj.description) return;
        ensureSpace(42);
        const head = proj.title || 'Project';
        drawText(head, marginX, y, 'F2', 10.2, '#0F1936');
        if (proj.tech) {
          drawText(proj.tech, marginX + Math.min(280, head.length * 5.8 + 14), y, 'F1', 8.8, isModern ? '#6D28D9' : '#475569');
        }
        y -= 13;
        if (proj.link) {
          drawText(proj.link, marginX, y, 'F1', 8.3, '#64748B');
          y -= 11.5;
        }
        wrapText(proj.description, 94).forEach(line => {
          ensureSpace(13);
          drawText(line, marginX, y, 'F1', 9.2, '#334155');
          y -= 12.8;
        });
        y -= 8;
      });
    }

    // Education
    if ((resume.education || []).length) {
      sectionHeading('Education');
      resume.education.forEach(ed => {
        if (!ed.school && !ed.degree) return;
        ensureSpace(34);
        drawText(ed.degree || 'Degree', marginX, y, 'F2', 10, '#0F1936');
        if (ed.year) drawText(ed.year, pageW - marginX - ed.year.length * 4.8, y, 'F1', 8.8, '#64748B');
        y -= 13;
        const sub = [ed.school, ed.score].filter(Boolean).join('  |  ');
        drawText(sub, marginX, y, 'F1', 9.2, isModern ? '#6D28D9' : '#475569');
        y -= 16;
      });
    }

    // Experience
    if ((resume.experience || []).length) {
      sectionHeading('Experience & Activities');
      resume.experience.forEach(ex => {
        if (!ex.role && !ex.org) return;
        ensureSpace(38);
        drawText(ex.role || 'Role', marginX, y, 'F2', 10, '#0F1936');
        if (ex.duration) drawText(ex.duration, pageW - marginX - ex.duration.length * 4.7, y, 'F1', 8.8, '#64748B');
        y -= 13;
        if (ex.org) {
          drawText(ex.org, marginX, y, 'F1', 9.2, isModern ? '#6D28D9' : '#475569');
          y -= 12.5;
        }
        wrapText(ex.description, 94).forEach(line => {
          ensureSpace(13);
          drawText(line, marginX, y, 'F1', 9.2, '#334155');
          y -= 12.8;
        });
        y -= 8;
      });
    }

    // Certifications
    if ((resume.certifications || []).length) {
      sectionHeading('Certifications');
      resume.certifications.forEach(c => {
        if (!c.name) return;
        ensureSpace(18);
        const line = `* ${c.name}` + (c.issuer ? ` - ${c.issuer}` : '') + (c.year ? ` (${c.year})` : '');
        wrapText(line, 94).forEach(l => {
          drawText(l, marginX, y, 'F1', 9.2, '#334155');
          y -= 13;
        });
      });
    }

    // Subtle footer
    drawText('Generated with SkillBridge AI Resume Builder (Demo)', marginX, 24, 'F1', 7.5, '#94A3B8');

    pages.push(cmds.join('\n'));

    // Assemble PDF 1.4 object table
    const objects = [];
    const addObj = body => {
      objects.push(body);
      return objects.length;
    };

    const fontF1 = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>');
    const fontF2 = addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>');

    const pageObjIds = [];
    const pagesObjPlaceholder = addObj('');

    pages.forEach(streamContent => {
      const contentId = addObj(`<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream`);
      const pageId = addObj(
        `<< /Type /Page /Parent ${pagesObjPlaceholder} 0 R /MediaBox [0 0 ${pageW.toFixed(2)} ${pageH.toFixed(2)}] ` +
        `/Resources << /Font << /F1 ${fontF1} 0 R /F2 ${fontF2} 0 R >> >> /Contents ${contentId} 0 R >>`
      );
      pageObjIds.push(pageId);
    });

    objects[pagesObjPlaceholder - 1] =
      `<< /Type /Pages /Kids [${pageObjIds.map(id => `${id} 0 R`).join(' ')}] /Count ${pageObjIds.length} >>`;

    const catalogId = addObj(`<< /Type /Catalog /Pages ${pagesObjPlaceholder} 0 R >>`);

    let pdf = '%PDF-1.4\n%PDF\n';
    const offsets = [0];
    objects.forEach((obj, i) => {
      offsets.push(pdf.length);
      pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
    });
    const xrefPos = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n`;
    pdf += '0000000000 65535 f \n';
    for (let i = 1; i <= objects.length; i++) {
      pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
    }
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;

    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;
    return new Blob([bytes], { type: 'application/pdf' });
  }

  function downloadResumePdf(resume) {
    const blob = buildResumePdfBlob(resume);
    const url = URL.createObjectURL(blob);
    const name = ((resume.personal && resume.personal.fullName) || 'SkillBridge_Resume')
      .trim()
      .replace(/[^a-zA-Z0-9_-]+/g, '_');
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name}_Resume.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  window.SkillBridge.pdf = { downloadResumePdf, buildResumePdfBlob };
})();
