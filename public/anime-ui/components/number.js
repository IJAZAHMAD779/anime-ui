// Sakuga Number: a numeric stepper (- / value / +) whose digits pop on springs, buttons squash, and limits bounce with wobbles.
(() => {
function component(fx) {
const { at, esc, squashy, Spring, ticks, puff, wob, sfx, hollow } = fx;

class SakugaNumber extends fx.Base {
  static delegates = true;
  static formAssociated = true;
  static observedAttributes = ['value', 'min', 'max', 'step', 'disabled'];
  static css = `
    .grp { display: inline-flex; align-items: center; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    .btn { width: 42px; height: 42px; border: 0; background: transparent; color: var(--sk-ink); font: 800 20px/1 inherit; cursor: pointer; display: grid; place-items: center; user-select: none; will-change: transform; }
    .btn:hover:not(:disabled) { background: var(--sk-surf, #f4f6fa); }
    .btn:disabled { opacity: .35; cursor: not-allowed; }
    .val { min-width: 56px; padding: 0 8px; text-align: center; font: italic 800 18px/1 "Avenir Next", "Nunito", system-ui, sans-serif; border-left: 2px solid var(--sk-track, #d0d7e3); border-right: 2px solid var(--sk-track, #d0d7e3); height: 42px; display: grid; place-items: center; will-change: transform; }`;

  get min() { return this.hasAttribute('min') ? Number(this.getAttribute('min')) : -Infinity; }
  get max() { return this.hasAttribute('max') ? Number(this.getAttribute('max')) : Infinity; }
  get stepAttr() { return Number(this.getAttribute('step')) || 1; }
  get disabled() { return this.hasAttribute('disabled'); }
  get value() { return this._val; }
  set value(v) { this._val = Math.min(this.max, Math.max(this.min, Number(v) || 0)); this.sync(); }

  render() {
    this._val = Number(this.getAttribute('value') ?? 1);
    const label = esc(this.getAttribute('label') || 'Quantity');
    return `<div class="grp" role="group" aria-label="${label}">
      <button class="btn dec" type="button" aria-label="Decrease">−</button>
      <div class="val" aria-live="polite">${this._val}</div>
      <button class="btn inc" type="button" aria-label="Increase">+</button>
    </div>`;
  }

  setup() {
    this.dec = this.$('.dec'); this.inc = this.$('.inc'); this.valEl = this.$('.val');
    this.sqDec = squashy(this.dec, { low: 0.72, wide: 0.25 });
    this.sqInc = squashy(this.inc, { low: 0.72, wide: 0.25 });
    this.pop = new Spring(1, 460, 14);
    this.sync();

    this.dec.addEventListener('click', () => this.bump(-1, this.dec));
    this.inc.addEventListener('click', () => this.bump(1, this.inc));
  }

  attributeChangedCallback(n) {
    if (!this.ready) return;
    if (n === 'value') this._val = Number(this.getAttribute('value') ?? 0);
    this.sync();
  }

  bump(dir, btn) {
    if (this.disabled) return;
    const next = Math.min(this.max, Math.max(this.min, this._val + dir * this.stepAttr));
    const c = at(btn);
    if (next === this._val) {
      wob(c.x + dir * 16, c.y, { dir, r: 9, life: 0.35 });
      return;
    }
    this._val = next;
    this.pop.x = dir > 0 ? 1.38 : 0.72;
    this.sync();
    ticks(c.x, c.y - 18, { n: 2, r: 4, len: 12, dir: -Math.PI / 2, fan: 0.5, life: 0.35 });
    puff(c.x, c.y + 18, { n: 3, size: 6.5, vx: dir * 20, vy: 8, life: 0.42 });
    if (next === this.max || next === this.min) {
      sfx('pon', c.x, c.y - 34, { size: 70, rot: -0.1, life: 0.6, ...hollow() });
    }
    this.emit('change', { value: this._val });
  }

  sync() {
    if (!this.valEl) return;
    this.valEl.textContent = this._val;
    this.dec.disabled = this.disabled || this._val <= this.min;
    this.inc.disabled = this.disabled || this._val >= this.max;
    this.internals?.setFormValue(String(this._val));
  }

  frame(dt) {
    this.sqDec.step(dt); this.sqInc.step(dt);
    const p = this.pop.step(dt);
    this.valEl.style.transform = Math.abs(p - 1) < 0.002 ? '' : `scale(${p.toFixed(3)})`;
  }
}
fx.define('anime-number', SakugaNumber);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
