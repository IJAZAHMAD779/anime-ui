// Sakuga Cropper: an interactive image/frame cropper with draggable crop box & slice-off slash +  on crop.
(() => {
function component(fx) {
const { clamp, at, squashy, slash, sfx, hollow } = fx;

class SakugaCropper extends fx.Base {
  static css = `
    :host { width: 100%; }
    .wrap { display: grid; gap: 10px; justify-items: center; }
    .stage { position: relative; width: 240px; height: 140px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: linear-gradient(135deg, var(--sk-surf, #f4f6fa) 0%, var(--sk-track, #d0d7e3) 50%, var(--sk-acc-soft, rgba(255, 85, 18, 0.14)) 100%); box-shadow: var(--sk-sh); overflow: hidden; user-select: none; touch-action: none; }
    .art { position: absolute; inset: 0; display: grid; place-items: center; font: italic 900 22px/1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-dim); pointer-events: none; }
    .box { position: absolute; left: 40px; top: 24px; width: 120px; height: 84px; border: 2.5px dashed var(--sk-acc); background: rgba(255,95,168,.12); cursor: move; box-shadow: 0 0 0 999px rgba(29,26,74,.22); }
    .btn { padding: 7px 16px; border: 2.5px solid var(--sk-ink); border-radius: 99px; background: var(--sk-card); font: italic 800 13px/1 "Avenir Next", "Nunito", system-ui, sans-serif; cursor: pointer; box-shadow: 3px 4px 0 var(--sk-soft); will-change: transform; }`;

  render() {
    this.cx = 40; this.cy = 24; this.cw = 120; this.ch = 84;
    return `<div class="wrap">
      <div class="stage"><div class="art">ANIME UI</div><div class="box" role="region" aria-label="Crop region"></div></div>
      <button class="btn" type="button">Crop Frame</button>
    </div>`;
  }

  setup() {
    this.st = this.$('.stage'); this.box = this.$('.box'); this.btn = this.$('.btn');
    this.sq = squashy(this.btn, { low: 0.78, wide: 0.24 });
    let drag = false, ox = 0, oy = 0;

    this.box.addEventListener('pointerdown', (e) => {
      drag = true; const r = this.box.getBoundingClientRect();
      ox = e.clientX - r.left; oy = e.clientY - r.top; this.box.setPointerCapture(e.pointerId);
    });
    this.box.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const sr = this.st.getBoundingClientRect();
      this.cx = Math.round(clamp(e.clientX - sr.left - ox, 4, sr.width - this.cw - 4));
      this.cy = Math.round(clamp(e.clientY - sr.top - oy, 4, sr.height - this.ch - 4));
      this.box.style.left = `${this.cx}px`; this.box.style.top = `${this.cy}px`;
    });
    this.box.addEventListener('pointerup', () => { drag = false; });

    this.btn.addEventListener('click', () => {
      const c = at(this.box);
      slash(c.x, c.y, { len: 90, ang: -0.55, life: 0.35, thick: 9 });
      sfx('pon', c.x, c.y - 36, { size: 68, rot: -0.08, life: 0.55, ...hollow() });
      this.emit('crop', { x: this.cx, y: this.cy, w: this.cw, h: this.ch });
    });
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-cropper', SakugaCropper);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
