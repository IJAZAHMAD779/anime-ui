// Sakuga Bento: an asymmetric multi-span Bento grid showcase with spring-hover tiles & click impacts.
(() => {
function component(fx) {
const { at, kira, ticks, sfx, hollow } = fx;

class SakugaBento extends fx.Base {
  static css = `
    :host { width: 100%; }
    .bento { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
    .tile { padding: 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 16px; background: var(--sk-card); box-shadow: 4px 5px 0 var(--sk-soft); text-align: left; cursor: pointer; transition: transform .16s cubic-bezier(.34,1.56,.64,1); }
    .tile:hover { transform: translateY(-3px); }
    .tile.span2 { grid-column: span 2; background: var(--sk-surf, #f4f6fa); }
    .tile.acc { background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); }
    .tile h4 { margin: 0 0 3px; font: italic 800 14.5px/1.15 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .tile p { margin: 0; font-size: 12px; color: var(--sk-dim); }
    @media (max-width: 520px) { .bento { grid-template-columns: 1fr; } .tile.span2 { grid-column: auto; } }`;

  render() {
    return `<div class="bento">
      <button class="tile span2" type="button" data-n="Springs"><h4>Harmonic Springs</h4><p>Velocity-driven squash &amp; stretch.</p></button>
      <button class="tile acc" type="button" data-n="Canvas"><h4>1 Canvas</h4><p>Zero DOM bloat.</p></button>
      <button class="tile" type="button" data-n="SFX"><h4>Manga SFX</h4><p>Traced vector paths.</p></button>
      <button class="tile span2" type="button" data-n="A11y"><h4>Accessible</h4><p>Keyboard, ARIA &amp; reduced motion.</p></button>
    </div>`;
  }

  setup() {
    this.$$('.tile').forEach((t) => t.addEventListener('click', () => {
      const c = at(t);
      kira(c.x + c.w / 2 - 14, c.y - c.h / 2 + 12, { r: 10, life: 0.65 });
      ticks(c.x - c.w / 2, c.y, { n: 2, r: 4, len: 9, dir: Math.PI, fan: 0.45, life: 0.32 });
      sfx('pon', c.x, c.y - c.h / 2 - 12, { size: 62, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('select', { tile: t.dataset.n });
    }));
  }
}
fx.define('anime-bento', SakugaBento);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
