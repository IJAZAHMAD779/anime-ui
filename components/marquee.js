// Anime Marquee: an infinite smooth ticker that pauses on hover and pops glints on click.
(() => {
function component(fx) {
const { at, kira, sfx, hollow } = fx;

class AnimeMarquee extends fx.Base {
  static css = `
    :host { display: block; width: 100%; max-width: 100%; min-width: 0; }
    .box { width: 100%; max-width: 100%; overflow: hidden; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); padding: 10px 0; }
    .track { display: flex; gap: 12px; width: max-content; animation: mar 12s linear infinite; }
    .box:hover .track { animation-play-state: paused; }
    @keyframes mar { to { transform: translateX(-50%); } }
    @media (prefers-reduced-motion: reduce) { .track { animation: none; } }
    .chip { padding: 5px 14px; border: 2px solid var(--sk-ink); border-radius: 99px; background: var(--sk-surf, #f4f6fa); font: italic 800 12.5px/1 "Avenir Next", "Nunito", system-ui, sans-serif; cursor: pointer; white-space: nowrap; }`;

  render() {
    const items = ['Impact', 'Slash', 'Skid', 'Pop', 'Click', 'Rumble'];
    const row = items.map((t) => `<button class="chip" type="button">${t}</button>`).join('');
    return `<div class="box"><div class="track">${row}${row}</div></div>`;
  }

  setup() {
    this.$$('.chip').forEach((b) => b.addEventListener('click', () => {
      const c = at(b);
      kira(c.x, c.y - 12, { r: 10, life: 0.65 });
      sfx('pon', c.x, c.y - 24, { size: 58, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('select', { item: b.textContent });
    }));
  }
}
fx.define('anime-marquee', AnimeMarquee);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
