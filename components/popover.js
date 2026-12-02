// Sakuga Popover: a click-triggered floating speech-bubble card that springs out with puffs & .
(() => {
function component(fx) {
const { later, at, esc, squashy, Spring, puff, sfx, hollow } = fx;

class SakugaPopover extends fx.Base {
  static delegates = true;
  static css = `
    .wrap { position: relative; display: inline-block; }
    .trig { padding: 10px 18px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); color: var(--sk-ink); font: italic 800 15px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; box-shadow: var(--sk-sh); cursor: pointer; will-change: transform; }
    .pop { position: absolute; left: 50%; bottom: calc(100% + 12px); transform-origin: bottom center; width: 240px; padding: 13px 15px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 16px; background: var(--sk-card); box-shadow: var(--sk-sh); z-index: 60; display: none; font-size: 13.5px; line-height: 1.45; }
    .pop.vis { display: block; }
    .pop::after { content: ""; position: absolute; left: 50%; top: 100%; width: 12px; height: 12px; background: var(--sk-card); border-right: var(--sk-bw) solid var(--sk-btn-line); border-bottom: var(--sk-bw) solid var(--sk-btn-line); transform: translate(-50%, -6px) rotate(45deg); }
    .ttl { font: italic 800 14px/1.2 "Avenir Next", "Nunito", system-ui, sans-serif; margin: 0 0 4px; }`;

  render() {
    const label = esc(this.getAttribute('label') || 'Open Popover');
    const title = esc(this.getAttribute('title') || 'Pro Tip');
    return `<div class="wrap">
      <button class="trig" type="button" aria-expanded="false">${label}</button>
      <div class="pop" role="dialog" aria-label="${title}">
        <p class="ttl">${title}</p>
        <div><slot>Popovers hold rich interactive content, actions, or details.</slot></div>
      </div>
    </div>`;
  }

  setup() {
    this.trig = this.$('.trig'); this.pop = this.$('.pop');
    this.sq = squashy(this.trig, { low: 0.8, wide: 0.25 });
    this.sc = new Spring(0, 480, 16);
    this.open = false;

    this.trig.addEventListener('click', () => this.toggle());
    this._outside = (e) => { if (this.open && !e.composedPath().includes(this)) this.setOpen(false); };
    document.addEventListener('pointerdown', this._outside);
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.open) this.setOpen(false); });
  }
  disconnectedCallback() { super.disconnectedCallback(); document.removeEventListener('pointerdown', this._outside); }

  toggle() { this.setOpen(!this.open); }
  setOpen(v) {
    if (this.open === v) return;
    this.open = v;
    this.trig.setAttribute('aria-expanded', String(v));
    if (v) {
      this.pop.classList.add('vis');
      this.sc.x = 0.65; this.sc.to = 1;
      const c = at(this.trig, 0.5, 0);
      puff(c.x - 24, c.y - 10, { n: 3, size: 7, vx: -18, vy: -14, life: 0.45 });
      puff(c.x + 24, c.y - 10, { n: 3, size: 7, vx: 18, vy: -14, life: 0.45 });
      sfx('pon', c.x, c.y - 36, { size: 74, rot: -0.08, life: 0.6, ...hollow() });
    } else {
      this.sc.to = 0;
      later(150, () => { if (!this.open) this.pop.classList.remove('vis'); });
    }
  }

  frame(dt) {
    this.sq.step(dt);
    if (this.pop.classList.contains('vis')) {
      const s = Math.max(0.05, this.sc.step(dt));
      this.pop.style.transform = `translateX(-50%) scale(${s.toFixed(3)})`;
    }
  }
}
fx.define('anime-popover', SakugaPopover);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
