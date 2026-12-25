/* ============================================================
   SkillBridge AI — Lightweight Interactive SVG Charts
   Zero external dependencies
   ============================================================ */
(function () {
  window.SkillBridge = window.SkillBridge || {};

  function radialRing(percent, opts) {
    const o = opts || {};
    const size = o.size || 124;
    const stroke = o.stroke || 11;
    const r = (size - stroke) / 2;
    const circ = 2 * Math.PI * r;
    const clamped = Math.max(0, Math.min(100, percent || 0));
    const offset = circ - (clamped / 100) * circ;
    const id = 'rg_' + Math.random().toString(36).slice(2, 8);
    const trackColor = o.trackColor || 'rgba(255,255,255,0.16)';
    const textColor = o.textColor || '#FFFFFF';
    const subColor = o.subColor || '#CBD5E1';
    const c1 = o.colorStart || '#8B5CF6';
    const c2 = o.colorEnd || '#22D3EE';

    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${clamped}% ${o.label || 'complete'}">
      <defs>
        <linearGradient id="${id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
      </defs>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${trackColor}" stroke-width="${stroke}"/>
      <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="url(#${id})" stroke-width="${stroke}"
        stroke-linecap="round" stroke-dasharray="${circ}" stroke-dashoffset="${offset}"
        transform="rotate(-90 ${size / 2} ${size / 2})" style="transition: stroke-dashoffset 480ms cubic-bezier(.22,1,.36,1)"/>
      <text x="50%" y="${o.sublabel ? '47%' : '52%'}" text-anchor="middle" dominant-baseline="middle"
        fill="${textColor}" font-size="${size * 0.22}" font-weight="800" font-family="Plus Jakarta Sans, sans-serif">${clamped}%</text>
      ${o.sublabel ? `<text x="50%" y="65%" text-anchor="middle" fill="${subColor}" font-size="${Math.max(9.5, size * 0.085)}" font-weight="600" font-family="Plus Jakarta Sans, sans-serif">${o.sublabel}</text>` : ''}
    </svg>`;
  }

  function weeklyBarChart(data) {
    const W = 460;
    const H = 195;
    const padL = 32;
    const padR = 14;
    const padT = 18;
    const padB = 34;
    const maxVal = Math.max(4, ...data.map(d => d.hours));
    const chartW = W - padL - padR;
    const chartH = H - padT - padB;
    const step = chartW / data.length;
    const barW = Math.min(34, step * 0.56);

    const gridLines = [0, 1, 2, 3, 4].map(i => {
      const y = padT + (chartH / 4) * i;
      const val = (maxVal - (maxVal / 4) * i).toFixed(0);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#E2E8F0" stroke-dasharray="3 3"/>
              <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10" fill="#64748B" font-family="Plus Jakarta Sans, sans-serif">${val}h</text>`;
    }).join('');

    const bars = data.map((d, i) => {
      const bh = Math.max(4, (d.hours / maxVal) * chartH);
      const x = padL + step * i + (step - barW) / 2;
      const y = padT + chartH - bh;
      const cx = x + barW / 2;
      return `<g class="wb-bar-group" data-day="${d.day}" data-hours="${d.hours}" data-focus="${d.focus}" data-x="${(cx / W) * 100}" data-y="${(y / H) * 100}" style="cursor:pointer">
        <rect x="${x}" y="${padT}" width="${barW}" height="${chartH}" rx="7" fill="transparent"/>
        <rect x="${x}" y="${y}" width="${barW}" height="${bh}" rx="7" fill="url(#wbGrad)" class="wb-rect" style="transition: opacity 150ms ease, filter 150ms ease"/>
        <text x="${cx}" y="${H - 12}" text-anchor="middle" font-size="11" font-weight="600" fill="#475569" font-family="Plus Jakarta Sans, sans-serif">${d.day}</text>
      </g>`;
    }).join('');

    return `<div class="chart-bar-wrap" data-weekly-chart>
      <div class="chart-tooltip" data-chart-tooltip></div>
      <svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Weekly study activity bar chart">
        <defs>
          <linearGradient id="wbGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#7C3AED"/>
            <stop offset="100%" stop-color="#1E2F61"/>
          </linearGradient>
        </defs>
        ${gridLines}
        ${bars}
      </svg>
    </div>`;
  }

  function bindChartTooltips(root) {
    (root || document).querySelectorAll('[data-weekly-chart]').forEach(wrap => {
      const tip = wrap.querySelector('[data-chart-tooltip]');
      if (!tip) return;
      wrap.querySelectorAll('.wb-bar-group').forEach(group => {
        const rect = group.querySelector('.wb-rect');
        group.addEventListener('mouseenter', () => {
          tip.textContent = `${group.dataset.day}: ${group.dataset.hours} hrs • ${group.dataset.focus}`;
          tip.style.left = group.dataset.x + '%';
          tip.style.top = group.dataset.y + '%';
          tip.style.opacity = '1';
          if (rect) rect.style.filter = 'brightness(1.18)';
        });
        group.addEventListener('mouseleave', () => {
          tip.style.opacity = '0';
          if (rect) rect.style.filter = '';
        });
      });
    });
  }

  window.SkillBridge.charts = { radialRing, weeklyBarChart, bindChartTooltips };
})();
