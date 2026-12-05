// Sakuga Candlestick: a DPR-crisp OHLC chart with distinct bull/bear bodies, price grid, hover band, and a draw-in reveal.
(() => {
function component(fx) {
const { clamp, at, kira, sfx, hollow } = fx;

class SakugaCandlestick extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); padding: 10px 12px 8px; }
    .hd { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; margin-bottom: 4px; font-size: 12px; font-weight: 800; }
    .ohlc { color: var(--sk-dim); font-family: ui-monospace, "SFMono-Regular", Menlo, monospace; font-size: 10.5px; text-align: right; white-space: nowrap; }
    .ohlc b { color: var(--sk-ink); }
    canvas { display: block; width: 100%; height: 132px; cursor: crosshair; }
    canvas:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; border-radius: 5px; }`;

  render() {
    this.candles = [
      { o: 42, h: 55, l: 38, c: 52 },
      { o: 52, h: 60, l: 46, c: 48 },
      { o: 48, h: 72, l: 47, c: 70 },
      { o: 70, h: 78, l: 60, c: 63 },
      { o: 63, h: 86, l: 61, c: 84 },
      { o: 84, h: 94, l: 76, c: 91 },
      { o: 91, h: 95, l: 74, c: 79 },
      { o: 79, h: 88, l: 76, c: 86 },
      { o: 86, h: 99, l: 82, c: 95 },
    ];
    this.hover = -1;
    this.reveal = fx.calm ? 1 : 0;
    return `<div class="box">
      <div class="hd"><span>SKG / USD</span><span class="ohlc">O <b>42</b> H <b>55</b> L <b>38</b> C <b>52</b></span></div>
      <canvas tabindex="0" role="img" aria-label="Candlestick chart for SKG against USD"></canvas>
    </div>`;
  }

  setup() {
    this.cv = this.$('canvas'); this.ctx = this.cv.getContext('2d'); this.ohlc = this.$('.ohlc');
    this.readTokens();
    this._theme = new MutationObserver(() => { this.readTokens(); this.draw(); });
    this._theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
    this._ro = new ResizeObserver(() => this.resize());
    this._ro.observe(this.cv);
    this.resize();
    fx.wake?.(900);

    this.cv.addEventListener('pointermove', (e) => {
      const r = this.cv.getBoundingClientRect();
      this.setHover(Math.min(this.candles.length - 1, Math.max(0, Math.floor(clamp((e.clientX - r.left) / r.width, 0, .999) * this.candles.length))));
    });
    this.cv.addEventListener('pointerleave', () => this.setHover(-1));
    this.cv.addEventListener('keydown', (e) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
      e.preventDefault();
      let i = this.hover < 0 ? this.candles.length - 1 : this.hover;
      if (e.key === 'ArrowLeft') i = Math.max(0, i - 1);
      else if (e.key === 'ArrowRight') i = Math.min(this.candles.length - 1, i + 1);
      else i = e.key === 'Home' ? 0 : this.candles.length - 1;
      this.setHover(i);
    });
    this.cv.addEventListener('click', () => this.pick());
    this.cv.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.pick(); } });
  }

  readTokens() {
    const tok = (n, f) => fx.token(n, f, this);
    this.C = { acc: tok('--sk-acc', fx.P.accent), ink: tok('--sk-ink', fx.P.ink), dim: tok('--sk-dim', '#6b7280'), track: tok('--sk-track', '#d0d7e3'), card: tok('--sk-card', '#fff'), soft: tok('--sk-soft', '#b8c7e0') };
  }

  resize() {
    const r = this.cv.getBoundingClientRect();
    if (!r.width) return;
    const dpr = Math.min(2.5, devicePixelRatio || 1);
    this.w = r.width; this.h = r.height;
    this.cv.width = Math.round(r.width * dpr); this.cv.height = Math.round(r.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.draw();
  }

  setHover(i) {
    if (i === this.hover) return;
    this.hover = i;
    const k = this.candles[i];
    this.ohlc.innerHTML = k ? `O <b>${k.o}</b> H <b>${k.h}</b> L <b>${k.l}</b> C <b>${k.c}</b>` : 'O <b>42</b> H <b>55</b> L <b>38</b> C <b>52</b>';
    this.draw();
  }

  pick() {
    if (this.hover < 0) return;
    const p = this.pos(this.hover);
    kira(p.x, p.y, { r: 10, life: 0.65 });
    sfx('kachi', p.x, p.y - 18, { size: 58, rot: -0.06, life: 0.45, ...hollow() });
    this.emit('select', this.candles[this.hover]);
  }

  pos(i) {
    const padX = 20, padY = 10, step = (this.w - padX - 6) / this.candles.length;
    const k = this.candles[i];
    return { x: padX + (i + .5) * step, y: this.h - padY - ((k.c - 30) / 72) * (this.h - padY * 2) };
  }

  frame(dt) {
    if (this.reveal >= 1) return;
    this.reveal = Math.min(1, this.reveal + dt * 2.6);
    this.draw();
    if (this.reveal < 1) fx.wake?.(300);
  }

  draw() {
    const g = this.ctx;
    if (!g || !this.w) return;
    const W = this.w, H = this.h, padX = 20, padY = 10, C = this.C, prog = fx.calm ? 1 : Math.min(1, this.reveal);
    const y = (v) => H - padY - ((v - 30) / 72) * (H - padY * 2);
    const step = (W - padX - 6) / this.candles.length;
    g.clearRect(0, 0, W, H);

    g.save();
    g.font = '700 9px -apple-system, "Segoe UI", system-ui, sans-serif'; g.textBaseline = 'middle';
    for (let i = 0; i <= 3; i++) {
      const v = 100 - i * 23.3, yy = y(v);
      g.strokeStyle = fx.withAlpha(C.ink, i === 3 ? .15 : .07); g.lineWidth = 1; g.setLineDash(i === 3 ? [] : [2, 4]);
      g.beginPath(); g.moveTo(padX, yy + .5); g.lineTo(W - 4, yy + .5); g.stroke(); g.setLineDash([]);
      g.fillStyle = fx.withAlpha(C.dim, .8); g.fillText(String(Math.round(v)), 1, yy);
    }
    g.restore();

    g.save();
    g.beginPath(); g.rect(padX - 1, 0, Math.max(0, (W - padX - 6) * prog + 5), H); g.clip();
    this.candles.forEach((k, i) => {
      const cx = Math.round(padX + (i + .5) * step) + .5, bull = k.c >= k.o;
      if (i === this.hover) { g.fillStyle = fx.withAlpha(C.acc, .09); g.fillRect(padX + i * step, 0, step, H); }
      // wick
      g.strokeStyle = bull ? fx.withAlpha(C.acc, .9) : fx.withAlpha(C.soft, 1);
      g.lineWidth = 1.6; g.beginPath(); g.moveTo(cx, y(k.h)); g.lineTo(cx, y(k.l)); g.stroke();
      // body
      const top = y(Math.max(k.o, k.c)), bot = y(Math.min(k.o, k.c));
      const bh = Math.max(3, bot - top), bw = Math.max(4, Math.min(15, step * .64));
      g.fillStyle = bull ? C.acc : C.card;
      g.strokeStyle = bull ? fx.withAlpha(C.ink, .85) : C.soft;
      g.lineWidth = 1.5;
      g.fillRect(Math.round(cx - bw / 2), Math.round(top), Math.round(bw), Math.round(bh));
      g.strokeRect(Math.round(cx - bw / 2) + .5, Math.round(top) + .5, Math.round(bw) - 1, Math.round(bh) - 1);
    });
    g.restore();

    if (this.hover >= 0) {
      const p = this.pos(this.hover);
      g.strokeStyle = fx.withAlpha(C.ink, .25); g.lineWidth = 1.2; g.setLineDash([3, 3]);
      g.beginPath(); g.moveTo(p.x, padY); g.lineTo(p.x, H - padY); g.stroke(); g.setLineDash([]);
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._ro?.disconnect(); this._theme?.disconnect();
  }
}
fx.define('anime-candlestick', SakugaCandlestick);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
