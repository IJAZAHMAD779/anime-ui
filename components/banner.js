// Sakuga Banner: a promo/announcement bar with CTA glint and dismiss puff.
(() => {
function component(fx) {
const { later, at, esc, squashy, Spring, kira, puff, sfx, hollow } = fx;

class SakugaBanner extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 440px; }
    .bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px; padding: 11px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-surf, #f4f6fa); box-shadow: var(--sk-sh); will-change: transform; }
    .txt { font-size: 13.5px; font-weight: 700; color: var(--sk-ink); }
    .acts { display: flex; align-items: center; gap: 6px; }
    .cta { padding: 5px 12px; border: 2px solid var(--sk-ink); border-radius: 999px; background: var(--sk-acc); color: #fff; font: italic 800 12.5px/1 "Avenir Next", "Nunito", system-ui, sans-serif; cursor: pointer; will-change: transform; }
    .x { width: 26px; height: 26px; border: 0; border-radius: 8px; background: transparent; font-weight: 800; cursor: pointer; color: var(--sk-dim); }
    .x:hover { background: var(--sk-card); color: var(--sk-ink); }`;

  render() {
    const msg = esc(this.getAttribute('message') || 'v2.0 — 56 Sakuga Components Live!');
    const cta = esc(this.getAttribute('cta') || 'Explore');
    return `<div class="bar" role="region" aria-label="Announcement">
      <span class="txt">${msg}</span>
      <div class="acts">
        <button class="cta" type="button">${cta}</button>
        <button class="x" type="button" aria-label="Dismiss">&times;</button>
      </div>
    </div>`;
  }

  setup() {
    this.bar = this.$('.bar'); this.cta = this.$('.cta'); this.x = this.$('.x');
    this.sq = squashy(this.cta, { low: 0.78, wide: 0.25 });
    this.sc = new Spring(1, 460, 15);

    this.cta.addEventListener('click', () => {
      const c = at(this.cta);
      kira(c.x + c.w / 2, c.y - c.h / 2, { r: 11, life: 0.7 });
      sfx('pon', c.x, c.y - 26, { size: 66, rot: -0.06, life: 0.5, ...hollow() });
      this.emit('action');
    });
    this.x.addEventListener('click', () => {
      const c = at(this.bar);
      puff(c.x, c.y, { n: 4, size: 11, vx: 0, vy: -12, life: 0.5 });
      this.sc.to = 0.05;
      later(150, () => { this.hidden = true; this.emit('dismiss'); });
    });
  }

  restore() { this.hidden = false; this.sc.x = 0.75; this.sc.to = 1; }
  frame(dt) {
    this.sq.step(dt);
    const s = this.sc.step(dt);
    this.bar.style.transform = Math.abs(s - 1) < 0.002 ? '' : `scale(${Math.max(0.05, s).toFixed(3)})`;
  }
}
fx.define('anime-banner', SakugaBanner);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
