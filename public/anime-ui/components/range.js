// Sakuga Range: a dual-thumb min/max range slider where both thumbs spring, stretch, and fire ticks on release.
(() => {
function component(fx) {
const { clamp, at, esc, Spring, puff, ticks } = fx;

class SakugaRange extends fx.Base {
  static formAssociated = true;
  static css = `
    :host { width: var(--sk-range-width, 240px); padding: 14px 0 6px; }
    .wrap { position: relative; height: 28px; display: flex; align-items: center; touch-action: none; user-select: none; }
    .track { position: relative; width: 100%; height: 8px; border-radius: 99px; background: var(--sk-track, var(--sk-track, #d0d7e3)); border: 2px solid var(--sk-ink); }
    .fill { position: absolute; top: -2px; bottom: -2px; background: var(--sk-acc); border-top: 2px solid var(--sk-ink); border-bottom: 2px solid var(--sk-ink); }
    .th { position: absolute; top: 50%; width: 22px; height: 22px; margin-left: -11px; border: var(--sk-bw) solid var(--sk-ink); border-radius: 99px; background: var(--sk-card); box-shadow: 2px 3px 0 var(--sk-soft); cursor: grab; transform: translateY(-50%); will-change: transform; }
    .th:active { cursor: grabbing; }
    .lbl { display: flex; justify-content: space-between; font-size: 12.5px; font-weight: 800; color: var(--sk-dim); margin-top: 4px; }`;

  get value() { return [this.lo, this.hi]; }

  render() {
    this.lo = Number(this.getAttribute('low') ?? 20);
    this.hi = Number(this.getAttribute('high') ?? 75);
    return `<div class="wrap">
      <div class="track"><div class="fill"></div></div>
      <button class="th lo" type="button" aria-label="Minimum"></button>
      <button class="th hi" type="button" aria-label="Maximum"></button>
    </div>
    <div class="lbl"><span class="ltxt"></span><span class="htxt"></span></div>`;
  }

  setup() {
    this.wrap = this.$('.wrap'); this.fill = this.$('.fill');
    this.tLo = this.$('.th.lo'); this.tHi = this.$('.th.hi');
    this.lTxt = this.$('.ltxt'); this.hTxt = this.$('.htxt');
    this.sLo = new Spring(this.lo, 420, 22); this.sHi = new Spring(this.hi, 420, 22);
    this.drag = null;
    this.sync();

    const bind = (el, which) => {
      el.addEventListener('pointerdown', (e) => { this.drag = which; el.setPointerCapture(e.pointerId); });
      el.addEventListener('pointermove', (e) => {
        if (this.drag !== which) return;
        const r = this.wrap.getBoundingClientRect();
        const pct = clamp((e.clientX - r.left) / r.width, 0, 1) * 100;
        if (which === 'lo') this.lo = Math.round(Math.min(this.hi - 5, pct));
        else this.hi = Math.round(Math.max(this.lo + 5, pct));
        this.sync();
        this.emit('input', { low: this.lo, high: this.hi });
      });
      el.addEventListener('pointerup', () => {
        if (this.drag !== which) return;
        this.drag = null;
        const c = at(el);
        puff(c.x, c.y + 12, { n: 3, size: 6, vx: 0, vy: 8, life: 0.4 });
        ticks(c.x, c.y - 14, { n: 2, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
        this.emit('change', { low: this.lo, high: this.hi });
      });
    };
    bind(this.tLo, 'lo'); bind(this.tHi, 'hi');
  }

  sync() {
    this.sLo.to = this.lo; this.sHi.to = this.hi;
    this.lTxt.textContent = `${this.lo}%`; this.hTxt.textContent = `${this.hi}%`;
    this.internals?.setFormValue(`${this.lo}-${this.hi}`);
  }

  frame(dt) {
    const a = this.sLo.step(dt), b = this.sHi.step(dt);
    this.tLo.style.left = `${a}%`; this.tHi.style.left = `${b}%`;
    this.fill.style.left = `${a}%`; this.fill.style.width = `${Math.max(0, b - a)}%`;
  }
}
fx.define('anime-range', SakugaRange);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
