// Sakuga Chart: an interactive area/line chart with pointer crosshair, hover readout & peak 
(() => {
function component(fx) {
const { clamp, at, kira, ticks, sfx, hollow } = fx;

class SakugaChart extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); padding: 10px 12px; }
    .hd { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; font-size: 12.5px; font-weight: 800; }
    .val { color: var(--sk-acc); font: italic 800 14px/1 "Avenir Next", "Nunito", system-ui, sans-serif; }
    canvas { display: block; width: 100%; height: 120px; cursor: crosshair; }`;

  render() {
    this.pts = [24, 42, 35, 68, 54, 88, 72, 96];
    this.hover = -1;
    return `<div class="box">
      <div class="hd"><span>Render Throughput</span><span class="val">96 fps</span></div>
      <canvas width="320" height="120" aria-label="Area chart"></canvas>
    </div>`;
  }

  setup() {
    this.cv = this.$('canvas'); this.ctx = this.cv.getContext('2d'); this.valEl = this.$('.val');
    this.draw();

    this.cv.addEventListener('pointermove', (e) => {
      const r = this.cv.getBoundingClientRect();
      const idx = Math.round(clamp((e.clientX - r.left) / r.width, 0, 1) * (this.pts.length - 1));
      if (idx !== this.hover) {
        this.hover = idx;
        this.valEl.textContent = `${this.pts[idx]} fps`;
        this.draw();
      }
    });
    this.cv.addEventListener('pointerleave', () => { this.hover = -1; this.valEl.textContent = '96 fps'; this.draw(); });
    this.cv.addEventListener('click', () => {
      if (this.hover < 0) return;
      const c = at(this.cv);
      const px = c.x - c.w / 2 + (this.hover / (this.pts.length - 1)) * c.w;
      const py = c.y + c.h / 2 - (this.pts[this.hover] / 110) * c.h;
      kira(px, py, { r: 11, life: 0.7 });
      ticks(px, py - 10, { n: 3, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.35 });
      sfx('pon', px, py - 24, { size: 62, rot: -0.06, life: 0.5, ...hollow() });
      this.emit('select', { index: this.hover, value: this.pts[this.hover] });
    });
  }

  draw() {
    const g = this.ctx, W = this.cv.width, H = this.cv.height, pad = 12;
    g.clearRect(0, 0, W, H);
    const xs = (i) => pad + (i / (this.pts.length - 1)) * (W - pad * 2);
    const ys = (v) => H - pad - (v / 110) * (H - pad * 2);

    g.beginPath();
    this.pts.forEach((v, i) => g[i ? 'lineTo' : 'moveTo'](xs(i), ys(v)));
    g.lineTo(xs(this.pts.length - 1), H - pad); g.lineTo(xs(0), H - pad); g.closePath();
    const surf2 = getComputedStyle(this).getPropertyValue('--sk-surf-2').trim() || '#eaeef5';
    g.fillStyle = surf2; g.fill();

    g.beginPath();
    this.pts.forEach((v, i) => g[i ? 'lineTo' : 'moveTo'](xs(i), ys(v)));
    g.strokeStyle = fx.P.ink; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke();

    if (this.hover >= 0) {
      const hx = xs(this.hover), hy = ys(this.pts[this.hover]);
      g.strokeStyle = fx.P.accent; g.lineWidth = 2; g.setLineDash([4, 4]);
      g.beginPath(); g.moveTo(hx, pad); g.lineTo(hx, H - pad); g.stroke(); g.setLineDash([]);
      g.beginPath(); g.arc(hx, hy, 5.5, 0, Math.PI * 2); g.fillStyle = fx.P.accent; g.fill();
      g.strokeStyle = fx.P.ink; g.lineWidth = 2; g.stroke();
    }
  }
}
fx.define('anime-chart', SakugaChart);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
