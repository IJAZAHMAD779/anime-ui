// Anime Marquee: an infinite ticker whose speed eases to a slow stop on hover or focus, then eases back up.
(() => {
function component(fx) {
const { at, kira, sfx, hollow } = fx;

class AnimeMarquee extends fx.Base {
  static css = `
    :host { display: block; width: 100%; max-width: 100%; min-width: 0; }
    .box { position: relative; width: 100%; max-width: 100%; overflow: hidden; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); padding: 10px 0; }
    .box::before, .box::after { content: ""; position: absolute; top: 0; bottom: 0; width: 28px; z-index: 1; pointer-events: none; }
    .box::before { left: 0; background: linear-gradient(90deg, var(--sk-card), transparent); }
    .box::after { right: 0; background: linear-gradient(-90deg, var(--sk-card), transparent); }
    .track { display: flex; gap: 12px; width: max-content; will-change: transform; }
    .chip { padding: 5px 14px; border: 2px solid var(--sk-ink); border-radius: 99px; background: var(--sk-surf, #f4f6fa); color: var(--sk-ink); font: italic 800 12.5px/1 "Avenir Next", "Nunito", system-ui, sans-serif; cursor: pointer; white-space: nowrap; transition: background .14s ease, transform .14s ease; }
    .chip:hover, .chip:focus-visible { background: var(--sk-acc-soft); transform: translateY(-1px); }
    .chip:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }
    @media (prefers-reduced-motion: reduce) { .track { transform: none !important; } }`;

  render() {
    const items = ['Impact', 'Slash', 'Skid', 'Pop', 'Click', 'Rumble'];
    const row = items.map((t) => `<button class="chip" type="button">${t}</button>`).join('');
    return `<div class="box"><div class="track">${row}${row}</div></div>`;
  }

  setup() {
    this.box = this.$('.box'); this.track = this.$('.track');
    this.x = 0; this.speed = 0; this.target = Number(this.getAttribute('speed')) || 52; this.half = 0;
    this._measure = () => {
      const kids = this.track.children;
      this.half = kids.length > 6 ? kids[6].offsetLeft - kids[0].offsetLeft : this.track.scrollWidth / 2;
    };
    this._measure();
    this._ro = new ResizeObserver(this._measure);
    this._ro.observe(this.track);
    this._hover = (v) => { this.paused = v; };
    this.box.addEventListener('pointerenter', () => this._hover(true));
    this.box.addEventListener('pointerleave', () => this._hover(false));
    this.box.addEventListener('focusin', () => this._hover(true));
    this.box.addEventListener('focusout', (e) => { if (!this.box.contains(e.relatedTarget)) this._hover(false); });
    this.$$('.chip').forEach((b) => b.addEventListener('click', () => {
      const c = at(b);
      kira(c.x, c.y - 12, { r: 10, life: 0.65 });
      sfx('pon', c.x, c.y - 24, { size: 58, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('select', { item: b.textContent });
    }));
    if (fx.calm) { this.speed = 0; this.track.style.transform = 'none'; return; }
    this._last = 0;
    this._loop = (ts) => {
      const dt = Math.min(.05, this._last ? (ts - this._last) / 1000 : .016);
      this._last = ts;
      const want = this.paused ? 0 : this.target;
      // Not a hard stop: the speed eases toward its target so hover reads as a slow coast.
      this.speed += (want - this.speed) * Math.min(1, dt * 2.4);
      this.x -= this.speed * dt;
      if (this.half > 0) {
        while (this.x <= -this.half) this.x += this.half;
        while (this.x > 0) this.x -= this.half;
      }
      this.track.style.transform = `translate3d(${this.x.toFixed(2)}px,0,0)`;
      this._raf = requestAnimationFrame(this._loop);
    };
    this._raf = requestAnimationFrame(this._loop);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    cancelAnimationFrame(this._raf);
    this._ro?.disconnect();
  }
}
fx.define('anime-marquee', AnimeMarquee);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
