// Sakuga Candlestick: a financial OHLC candlestick chart with hover readout & kira glints on bullish candles.
(() => {
function component(fx) {
const { clamp, at, kira, sfx, hollow } = fx;

class SakugaCandlestick extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); padding: 10px 12px; }
    .hd { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; font-size: 12px; font-weight: 800; }
    .ohlc { color: var(--sk-dim); font-family: ui-monospace, monospace; font-size: 11.5px; }
    canvas { display: block; width: 100%; height: 120px; cursor: crosshair; }`;

  render() {
    this.candles = [
      { o: 42, h: 55, l: 38, c: 52 },
      { o: 52, h: 60, l: 46, c: 48 },
      { o: 48, h: 72, l: 47, c: 70 },
      { o: 70, h: 78, l: 60, c: 63 },
      { o: 63, h: 86, l: 61, c: 84 },
      { o: 84, h: 94, l: 76, c: 91 },
      { o: 91, h: 95, l: 74, c: 79 },
    ];
    this.hover = -1;
    return `<div class="box">
      <div class="hd"><span>SKG / USD</span><span class="ohlc">Hover candle</span></div>
      <canvas width="320" height="120" aria-label="Candlestick chart"></canvas>
    </div>`;
  }

  setup() {
    this.cv = this.$('canvas'); this.ctx = this.cv.getContext('2d'); this.ohlc = this.$('.ohlc');
    this.draw();

    this.cv.addEventListener('pointermove', (e) => {
      const r = this.cv.getBoundingClientRect();
      const idx = Math.min(this.candles.length - 1, Math.max(0, Math.floor(clamp((e.clientX - r.left) / r.width, 0, 0.999) * this.candles.length)));
      if (idx !== this.hover) {
        this.hover = idx;
        const k = this.candles[idx];
        this.ohlc.textContent = `O:${k.o} H:${k.h} L:${k.l} C:${k.c}`;
        this.draw();
      }
    });
    this.cv.addEventListener('pointerleave', () => { this.hover = -1; this.ohlc.textContent = 'Hover candle'; this.draw(); });
    this.cv.addEventListener('click', () => {
      if (this.hover < 0) return;
      const c = at(this.cv);
      const px = c.x - c.w / 2 + ((this.hover + 0.5) / this.candles.length) * c.w;
      kira(px, c.y - 16, { r: 10, life: 0.65 });
      sfx('kachi', px, c.y - 34, { size: 58, rot: -0.06, life: 0.45, ...hollow() });
      this.emit('select', this.candles[this.hover]);
    });
  }

  draw() {
    const g = this.ctx, W = this.cv.width, H = this.cv.height, pad = 10;
    g.clearRect(0, 0, W, H);
    const y = (v) => H - pad - ((v - 30) / 70) * (H - pad * 2);
    const step = W / this.candles.length;

    this.candles.forEach((k, i) => {
      const cx = (i + 0.5) * step, bull = k.c >= k.o;
      if (i === this.hover) {
        g.fillStyle = getComputedStyle(this).getPropertyValue('--sk-surf').trim() || '#f4f6fa';
        g.fillRect(i * step + 2, 0, step - 4, H);
      }
      g.strokeStyle = fx.P.ink; g.lineWidth = 2;
      g.beginPath(); g.moveTo(cx, y(k.h)); g.lineTo(cx, y(k.l)); g.stroke();
      const top = y(Math.max(k.o, k.c)), bot = y(Math.min(k.o, k.c));
      g.fillStyle = bull ? fx.P.accent : fx.P.accent;
      g.fillRect(cx - 8, top, 16, Math.max(4, bot - top));
      g.strokeRect(cx - 8, top, 16, Math.max(4, bot - top));
    });
  }
}
fx.define('anime-candlestick', SakugaCandlestick);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
