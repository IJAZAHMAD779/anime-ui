// Sakuga Chart: a DPR-crisp area chart with a gradient fill, grid and axis labels, a draw-in reveal, and a pointer crosshair.
(() => {
function component(fx) {
const { clamp, at, kira, ticks, sfx, hollow } = fx;

class SakugaChart extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); padding: 10px 12px 8px; }
    .hd { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin-bottom: 4px; font-size: 12.5px; font-weight: 800; }
    .hd .sub { display: block; margin-top: 2px; color: var(--sk-dim); font-size: 10px; font-weight: 700; }
    .val { color: var(--sk-acc); font: italic 800 15px/1 "Avenir Next", "Nunito", system-ui, sans-serif; white-space: nowrap; }
    canvas { display: block; width: 100%; height: 132px; cursor: crosshair; }
    canvas:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; border-radius: 5px; }`;

  render() {
    this.pts = [24, 38, 31, 52, 44, 66, 58, 79, 70, 91, 84, 96];
    this.hover = -1;
    this.reveal = fx.calm ? 1 : 0;
    return `<div class="box">
      <div class="hd"><span>Render Throughput<span class="sub">fps · last 12 takes</span></span><span class="val">96 fps</span></div>
      <canvas tabindex="0" role="img" aria-label="Area chart of render throughput, peaking at 96 frames per second"></canvas>
    </div>`;
  }

  setup() {
    this.cv = this.$('canvas'); this.ctx = this.cv.getContext('2d'); this.valEl = this.$('.val'); this.box = this.$('.box');
    this.readTokens();
    this._theme = new MutationObserver(() => { this.readTokens(); this.draw(); });
    this._theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
    this._ro = new ResizeObserver(() => this.resize());
    this._ro.observe(this.cv);
    this.resize();
    fx.wake?.(1100);

    this.cv.addEventListener('pointermove', (e) => {
      const r = this.cv.getBoundingClientRect();
      this.setHover(Math.round(clamp((e.clientX - r.left) / r.width, 0, 1) * (this.pts.length - 1)));
    });
    this.cv.addEventListener('pointerleave', () => this.setHover(-1));
    this.cv.addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      let i = this.hover < 0 ? this.pts.length - 1 : this.hover;
      if (e.key === 'ArrowLeft') i = Math.max(0, i - 1);
      else if (e.key === 'ArrowRight') i = Math.min(this.pts.length - 1, i + 1);
      else i = e.key === 'Home' ? 0 : this.pts.length - 1;
      this.setHover(i);
    });
    this.cv.addEventListener('click', () => this.pick());
    this.cv.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.pick(); } });
  }

  readTokens() {
    const tok = (n, f) => fx.token(n, f, this);
    this.C = {
      acc: tok('--sk-acc', fx.P.accent),
      ink: tok('--sk-ink', fx.P.ink),
      dim: tok('--sk-dim', '#6b7280'),
      surf: tok('--sk-surf', '#f4f6fa'),
      card: tok('--sk-card', '#fff'),
      soft: tok('--sk-soft', '#b8c7e0'),
    };
  }

  resize() {
    const r = this.cv.getBoundingClientRect();
    if (!r.width) return;
    const dpr = Math.min(2.5, devicePixelRatio || 1);
    this.w = r.width; this.h = r.height;
    this.cv.width = Math.round(r.width * dpr);
    this.cv.height = Math.round(r.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.draw();
  }

  setHover(i) {
    if (i === this.hover) return;
    this.hover = i;
    this.valEl.textContent = i < 0 ? `${this.pts[this.pts.length - 1]} fps` : `${this.pts[i]} fps`;
    this.draw();
  }

  pick() {
    if (this.hover < 0) return;
    const p = this.pos(this.hover);
    kira(p.x, p.y, { r: 11, life: 0.7 });
    ticks(p.x, p.y - 10, { n: 3, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.35 });
    sfx('pon', p.x, p.y - 24, { size: 62, rot: -0.06, life: 0.5, ...hollow() });
    this.emit('select', { index: this.hover, value: this.pts[this.hover] });
  }

  pos(i) {
    const padX = 22, padY = 12;
    return {
      x: padX + (i / (this.pts.length - 1)) * (this.w - padX * 2),
      y: this.h - padY - (this.pts[i] / 110) * (this.h - padY * 2),
    };
  }

  frame(dt) {
    if (this.reveal >= 1) return;
    this.reveal = Math.min(1, this.reveal + dt * 2.4);
    this.draw();
    if (this.reveal < 1) fx.wake?.(300);
  }

  draw() {
    const g = this.ctx;
    if (!g || !this.w) return;
    const W = this.w, H = this.h, padX = 22, padY = 12, C = this.C;
    const prog = fx.calm ? 1 : Math.min(1, this.reveal);
    g.clearRect(0, 0, W, H);

    // grid + scale labels
    g.save();
    g.font = '700 9px -apple-system, "Segoe UI", system-ui, sans-serif';
    g.textAlign = 'left'; g.textBaseline = 'middle';
    for (let i = 0; i <= 3; i++) {
      const v = 110 - i * 36.6, y = padY + (i / 3) * (H - padY * 2);
      g.strokeStyle = fx.withAlpha(C.ink, i === 3 ? .16 : .07);
      g.lineWidth = 1; g.setLineDash(i === 3 ? [] : [2, 4]);
      g.beginPath(); g.moveTo(padX, y + .5); g.lineTo(W - 4, y + .5); g.stroke();
      g.setLineDash([]);
      g.fillStyle = fx.withAlpha(C.dim, .82);
      g.fillText(String(Math.round(v)), 1, y);
    }
    g.restore();

    const pts = this.pts.map((_, i) => this.pos(i));
    const line = () => {
      g.beginPath(); g.moveTo(pts[0].x, pts[0].y);
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1], mx = (a.x + b.x) / 2;
        g.bezierCurveTo(mx, a.y, mx, b.y, b.x, b.y);
      }
    };

    g.save();
    g.beginPath(); g.rect(padX - 1, 0, Math.max(0, (W - padX * 2) * prog + 2), H); g.clip();

    // area fill
    line();
    g.lineTo(pts[pts.length - 1].x, H - padY); g.lineTo(pts[0].x, H - padY); g.closePath();
    const grad = g.createLinearGradient(0, padY, 0, H - padY);
    grad.addColorStop(0, fx.withAlpha(C.acc, .34));
    grad.addColorStop(.62, fx.withAlpha(C.acc, .09));
    grad.addColorStop(1, fx.withAlpha(C.acc, 0));
    g.fillStyle = grad; g.fill();

    // line
    line();
    g.strokeStyle = C.acc; g.lineWidth = 2.6; g.lineJoin = 'round'; g.lineCap = 'round'; g.stroke();
    g.restore();

    // point dots
    pts.forEach((p, i) => {
      if (p.x > padX + (W - padX * 2) * prog) return;
      g.beginPath(); g.arc(p.x, p.y, i === this.hover ? 4.4 : 2.5, 0, Math.PI * 2);
      g.fillStyle = i === this.hover ? C.acc : C.card; g.fill();
      g.strokeStyle = i === this.hover ? C.ink : fx.withAlpha(C.acc, .9); g.lineWidth = i === this.hover ? 1.8 : 1.4; g.stroke();
    });

    if (this.hover >= 0) {
      const p = pts[this.hover];
      g.strokeStyle = fx.withAlpha(C.ink, .28); g.lineWidth = 1.2; g.setLineDash([3, 3]);
      g.beginPath(); g.moveTo(p.x, padY); g.lineTo(p.x, H - padY); g.stroke(); g.setLineDash([]);
      g.fillStyle = C.acc; g.beginPath(); g.arc(p.x, p.y, 5.2, 0, Math.PI * 2); g.fill();
      g.strokeStyle = C.card; g.lineWidth = 2; g.stroke();
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._ro?.disconnect(); this._theme?.disconnect();
  }
}
fx.define('anime-chart', SakugaChart);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
