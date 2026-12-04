// Sakuga Split: a draggable split-pane divider that fires speed lines on fast drags and wobbles on release.
(() => {
function component(fx) {
const { clamp, at, lines, wob } = fx;

class SakugaSplit extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 380px; }
    .box { display: flex; height: 120px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; user-select: none; }
    .pane { min-width: 0; padding: 12px; font-size: 13px; font-weight: 700; color: var(--sk-dim); overflow: hidden; display: grid; place-items: center; text-align: center; }
    @media (max-width: 400px) { .pane { padding: 8px; font-size: 12px; } }
    .left { background: var(--sk-surf, #f4f6fa); color: var(--sk-ink); }
    .bar { width: 12px; background: var(--sk-soft); border-left: 2.5px solid var(--sk-ink); border-right: 2.5px solid var(--sk-ink); cursor: col-resize; display: grid; place-items: center; flex: none; touch-action: none; }
    .grip { width: 3px; height: 26px; border-radius: 9px; background: var(--sk-ink); }`;

  render() {
    this.pct = 50;
    return `<div class="box">
      <div class="pane left" style="width:50%">Keyframes</div>
      <div class="bar" role="separator" aria-orientation="vertical" tabindex="0"><span class="grip"></span></div>
      <div class="pane right" style="flex:1">Composite</div>
    </div>`;
  }

  setup() {
    this.box = this.$('.box'); this.left = this.$('.left'); this.bar = this.$('.bar');
    let drag = false, lastX = 0;

    this.bar.addEventListener('pointerdown', (e) => { drag = true; lastX = e.clientX; this.bar.setPointerCapture(e.pointerId); });
    this.bar.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const r = this.box.getBoundingClientRect();
      this.pct = Math.round(clamp((e.clientX - r.left) / r.width, 0.2, 0.8) * 100);
      this.left.style.width = `${this.pct}%`;
      const dx = e.clientX - lastX; lastX = e.clientX;
      if (Math.abs(dx) > 6) {
        const c = at(this.bar);
        lines(c.x, c.y, { n: 3, dir: dx > 0 ? Math.PI : 0, len: 18, spread: 16, life: 0.2 });
      }
    });
    this.bar.addEventListener('pointerup', () => {
      if (!drag) return;
      drag = false;
      const c = at(this.bar);
      wob(c.x, c.y, { dir: 1, r: 8, life: 0.35 });
      this.emit('resize', { percent: this.pct });
    });
  }
}
fx.define('anime-split', SakugaSplit);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
