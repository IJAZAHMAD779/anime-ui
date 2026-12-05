// Sakuga Split: a draggable split pane with a grab handle, live percentage, keyboard control, and a double-click reset.
(() => {
function component(fx) {
const { clamp, at, lines, wob } = fx;

class SakugaSplit extends fx.Base {
  static observedAttributes = ['left-label', 'right-label', 'min', 'max', 'value'];
  static css = `
    :host { width: 100%; max-width: 420px; }
    .box { position: relative; display: flex; height: 132px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; user-select: none; }
    .box.smooth .left { transition: width .18s cubic-bezier(.34,1.3,.64,1); }
    .pane { min-width: 0; padding: 12px; font: 700 12.5px/1.3 -apple-system, "Segoe UI", system-ui, sans-serif; color: var(--sk-dim); overflow: hidden; display: grid; place-items: center; text-align: center; }
    .pane span { display: inline-flex; flex-direction: column; gap: 4px; align-items: center; }
    .pane b { color: var(--sk-ink); font: italic 800 14px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .left { width: 50%; flex: none; background: linear-gradient(145deg, var(--sk-surf, #f4f6fa), color-mix(in srgb, var(--sk-acc-soft) 48%, var(--sk-card))); color: var(--sk-ink); border-right: 0; }
    .right { flex: 1; background: repeating-linear-gradient(-45deg, transparent 0 9px, color-mix(in srgb, var(--sk-soft) 22%, transparent) 9px 11px); }
    .bar { position: relative; width: 14px; flex: none; background: var(--sk-soft); border-left: 2.5px solid var(--sk-ink); border-right: 2.5px solid var(--sk-ink); cursor: col-resize; display: grid; place-items: center; touch-action: none; z-index: 2; transition: background .16s ease; }
    .bar:hover, .bar:focus-visible { background: var(--sk-acc); }
    .bar:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }
    .grip { width: 4px; height: 30px; border-radius: 9px; background: var(--sk-ink); box-shadow: 0 -8px 0 var(--sk-ink), 0 8px 0 var(--sk-ink); }
    .pct { position: absolute; top: 7px; left: 50%; transform: translateX(-50%); padding: 2px 5px; border: 1.5px solid var(--sk-ink); border-radius: 5px; background: var(--sk-card); font: 800 9px/1 -apple-system, "Segoe UI", system-ui, sans-serif; color: var(--sk-ink); white-space: nowrap; opacity: 0; transition: opacity .15s ease; pointer-events: none; }
    .bar:hover .pct, .bar:focus-visible .pct { opacity: 1; }
    @media (max-width: 400px) { .pane { padding: 8px; font-size: 11.5px; } .box { height: 120px; } }`;

  get pct() { return this._pct ?? 50; }

  render() {
    this._pct = clamp(Number(this.getAttribute('value')) || 50, 20, 80);
    const l = this.getAttribute('left-label') || 'Keyframes';
    const r = this.getAttribute('right-label') || 'Composite';
    return `<div class="box">
      <div class="pane left" style="width:${this._pct}%"><span><b>${l}</b>A · 1/24</span></div>
      <div class="bar" role="separator" aria-label="Resize panes" aria-orientation="vertical" aria-valuemin="20" aria-valuemax="80" aria-valuenow="${Math.round(this._pct)}" tabindex="0"><span class="pct">${Math.round(this._pct)}%</span><span class="grip"></span></div>
      <div class="pane right"><span><b>${r}</b>B · 1/24</span></div>
    </div>`;
  }

  setup() {
    this.box = this.$('.box'); this.left = this.$('.left'); this.bar = this.$('.bar'); this.pctEl = this.$('.pct');
    let drag = false, lastX = 0;

    const apply = (pct, announce) => {
      this._pct = Math.round(clamp(pct, 20, 80));
      this.left.style.width = `${this._pct}%`;
      this.bar.setAttribute('aria-valuenow', String(this._pct));
      this.pctEl.textContent = `${this._pct}%`;
      if (announce) this.emit('resize', { percent: this._pct });
    };

    this.bar.addEventListener('pointerdown', (e) => {
      drag = true; lastX = e.clientX; this.box.classList.remove('smooth');
      this.bar.setPointerCapture(e.pointerId);
      e.preventDefault();
    });
    this.bar.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const r = this.box.getBoundingClientRect();
      apply(((e.clientX - r.left) / r.width) * 100);
      const dx = e.clientX - lastX; lastX = e.clientX;
      if (Math.abs(dx) > 6) {
        const c = at(this.bar);
        lines(c.x, c.y, { n: 3, dir: dx > 0 ? Math.PI : 0, len: 18, spread: 16, life: 0.2 });
      }
    });
    const end = () => {
      if (!drag) return;
      drag = false;
      const c = at(this.bar);
      wob(c.x, c.y, { dir: 1, r: 8, life: 0.35 });
      this.emit('resize', { percent: this._pct });
    };
    this.bar.addEventListener('pointerup', end);
    this.bar.addEventListener('pointercancel', end);

    this.bar.addEventListener('keydown', (e) => {
      let n = this._pct;
      const step = e.shiftKey ? 10 : 2;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') n -= step;
      else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') n += step;
      else if (e.key === 'Home') n = 20;
      else if (e.key === 'End') n = 80;
      else return;
      e.preventDefault();
      this.box.classList.add('smooth');
      apply(n, true);
    });
    this.bar.addEventListener('dblclick', () => { this.box.classList.add('smooth'); apply(50, true); });
  }

  attributeChangedCallback(name, _old, v) {
    if (!this.left) return;
    if (name === 'left-label') { const b = this.left.querySelector('b'); if (b) b.textContent = v || 'Keyframes'; }
    if (name === 'right-label') { const b = this.$('.right b'); if (b) b.textContent = v || 'Composite'; }
    if (name === 'value') { const n = Number(v); if (Number.isFinite(n)) { this.box.classList.add('smooth'); this.left.style.width = `${Math.round(clamp(n, 20, 80))}%`; } }
  }
}
fx.define('anime-split', SakugaSplit);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
