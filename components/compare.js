// Sakuga Compare: a before/after drag slider with scene-like layers, labels, a percent bubble, keyboard control, and a double-click reset.
(() => {
function component(fx) {
const { clamp, at, esc, icon, lines, sfx, hollow } = fx;

class SakugaCompare extends fx.Base {
  static observedAttributes = ['before-label', 'after-label', 'value'];
  static css = `
    :host { width: 100%; }
    .box { position: relative; height: 160px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; user-select: none; touch-action: none; }
    .layer { position: absolute; inset: 0; display: grid; place-items: center; font: italic 800 18px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .layer::after { content: ""; position: absolute; inset: 0; pointer-events: none; }
    .before { background: repeating-linear-gradient(0deg, transparent 0 21px, color-mix(in srgb, var(--sk-ink) 8%, transparent) 21px 22px), repeating-linear-gradient(90deg, transparent 0 21px, color-mix(in srgb, var(--sk-ink) 8%, transparent) 21px 22px), var(--sk-surf, #f4f6fa); color: var(--sk-dim); }
    .before::after { background: radial-gradient(circle at 68% 30%, transparent 0 28px, color-mix(in srgb, var(--sk-ink) 18%, transparent) 29px 31px, transparent 32px); opacity: .55; }
    .after { background: radial-gradient(circle at 72% 28%, var(--sk-acc) 0 28px, transparent 29px), linear-gradient(135deg, var(--sk-acc-soft) 0%, color-mix(in srgb, var(--sk-soft) 68%, var(--sk-card)) 100%); color: var(--sk-ink); clip-path: inset(0 0 0 50%); }
    .after::after { background: repeating-linear-gradient(-12deg, color-mix(in srgb, var(--sk-ink) 10%, transparent) 0 2px, transparent 2px 14px); opacity: .45; }
    .tag { position: absolute; top: 9px; z-index: 3; padding: 3px 7px; border: 1.8px solid var(--sk-ink); border-radius: 5px; background: var(--sk-card); font: 800 9px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .08em; text-transform: uppercase; color: var(--sk-ink); }
    .tag.l { left: 9px; } .tag.r { right: 9px; background: var(--sk-acc); color: #fff; border-color: var(--sk-acc); }
    .before .cap { position: absolute; left: 14px; bottom: 13px; }
    .after .cap { position: absolute; right: 14px; bottom: 13px; }
    .cap { position: relative; z-index: 1; margin-top: 24px; padding: 4px 9px; border-radius: 7px; background: color-mix(in srgb, var(--sk-card) 78%, transparent); font-size: 12px; }
    .bar { position: absolute; top: 0; bottom: 0; left: 50%; width: 3px; background: var(--sk-ink); cursor: ew-resize; transform: translateX(-50%); z-index: 4; touch-action: none; }
    .bar::before { content: ""; position: absolute; inset: 0 -12px; }
    .bar:focus-visible { outline: 0; }
    .bar:focus-visible .knob { outline: 2.5px solid var(--sk-acc); outline-offset: 3px; }
    .knob { position: absolute; top: 50%; left: 50%; width: 32px; height: 32px; border: 2.5px solid var(--sk-ink); border-radius: 99px; background: var(--sk-acc); color: #fff; display: grid; place-items: center; transform: translate(-50%, -50%); box-shadow: 2px 2px 0 var(--sk-soft); }
    .knob .sk-ico { width: 16px; height: 16px; }
    .pct { position: absolute; bottom: calc(50% + 26px); left: 50%; transform: translateX(-50%); min-width: 34px; padding: 2px 4px; border: 1.8px solid var(--sk-ink); border-radius: 5px; background: var(--sk-card); color: var(--sk-ink); font: 800 9.5px/1.1 -apple-system, "Segoe UI", system-ui, sans-serif; text-align: center; white-space: nowrap; }`;

  render() {
    this.pct = Math.round(clamp(Number(this.getAttribute('value')) || 50, 5, 95));
    const before = this.getAttribute('before-label') || 'Rough sketch';
    const after = this.getAttribute('after-label') || 'Anime composite';
    return `<div class="box">
      <span class="tag l">Before</span><span class="tag r">After</span>
      <div class="layer before"><span class="cap">${esc(before)}</span></div>
      <div class="layer after"><span class="cap">${esc(after)}</span></div>
      <div class="bar" role="slider" aria-label="Compare before and after" aria-orientation="horizontal" aria-valuemin="5" aria-valuemax="95" aria-valuenow="${this.pct}" tabindex="0">
        <span class="pct">${this.pct}%</span><span class="knob">${icon('grip', 16)}</span>
      </div>
    </div>`;
  }

  setup() {
    this.box = this.$('.box'); this.after = this.$('.after'); this.bar = this.$('.bar'); this.pctEl = this.$('.pct');
    let drag = false;
    const set = (pct) => {
      this.pct = Math.round(clamp(pct, 5, 95));
      this.after.style.clipPath = `inset(0 0 0 ${this.pct}%)`;
      this.bar.style.left = `${this.pct}%`;
      this.pctEl.textContent = `${this.pct}%`;
      this.bar.setAttribute('aria-valuenow', String(this.pct));
    };
    set(this.pct);
    this.box.addEventListener('pointerdown', (e) => {
      drag = true; this.box.setPointerCapture(e.pointerId);
      const r = this.box.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 100);
      e.preventDefault();
    });
    this.box.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const r = this.box.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 100);
      if (Math.abs(e.movementX) > 6) {
        const c = at(this.bar);
        lines(c.x, c.y, { n: 3, dir: e.movementX > 0 ? Math.PI : 0, len: 22, spread: 26, life: 0.22 });
      }
    });
    const end = () => {
      if (!drag) return;
      drag = false;
      const c = at(this.bar);
      sfx('pon', c.x, c.y - 36, { size: 62, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('change', { percent: this.pct });
    };
    this.box.addEventListener('pointerup', end);
    this.box.addEventListener('pointercancel', end);
    this.bar.addEventListener('keydown', (e) => {
      let n = this.pct;
      const step = e.shiftKey ? 10 : 2;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') n -= step;
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') n += step;
      else if (e.key === 'Home') n = 5;
      else if (e.key === 'End') n = 95;
      else return;
      e.preventDefault();
      set(n);
      this.emit('change', { percent: this.pct });
    });
    this.box.addEventListener('dblclick', () => { set(50); this.emit('change', { percent: 50 }); });
  }

  attributeChangedCallback(name, _old, v) {
    if (!this.bar) return;
    if (name === 'before-label') { const el = this.$('.before .cap'); if (el) el.textContent = v || 'Rough sketch'; }
    if (name === 'after-label') { const el = this.$('.after .cap'); if (el) el.textContent = v || 'Anime composite'; }
    if (name === 'value') { const n = Number(v); if (Number.isFinite(n)) { const p = Math.round(clamp(n, 5, 95)); this.pct = p; this.after.style.clipPath = `inset(0 0 0 ${p}%)`; this.bar.style.left = `${p}%`; this.pctEl.textContent = `${p}%`; this.bar.setAttribute('aria-valuenow', String(p)); } }
  }
}
fx.define('anime-compare', SakugaCompare);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
