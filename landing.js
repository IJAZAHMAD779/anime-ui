(() => {
  // Theme presets updating both page CSS vars and window.SakugaFX.P
  const THEMES = {
    manga: { page: '#ffffff', text: '#1d1a4a', mute: '#757099', line: 'rgba(29, 26, 74, 0.1)', acc: '#ff5fa8', soft: '#b8b3ff', fxLine: '#5a4fd8' },
    matcha: { page: '#fbfdfb', text: '#123524', mute: '#5c7c6b', line: 'rgba(18, 53, 36, 0.12)', acc: '#10b981', soft: '#a7f3d0', fxLine: '#059669' },
    sunset: { page: '#fffdf9', text: '#3b1d0e', mute: '#9a6b52', line: 'rgba(59, 29, 14, 0.12)', acc: '#f59e0b', soft: '#fde68a', fxLine: '#d97706' },
    cyber: { page: '#fcfbff', text: '#24134d', mute: '#7b68a8', line: 'rgba(36, 19, 77, 0.12)', acc: '#7c3aed', soft: '#c4b5fd', fxLine: '#6d28d9' },
  };

  document.querySelectorAll('.th-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = THEMES[btn.dataset.theme];
      if (!t) return;
      document.querySelectorAll('.th-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      const r = document.documentElement.style;
      r.setProperty('--page', t.page);
      r.setProperty('--text', t.text);
      r.setProperty('--mute', t.mute);
      r.setProperty('--line', t.line);
      r.setProperty('--acc', t.acc);
      r.setProperty('--soft', t.soft);
      r.setProperty('--sk-ink', t.text);
      r.setProperty('--sk-dim', t.mute);
      r.setProperty('--sk-acc', t.acc);
      r.setProperty('--sk-soft', t.soft);
      if (window.SakugaFX) {
        const P = window.SakugaFX.P;
        P.ink = t.text; P.accent = t.acc; P.shade = t.soft; P.line = t.fxLine; P.sfx[0] = t.text;
      }
    });
  });

  // Hero Live Cel Workbench
  const wbStatus = document.getElementById('wbStatus');
  const wbToggle = document.getElementById('wbToggle');
  const wbKnob = document.getElementById('wbKnob');
  const wbSlider = document.getElementById('wbSlider');
  const wbProg = document.getElementById('wbProg');
  const wbBtn = document.getElementById('wbBtn');
  const wbToast = document.getElementById('wbToast');

  wbProg.set(0.45, true);
  wbToggle.addEventListener('change', () => { wbStatus.textContent = `Smear: ${wbToggle.checked ? 'on' : 'off'}`; });
  wbKnob.addEventListener('change', (e) => { wbStatus.textContent = `Dial: ${e.detail.value}`; });
  wbSlider.addEventListener('input', () => {
    const v = Number(wbSlider.value) / 100;
    wbProg.set(v);
    wbStatus.textContent = `Energy: ${wbSlider.value}%`;
  });
  wbBtn.addEventListener('click', () => {
    wbProg.set(1);
    wbStatus.textContent = 'Impact triggered';
    setTimeout(() => {
      wbBtn.done();
      wbToast.show('Impact frame complete');
    }, 600);
  });

  // Curated Category Preview Panels
  const PANELS = {
    pro: [
      { title: 'Kanban Board', tag: '<anime-kanban>', html: '<anime-kanban></anime-kanban>' },
      { title: 'Compare Slider', tag: '<anime-compare>', html: '<anime-compare></anime-compare>' },
    ],
    viz: [
      { title: 'Area Chart', tag: '<anime-chart>', html: '<anime-chart></anime-chart>' },
      { title: 'Radar Chart', tag: '<anime-radar></anime-radar>' },
    ],
    forms: [
      { title: '3D Card Input', tag: '<anime-cardinput>', html: '<anime-cardinput></anime-cardinput>' },
      { title: 'Date Range Picker', tag: '<anime-daterange>', html: '<anime-daterange></anime-daterange>' },
    ],
    overlays: [
      { title: 'Command Palette', tag: '<anime-command>', html: '<anime-command></anime-command>' },
      { title: 'Celebration Cannon', tag: '<anime-confetti>', html: '<anime-confetti label="Fire Impact"></anime-confetti>' },
    ],
  };

  const tabPanels = document.getElementById('tabPanels');
  function renderPreview(key) {
    const items = PANELS[key] || PANELS.pro;
    tabPanels.innerHTML = `<div class="panel-grid">${items.map((it) => `
      <div class="panel-box">
        <div class="panel-box-hd"><h3>${it.title}</h3><span>${it.tag.replace(/</g, '&lt;').replace(/>/g, '&gt;')}</span></div>
        <div class="panel-stage">${it.html}</div>
      </div>`).join('')}</div>`;
  }
  renderPreview('pro');
  document.getElementById('previewTabs').addEventListener('change', (e) => renderPreview(e.detail.value));
})();
