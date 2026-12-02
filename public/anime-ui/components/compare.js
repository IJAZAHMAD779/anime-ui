// Sakuga Compare: a before/after drag slider comparing two views with speed lines on fast drags &  on release.
(() => {
function component(fx) {
const { clamp, at, lines, sfx, hollow } = fx;

class SakugaCompare extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { position: relative; height: 140px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; user-select: none; touch-action: none; }
    .layer { position: absolute; inset: 0; display: grid; place-items: center; font: italic 800 20px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .before { background: var(--sk-surf, #f4f6fa); color: var(--sk-dim); }
    .after { background: linear-gradient(135deg, var(--sk-acc-soft, rgba(255, 85, 18, 0.14)) 0%, var(--sk-track, #d0d7e3) 100%); color: var(--sk-ink); clip-path: inset(0 50% 0 0); }
    .bar { position: absolute; top: 0; bottom: 0; left: 50%; width: 4px; background: var(--sk-ink); cursor: ew-resize; transform: translateX(-50%); }
    .knob { position: absolute; top: 50%; left: 50%; width: 28px; height: 28px; border: 2.5px solid var(--sk-ink); border-radius: 99px; background: var(--sk-acc); color: #fff; font-size: 12px; font-weight: 900; display: grid; place-items: center; transform: translate(-50%, -50%); }`;

  render() {
    this.pct = 50;
    return `<div class="box">
      <div class="layer before">Rough Sketch</div>
      <div class="layer after">Anime Composite</div>
      <div class="bar" role="slider" aria-label="Compare slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" tabindex="0">
        <div class="knob">&harr;</div>
      </div>
    </div>`;
  }

  setup() {
    this.box = this.$('.box'); this.after = this.$('.after'); this.bar = this.$('.bar');
    let drag = false;
    const set = (pct) => {
      this.pct = Math.round(clamp(pct, 5, 95));
      this.after.style.clipPath = `inset(0 ${100 - this.pct}% 0 0)`;
      this.bar.style.left = `${this.pct}%`;
      this.bar.setAttribute('aria-valuenow', String(this.pct));
    };
    this.box.addEventListener('pointerdown', (e) => { drag = true; this.box.setPointerCapture(e.pointerId); });
    this.box.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const r = this.box.getBoundingClientRect();
      set(((e.clientX - r.left) / r.width) * 100);
      if (Math.abs(e.movementX) > 6) {
        const c = at(this.bar);
        lines(c.x, c.y, { n: 3, dir: e.movementX > 0 ? Math.PI : 0, len: 22, spread: 26, life: 0.22 });
      }
    });
    this.box.addEventListener('pointerup', () => {
      if (!drag) return;
      drag = false;
      const c = at(this.bar);
      sfx('pon', c.x, c.y - 36, { size: 62, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('change', { percent: this.pct });
    });
  }
}
fx.define('anime-compare', SakugaCompare);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
