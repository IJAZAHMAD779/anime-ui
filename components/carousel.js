// Sakuga Carousel: a slide viewer where switching slides springs the track with speed lines & .
(() => {
function component(fx) {
const { at, esc, squashy, Spring, lines, puff, sfx, dotted } = fx;

class SakugaCarousel extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 360px; }
    .box { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    .vp { overflow: hidden; }
    .track { display: flex; will-change: transform; }
    .slide { flex: none; width: 100%; padding: 26px 20px; text-align: center; }
    .slide h4 { margin: 0 0 4px; font: italic 800 18px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .slide p { margin: 0; font-size: 13px; color: var(--sk-dim); }
    .ft { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; border-top: 1.5px solid var(--sk-track, #d0d7e3); background: var(--sk-surf, #f4f6fa); }
    .nav { width: 30px; height: 28px; border: 2px solid var(--sk-ink); border-radius: 8px; background: var(--sk-card); font-weight: 800; cursor: pointer; will-change: transform; }
    .dots { display: flex; gap: 6px; }
    .dot { width: 8px; height: 8px; border-radius: 99px; background: var(--sk-track, #d0d7e3); border: 0; padding: 0; cursor: pointer; }
    .dot.act { background: var(--sk-acc); width: 18px; }`;

  render() {
    this.slides = [
      { title: 'Cut 01 — Anticipation', desc: 'Squash flat before the launch frame.' },
      { title: 'Cut 02 — Impact', desc: 'Invert one frame and fire the burst.' },
      { title: 'Cut 03 — Follow-Through', desc: 'Smoke rings and shards drift away.' },
    ];
    this.idx = 0;
    return `<div class="box">
      <div class="vp"><div class="track">
        ${this.slides.map((s) => `<div class="slide"><h4>${esc(s.title)}</h4><p>${esc(s.desc)}</p></div>`).join('')}
      </div></div>
      <div class="ft">
        <button class="nav prev" type="button" aria-label="Previous slide">&lsaquo;</button>
        <div class="dots">${this.slides.map((_, i) => `<button class="dot${i === 0 ? ' act' : ''}" type="button" data-i="${i}" aria-label="Slide ${i + 1}"></button>`).join('')}</div>
        <button class="nav next" type="button" aria-label="Next slide">&rsaquo;</button>
      </div>
    </div>`;
  }

  setup() {
    this.track = this.$('.track'); this.dots = this.$$('.dot');
    this.prev = this.$('.prev'); this.next = this.$('.next');
    this.sqP = squashy(this.prev, { low: 0.76, wide: 0.25 });
    this.sqN = squashy(this.next, { low: 0.76, wide: 0.25 });
    this.tx = new Spring(0, 320, 22);

    this.prev.addEventListener('click', () => this.go(this.idx - 1, -1));
    this.next.addEventListener('click', () => this.go(this.idx + 1, 1));
    this.dots.forEach((d, i) => d.addEventListener('click', () => this.go(i, i > this.idx ? 1 : -1)));
  }

  go(i, dir) {
    this.idx = (i + this.slides.length) % this.slides.length;
    this.tx.to = -this.idx * 100;
    this.dots.forEach((d, j) => d.classList.toggle('act', j === this.idx));
    const c = at(this.$('.vp'));
    lines(c.x, c.y, { n: 5, dir: dir > 0 ? Math.PI : 0, len: 36, spread: 24, life: 0.25 });
    puff(c.x, c.y + c.h / 2 - 6, { n: 3, size: 7, vx: -dir * 20, vy: 8, life: 0.45 });
    sfx('zuza', c.x, c.y - c.h / 2 - 12, { size: 86, rot: -0.06, life: 0.6, ...dotted() });
    this.emit('change', { index: this.idx, title: this.slides[this.idx].title });
  }

  frame(dt) {
    this.sqP.step(dt); this.sqN.step(dt);
    this.track.style.transform = `translateX(${this.tx.step(dt).toFixed(2)}%)`;
  }
}
fx.define('anime-carousel', SakugaCarousel);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
