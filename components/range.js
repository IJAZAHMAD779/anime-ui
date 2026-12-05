// Sakuga Range: a dual-thumb min/max slider with the same spring, stretch, cloud and tick language as the single slider.
(() => {
function component(fx) {
const { clamp, at, esc, Spring, puff, ticks, shards, slash, burst, sfx } = fx;

class SakugaRange extends fx.Base {
  static formAssociated = true;
  static observedAttributes = ['low', 'high', 'disabled', 'label'];
  static css = `
    :host { width: var(--sk-range-width, 260px); padding: 24px 2px 6px; }
    .wrap { position: relative; height: 34px; display: flex; align-items: center; touch-action: none; user-select: none; }
    .track { position: relative; width: 100%; height: 14px; border-radius: 7px; background: var(--sk-track, #d0d7e3); border: var(--sk-bw) solid var(--sk-ink); }
    .track::after { content: ""; position: absolute; inset: 2px 5px; border-radius: 4px; background: repeating-linear-gradient(90deg, transparent 0 calc(10% - 1.5px), color-mix(in srgb, var(--sk-ink) 18%, transparent) calc(10% - 1.5px) 10%); opacity: .5; pointer-events: none; }
    .fill { position: absolute; top: -2px; bottom: -2px; background: var(--sk-acc); border-top: 2px solid var(--sk-ink); border-bottom: 2px solid var(--sk-ink); border-radius: 3px; }
    .th { position: absolute; top: 50%; left: 0; width: 26px; height: 26px; margin-left: -13px; border: var(--sk-bw) solid var(--sk-ink); border-radius: 50%; background: var(--sk-card); box-shadow: 2px 3px 0 var(--sk-soft); cursor: grab; transform: translateY(-50%); will-change: transform; padding: 0; z-index: 2; }
    .th::after { content: ""; position: absolute; left: 50%; top: 50%; width: 6px; height: 6px; margin: -3px 0 0 -3px; border-radius: 50%; background: var(--sk-acc); opacity: .8; }
    .th:active { cursor: grabbing; }
    .th:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 3px; }
    .bub { position: absolute; top: -23px; left: 0; min-width: 36px; padding: 2px 5px; border: 2px solid var(--sk-ink); border-radius: 7px; background: var(--sk-card); text-align: center; font: 800 11px/1.15 -apple-system, "Segoe UI", system-ui, sans-serif; white-space: nowrap; transform-origin: 50% 160%; pointer-events: none; z-index: 3; }
    .bub::after { content: ""; position: absolute; left: 50%; top: 100%; margin-left: -4px; border: 4px solid transparent; border-top: 5px solid var(--sk-ink); }
    .lbl { display: flex; justify-content: space-between; gap: 12px; font-size: 12px; font-weight: 800; color: var(--sk-dim); margin-top: 2px; }
    .lbl b { color: var(--sk-ink); font-variant-numeric: tabular-nums; }
    :host([disabled]) .wrap { opacity: .5; }
    :host([disabled]) .th { cursor: not-allowed; }`;

  get value() { return [this.lo, this.hi]; }
  get values() { return [this.lo, this.hi]; }

  render() {
    const low = Number(this.getAttribute('low') ?? 20);
    const high = Number(this.getAttribute('high') ?? 75);
    this.lo = clamp(Number.isFinite(low) ? low : 20, 0, 100);
    this.hi = clamp(Number.isFinite(high) ? high : 75, this.lo, 100);
    const label = esc(this.getAttribute('label') || 'Range');
    return `<div class="wrap">
      <div class="track"><div class="fill"></div></div>
      <span class="bub loBub" aria-hidden="true">${Math.round(this.lo)}</span>
      <span class="bub hiBub" aria-hidden="true">${Math.round(this.hi)}</span>
      <button class="th lo" type="button" role="slider" aria-label="${label} minimum" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(this.lo)}"></button>
      <button class="th hi" type="button" role="slider" aria-label="${label} maximum" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(this.hi)}"></button>
    </div>
    <div class="lbl"><span>Low <b>${Math.round(this.lo)}%</b></span><span>High <b>${Math.round(this.hi)}%</b></span></div>`;
  }

  setup() {
    this.wrap = this.$('.wrap'); this.fill = this.$('.fill');
    this.tLo = this.$('.th.lo'); this.tHi = this.$('.th.hi');
    this.bLo = this.$('.loBub'); this.bHi = this.$('.hiBub');
    this.lbls = this.$$('.lbl b');
    this.sLo = new Spring(this.lo, 460, 24); this.sHi = new Spring(this.hi, 460, 24);
    this.accLo = 0; this.accHi = 0; this.peakLo = 0; this.peakHi = 0; this.saidLo = 0; this.saidHi = 0; this.t = 0;
    this.drag = null;
    this.sync();

    const bind = (el, which) => {
      el.addEventListener('pointerdown', (e) => {
        if (this.hasAttribute('disabled') || (e.button != null && e.button !== 0)) return;
        e.preventDefault();
        this.drag = which;
        el.setPointerCapture(e.pointerId);
        el.focus({ preventScroll: true });
        this.peakLo = 0; this.peakHi = 0;
        fx.wake?.(1000);
      });
      el.addEventListener('pointermove', (e) => {
        if (this.drag !== which) return;
        const r = this.wrap.getBoundingClientRect();
        const pct = clamp((e.clientX - r.left) / r.width, 0, 1) * 100;
        if (which === 'lo') this.lo = Math.round(Math.min(this.hi - 5, pct));
        else this.hi = Math.round(Math.max(this.lo + 5, pct));
        this.sync();
        this.emit('input', { low: this.lo, high: this.hi });
        this.spray(el, which);
      });
      const end = () => {
        if (this.drag !== which) return;
        this.drag = null;
        const c = at(el), peak = which === 'lo' ? this.peakLo : this.peakHi, dir = Math.sign(peak) || 1;
        if (Math.abs(peak) > 1.2) {
          slash(c.x + dir * 26, c.y, { len: 110, ang: dir > 0 ? 0 : Math.PI, thick: 9, life: 0.42, col: fx.P.shade });
          burst(c.x + dir * 4, c.y, { r: 18, spikes: 9, life: 0.26 });
        }
        ticks(c.x, c.y - 16, { n: 2, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
        if (this.lo <= 0 || this.hi >= 100) shards(c.x, c.y, { n: 4, dir: this.hi >= 100 ? 0 : Math.PI, arc: 1.6 });
        this.peakLo = 0; this.peakHi = 0;
        this.emit('change', { low: this.lo, high: this.hi });
      };
      el.addEventListener('pointerup', end);
      el.addEventListener('pointercancel', end);

      el.addEventListener('keydown', (e) => {
        if (this.hasAttribute('disabled')) return;
        const step = e.shiftKey ? 10 : 1;
        let n = which === 'lo' ? this.lo : this.hi;
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') n += step;
        else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') n -= step;
        else if (e.key === 'Home') n = which === 'lo' ? 0 : this.lo + 5;
        else if (e.key === 'End') n = which === 'lo' ? this.hi - 5 : 100;
        else return;
        e.preventDefault();
        if (which === 'lo') this.lo = Math.round(clamp(Math.min(this.hi - 5, n), 0, 100));
        else this.hi = Math.round(clamp(Math.max(this.lo + 5, n), 0, 100));
        this.sync();
        const c = at(el);
        ticks(c.x, c.y - 16, { n: 1, r: 3, len: 8, dir: -Math.PI / 2, fan: 0, life: 0.25 });
        this.emit('input', { low: this.lo, high: this.hi });
        this.emit('change', { low: this.lo, high: this.hi });
      });
    };
    bind(this.tLo, 'lo'); bind(this.tHi, 'hi');
  }

  disconnectedCallback() { super.disconnectedCallback(); this.drag = null; }

  attributeChangedCallback(name, _old, v) {
    if (!this.tLo || name === 'label') return;
    if (name === 'disabled') return;
    const n = Number(v);
    if (!Number.isFinite(n)) return;
    if (name === 'low') this.lo = Math.round(clamp(Math.min(n, this.hi - 5), 0, 100));
    if (name === 'high') this.hi = Math.round(clamp(Math.max(n, this.lo + 5), 0, 100));
    this.sync();
  }

  spray(el, which) {
    const c = at(el), s = which === 'lo' ? this.sLo : this.sHi;
    const v = Math.abs(s.v), dir = Math.sign(s.v) || 1;
    if (which === 'lo') this.peakLo = Math.abs(s.v) > Math.abs(this.peakLo) ? s.v : this.peakLo * .94;
    else this.peakHi = Math.abs(s.v) > Math.abs(this.peakHi) ? s.v : this.peakHi * .94;
    if (v > 0.35) {
      this.accLo = which === 'lo' ? this.accLo + 1 : this.accLo;
      this.accHi = which === 'hi' ? this.accHi + 1 : this.accHi;
      const acc = which === 'lo' ? this.accLo : this.accHi;
      if (acc > 2) {
        if (which === 'lo') this.accLo = 0; else this.accHi = 0;
        puff(c.x - dir * 8, c.y - 8, { size: 5.5, n: 2, vx: -dir * 28, vy: -20, life: .65 });
        if (v > 1.4) sfx('shu', c.x, c.y - 58, { size: 78, life: .55, rot: -.12, col: fx.P.line, edge: '#fff' });
      }
    }
  }

  sync() {
    this.sLo.to = this.lo; this.sHi.to = this.hi;
    if (this.lbls?.length) { this.lbls[0].textContent = `${Math.round(this.lo)}%`; this.lbls[1].textContent = `${Math.round(this.hi)}%`; }
    if (this.bLo) this.bLo.textContent = Math.round(this.lo);
    if (this.bHi) this.bHi.textContent = Math.round(this.hi);
    this.tLo?.setAttribute('aria-valuenow', String(Math.round(this.lo)));
    this.tHi?.setAttribute('aria-valuenow', String(Math.round(this.hi)));
    this.internals?.setFormValue(`${this.lo}-${this.hi}`);
    fx.wake?.(1000);
  }

  frame(dt) {
    this.t += dt;
    const a = this.sLo.step(dt), b = this.sHi.step(dt);
    const va = this.sLo.v, vb = this.sHi.v;
    this.tLo.style.left = `${a}%`; this.tHi.style.left = `${b}%`;
    this.fill.style.left = `${a}%`; this.fill.style.width = `${Math.max(0, b - a)}%`;
    const sa = 1 + Math.min(1, Math.abs(va) * .22), sb = 1 + Math.min(1, Math.abs(vb) * .22);
    this.tLo.style.transformOrigin = va > 0 ? '100% 50%' : '0 50%';
    this.tHi.style.transformOrigin = vb > 0 ? '100% 50%' : '0 50%';
    this.tLo.style.transform = `translateY(-50%) scale(${sa.toFixed(3)}, ${(1 / Math.sqrt(sa)).toFixed(3)})`;
    this.tHi.style.transform = `translateY(-50%) scale(${sb.toFixed(3)}, ${(1 / Math.sqrt(sb)).toFixed(3)})`;
    this.bLo.style.left = `${a}%`; this.bHi.style.left = `${b}%`;
    this.bLo.style.transform = `translateX(-50%) rotate(${clamp(-va * 4, -12, 12).toFixed(2)}deg)`;
    this.bHi.style.transform = `translateX(-50%) rotate(${clamp(-vb * 4, -12, 12).toFixed(2)}deg)`;
  }
}
fx.define('anime-range', SakugaRange);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
