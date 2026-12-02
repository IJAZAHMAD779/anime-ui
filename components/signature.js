// Sakuga Signature: a manga-ink sketch/signature pad where clearing fires a burst of puffs & 
(() => {
function component(fx) {
const { at, squashy, puff, sfx, dotted } = fx;

class SakugaSignature extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 320px; }
    .box { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    canvas { display: block; width: 100%; height: 120px; touch-action: none; cursor: crosshair; }
    .ft { display: flex; align-items: center; justify-content: space-between; padding: 6px 12px; border-top: 1.5px solid var(--sk-track, #d0d7e3); background: var(--sk-surf, #f4f6fa); font-size: 12px; color: var(--sk-dim); font-weight: 700; }
    .clr { border: 2px solid var(--sk-ink); border-radius: 8px; background: var(--sk-card); color: var(--sk-ink); font-weight: 800; font-size: 11.5px; padding: 3px 10px; cursor: pointer; will-change: transform; }`;

  render() {
    return `<div class="box">
      <canvas width="300" height="120" aria-label="Signature pad"></canvas>
      <div class="ft"><span>Sign above</span><button class="clr" type="button">Clear</button></div>
    </div>`;
  }

  setup() {
    this.cv = this.$('canvas'); this.ctx = this.cv.getContext('2d'); this.clr = this.$('.clr');
    this.sq = squashy(this.clr, { low: 0.78, wide: 0.25 });
    let down = false, lx = 0, ly = 0;

    const pos = (e) => {
      const r = this.cv.getBoundingClientRect();
      return [(e.clientX - r.left) * (this.cv.width / r.width), (e.clientY - r.top) * (this.cv.height / r.height)];
    };

    this.cv.addEventListener('pointerdown', (e) => {
      down = true; [lx, ly] = pos(e); this.cv.setPointerCapture(e.pointerId);
    });
    this.cv.addEventListener('pointermove', (e) => {
      if (!down) return;
      const [x, y] = pos(e);
      this.ctx.strokeStyle = fx.P.ink; this.ctx.lineWidth = 3.2; this.ctx.lineCap = 'round';
      this.ctx.beginPath(); this.ctx.moveTo(lx, ly); this.ctx.lineTo(x, y); this.ctx.stroke();
      [lx, ly] = [x, y];
    });
    const end = () => { if (down) { down = false; this.emit('change'); } };
    this.cv.addEventListener('pointerup', end);
    this.cv.addEventListener('pointercancel', end);

    this.clr.addEventListener('click', () => {
      this.ctx.clearRect(0, 0, this.cv.width, this.cv.height);
      const c = at(this.cv);
      puff(c.x - 40, c.y, { n: 4, size: 9, vx: -20, vy: -10, life: 0.55 });
      puff(c.x + 40, c.y, { n: 4, size: 9, vx: 20, vy: -10, life: 0.55 });
      sfx('zuza', c.x, c.y - 26, { size: 96, rot: -0.06, life: 0.65, ...dotted() });
      this.emit('clear');
    });
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-signature', SakugaSignature);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
