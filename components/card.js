// Sakuga Card: an interactive manga-ink card that squashes on click, pops a kira glint, ticks & .
(() => {
function component(fx) {
const { at, esc, squashy, kira, ticks, puff, sfx, hollow } = fx;

class SakugaCard extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 300px; }
    .card { padding: 16px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 18px; background: var(--sk-card); box-shadow: var(--sk-sh); cursor: pointer; text-align: left; width: 100%; display: block; will-change: transform; }
    .tag { display: inline-block; padding: 2px 9px; border: 2px solid var(--sk-ink); border-radius: 999px; background: var(--sk-soft); font-size: 11.5px; font-weight: 800; margin-bottom: 8px; }
    h3 { margin: 0 0 4px; font: italic 800 17px/1.15 "Avenir Next", "Nunito", system-ui, sans-serif; }
    p { margin: 0; font-size: 13.5px; color: var(--sk-dim); line-height: 1.45; }`;

  render() {
    const tag = esc(this.getAttribute('tag') || 'Keyframe');
    const title = esc(this.getAttribute('title') || 'Impact Cut #08');
    return `<button class="card" type="button">
      <span class="tag">${tag}</span>
      <h3>${title}</h3>
      <p><slot>Two-tone cel shading with spring squash and smear frames.</slot></p>
    </button>`;
  }

  setup() {
    this.card = this.$('.card');
    this.sq = squashy(this.card, { low: 0.9, wide: 0.14 });
    this.card.addEventListener('click', () => {
      this.sq.pop.x = 1.07;
      const c = at(this.card);
      kira(c.x + c.w / 2 - 16, c.y - c.h / 2 + 14, { r: 12, life: 0.75 });
      ticks(c.x - c.w / 2 + 8, c.y - c.h / 2 + 8, { n: 3, r: 5, len: 12, dir: -2.3, fan: 0.45, life: 0.38 });
      puff(c.x, c.y + c.h / 2, { n: 4, size: 8, vx: 0, vy: 12, life: 0.48 });
      sfx('pon', c.x + c.w / 2 - 34, c.y - c.h / 2 - 14, { size: 70, rot: 0.08, life: 0.58, ...hollow() });
      this.emit('select');
    });
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-card', SakugaCard);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
