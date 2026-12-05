// Sakuga Stepper: a multi-step progress indicator where advancing slashes the node, and reaching the end fires a burst + 
(() => {
function component(fx) {
const { at, esc, icon, Spring, slash, burst, puff, kira, sfx } = fx;

class SakugaStepper extends fx.Base {
  static fromChildren = true;
  static observedAttributes = ['step'];
  static css = `
    :host { width: var(--sk-stepper-width, 100%); max-width: 420px; }
    .wrap { display: flex; align-items: flex-start; justify-content: space-between; gap: 6px; position: relative; }
    .step { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 6px; position: relative; cursor: pointer; background: none; border: 0; padding: 0; color: inherit; }
    .dot .sk-ico { width: 15px; height: 15px; }
    .dot { width: 34px; height: 34px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 999px; background: var(--sk-card); font: italic 800 14px/1 "Avenir Next", "Nunito", system-ui, sans-serif; display: grid; place-items: center; box-shadow: 3px 4px 0 var(--sk-soft); position: relative; z-index: 2; will-change: transform; }
    .step.done .dot { background: var(--sk-pri); color: #fff; }
    .step.cur .dot { background: var(--sk-acc); color: #fff; }
    .lbl { font-size: 12px; font-weight: 700; color: var(--sk-dim); text-align: center; }
    .step.cur .lbl, .step.done .lbl { color: var(--sk-ink); }
    .bar { position: absolute; left: 16%; right: 16%; top: 16px; height: 3.5px; background: var(--sk-track, #d0d7e3); z-index: 1; border-radius: 9px; overflow: hidden; }
    .fill { height: 100%; width: 0%; background: var(--sk-ink); transition: width .28s cubic-bezier(.34,1.3,.64,1); }`;

  get step() { return this._step; }
  set step(v) { this.go(Number(v) || 0, false); }

  render() {
    this.steps = [...this.querySelectorAll('option, span')].map((el) => el.textContent.trim());
    if (!this.steps.length) this.steps = ['Sketch', 'Keyframes', 'In-between', 'Render'];
    this._step = Math.min(this.steps.length - 1, Math.max(0, Number(this.getAttribute('step')) || 1));
    return `<div class="wrap" role="group" aria-label="Progress steps">
      <div class="bar"><div class="fill"></div></div>
      ${this.steps.map((s, i) => `<button class="step" type="button" data-i="${i}"><span class="dot">${i + 1}</span><span class="lbl">${esc(s)}</span></button>`).join('')}
    </div>`;
  }

  setup() {
    this.els = this.$$('.step'); this.dots = this.$$('.dot'); this.fill = this.$('.fill');
    this.springs = this.dots.map(() => new Spring(1, 480, 14));
    this.back = this.backLayer();
    this.sync();
    this.els.forEach((el, i) => el.addEventListener('click', () => this.go(i, true)));
  }

  go(i, fxOn) {
    const next = Math.min(this.steps.length - 1, Math.max(0, i));
    const prev = this._step;
    this._step = next;
    this.sync();
    if (fxOn && next !== prev) {
      this.springs[next].x = 1.32;
      const c = at(this.dots[next]);
      if (next === this.steps.length - 1) {
        burst(c.x, c.y, { r: 64, spikes: 13, life: 0.42, layer: this.back });
        kira(c.x + 14, c.y - 14, { r: 12, life: 0.75 });
        sfx('don', c.x, c.y - 42, { size: 112, rot: -0.08, life: 0.85 });
      } else {
        slash(c.x, c.y, { len: 56, ang: -0.6, life: 0.35, thick: 10 });
        puff(c.x, c.y + 18, { n: 3, size: 7, vx: 0, vy: 10, life: 0.45 });
      }
      this.emit('change', { step: this._step, label: this.steps[this._step] });
    }
  }

  sync() {
    if (!this.els) return;
    this.els.forEach((el, i) => {
      el.classList.toggle('done', i < this._step);
      el.classList.toggle('cur', i === this._step);
      this.dots[i].innerHTML = i < this._step ? icon('check', 15) : String(i + 1);
    });
    const pct = this.steps.length > 1 ? (this._step / (this.steps.length - 1)) * 100 : 100;
    this.fill.style.width = `${pct}%`;
  }

  frame(dt) {
    this.dots.forEach((d, i) => {
      const s = this.springs[i].step(dt);
      d.style.transform = Math.abs(s - 1) < 0.002 ? '' : `scale(${s.toFixed(3)})`;
    });
  }
}
fx.define('anime-stepper', SakugaStepper);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
