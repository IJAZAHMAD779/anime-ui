// Sakuga Alert: a dismissible banner callout (info, success, warning, danger) that pops in and dismisses with puffs & .
(() => {
function component(fx) {
const { later, at, esc, icon, Spring, puff, ticks, kira, sfx, hollow } = fx;

class SakugaAlert extends fx.Base {
  static observedAttributes = ['tone', 'title', 'dismissible'];
  static css = `
    :host { width: 100%; max-width: 420px; }
    .box { display: flex; align-items: flex-start; gap: 12px; padding: 13px 15px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); will-change: transform; }
    .badge { width: 26px; height: 26px; border: 2px solid var(--sk-ink); border-radius: 9px; display: grid; place-items: center; font: italic 800 14px/1 "Avenir Next", "Nunito", system-ui, sans-serif; flex: none; background: var(--sk-surf, #f4f6fa); }
    .box[data-tone="success"] .badge { background: #d8f8ee; }
    .box[data-tone="warning"] .badge { background: #fff0c2; }
    .box[data-tone="danger"] .badge { background: #ffe0ec; color: var(--sk-acc); }
    .txt { flex: 1; min-width: 0; }
    .ttl { font: italic 800 14.5px/1.2 "Avenir Next", "Nunito", system-ui, sans-serif; margin: 0 0 2px; }
    .msg { font-size: 13.5px; color: var(--sk-dim); margin: 0; }
    .x { width: 26px; height: 26px; border: 0; border-radius: 8px; background: transparent; color: var(--sk-dim); font-weight: 800; cursor: pointer; flex: none; }
    .x:hover { background: var(--sk-surf, #f4f6fa); color: var(--sk-ink); }`;

  render() {
    const tone = this.getAttribute('tone') || 'info';
    const glyph = { info: 'i', success: icon('check', 14), warning: '!', danger: icon('close', 13) }[tone] || 'i';
    const title = esc(this.getAttribute('title') || 'Notice');
    const dismiss = this.hasAttribute('dismissible');
    return `<div class="box" role="alert" data-tone="${esc(tone)}">
      <div class="badge" aria-hidden="true">${glyph}</div>
      <div class="txt"><p class="ttl">${title}</p><p class="msg"><slot>All systems nominal.</slot></p></div>
      ${dismiss ? `<button class="x" type="button" aria-label="Dismiss">${icon('close', 12)}</button>` : ''}
    </div>`;
  }

  setup() {
    this.box = this.$('.box');
    this.sc = new Spring(1, 460, 15);
    const x = this.$('.x');
    if (x) x.addEventListener('click', () => this.dismiss());
  }

  pulse() {
    this.sc.x = 1.12;
    const c = at(this.box);
    kira(c.x + c.w / 2 - 14, c.y - c.h / 2 + 10, { r: 10, life: 0.65 });
    ticks(c.x - c.w / 2, c.y, { n: 2, r: 4, len: 10, dir: Math.PI, fan: 0.4, life: 0.35 });
  }

  dismiss() {
    const c = at(this.box);
    puff(c.x, c.y, { n: 5, size: 12, vx: 0, vy: -14, life: 0.55 });
    sfx('kachi', c.x, c.y - 16, { size: 76, rot: -0.06, life: 0.55, ...hollow() });
    this.sc.to = 0.05;
    later(150, () => { this.hidden = true; this.emit('dismiss'); });
  }

  restore() {
    this.hidden = false;
    this.sc.x = 0.72; this.sc.to = 1;
  }

  frame(dt) {
    const s = this.sc.step(dt);
    this.box.style.transform = Math.abs(s - 1) < 0.002 ? '' : `scale(${Math.max(0.05, s).toFixed(3)})`;
  }
}
fx.define('anime-alert', SakugaAlert);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
