// Sakuga Funnel: a conversion funnel chart with stage widths, drop-off readout & kira glints on click.
(() => {
function component(fx) {
const { at, kira, sfx, hollow } = fx;

class SakugaFunnel extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 320px; }
    .box { padding: 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); display: grid; gap: 6px; justify-items: center; }
    .st { height: 28px; border: 2px solid var(--sk-ink); border-radius: 9px; font: 800 11.5px/1 inherit; color: var(--sk-ink); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: transform .15s; }
    .st:hover { transform: scale(1.03); }`;

  render() {
    this.stages = [
      { label: 'Visits · 100%', w: 100, bg: 'var(--sk-surf, #f4f6fa)' },
      { label: 'Signups · 64%', w: 76, bg: 'var(--sk-track, #d0d7e3)' },
      { label: 'Active · 38%', w: 56, bg: fx.P.shade },
      { label: 'Pro · 19%', w: 38, bg: fx.P.accent, fg: '#fff' },
    ];
    return `<div class="box">${this.stages.map((s) => `<button class="st" type="button" data-l="${s.label}" style="width:${s.w}%;background:${s.bg};${s.fg ? `color:${s.fg}` : ''}">${s.label}</button>`).join('')}</div>`;
  }

  setup() {
    this.$$('.st').forEach((b) => b.addEventListener('click', () => {
      const c = at(b);
      kira(c.x + c.w / 2 - 10, c.y, { r: 10, life: 0.65 });
      sfx('kachi', c.x, c.y - 22, { size: 56, rot: -0.06, life: 0.45, ...hollow() });
      this.emit('select', { stage: b.dataset.l });
    }));
  }
}
fx.define('anime-funnel', SakugaFunnel);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
