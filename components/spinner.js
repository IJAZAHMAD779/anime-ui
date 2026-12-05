// Sakuga Spinner: an anime energy-charge ring whose dot sits on the leading edge of the arc, with a burst on demand.
(() => {
function component(fx) {
const { at, esc, squashy, burst, kira, puff, sfx } = fx;

class SakugaSpinner extends fx.Base {
  static css = `
    .wrap { display: inline-flex; flex-direction: column; align-items: center; gap: 10px; }
    .ring { width: 52px; height: 52px; cursor: pointer; will-change: transform; }
    svg { width: 100%; height: 100%; overflow: visible; }
    .track { fill: none; stroke: var(--sk-track, #d0d7e3); stroke-width: 5.5; }
    .dot { filter: drop-shadow(0 0 2px var(--sk-card)); }
    .arc { fill: none; stroke: var(--sk-ink); stroke-width: 5.5; stroke-linecap: round; stroke-dasharray: 76 120; transform-origin: 26px 26px; animation: spin 0.9s linear infinite; }
    .dot { fill: var(--sk-acc); stroke: var(--sk-ink); stroke-width: 2; transform-origin: 26px 26px; animation: spin 0.9s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) { .arc, .dot { animation: none; } }
    .lbl { font-size: 12.5px; font-weight: 700; color: var(--sk-dim); }`;

  render() {
    const label = esc(this.getAttribute('label') || 'Charging... (click to burst)');
    return `<div class="wrap">
      <div class="ring" role="status" tabindex="0" aria-label="${label}">
        <svg viewBox="0 0 52 52">
          <circle class="track" cx="26" cy="26" r="20"/>
          <circle class="arc" cx="26" cy="26" r="20"/>
          <circle class="dot" cx="10.1" cy="13.7" r="4.5"/>
        </svg>
      </div>
      <span class="lbl">${label}</span>
    </div>`;
  }

  setup() {
    this.ring = this.$('.ring');
    this.sq = squashy(this.ring, { low: 0.78, wide: 0.25 });
    this.back = this.backLayer();
    this.ring.addEventListener('click', () => this.complete());
    this.ring.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.complete(); } });
  }

  complete() {
    this.sq.pop.x = 1.25;
    const c = at(this.ring);
    burst(c.x, c.y, { r: 72, spikes: 13, life: 0.42, layer: this.back });
    puff(c.x - 16, c.y + 12, { n: 3, size: 8, vx: -20, vy: 8, life: 0.5 });
    puff(c.x + 16, c.y + 12, { n: 3, size: 8, vx: 20, vy: 8, life: 0.5 });
    kira(c.x + 18, c.y - 18, { r: 12, life: 0.75 });
    sfx('don', c.x, c.y - 44, { size: 108, rot: -0.08, life: 0.8 });
    this.emit('burst');
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-spinner', SakugaSpinner);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
