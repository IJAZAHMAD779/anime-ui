// Sakuga Spotlight: a cursor-tracking radial light that reveals a printed accent pattern, with a kira on click.
(() => {
function component(fx) {
const { at, kira, sfx, hollow } = fx;

class SakugaSpotlight extends fx.Base {
  static css = `
    :host-context(.dark) .card { background: #080712; }
    .card { position: relative; width: 252px; padding: 20px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 18px; background: #111418; color: #fff; box-shadow: 6px 7px 0 var(--sk-acc); overflow: hidden; cursor: crosshair; text-align: left; transition: box-shadow .18s ease; }
    .card:hover, .card:focus-visible { box-shadow: 8px 9px 0 var(--sk-acc), 0 0 0 3px var(--sk-acc-soft); }
    .card:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 4px; }
    .pattern { position: absolute; inset: 0; pointer-events: none; opacity: 0; transition: opacity .16s; background-image: radial-gradient(color-mix(in srgb, var(--sk-acc) 55%, transparent) 1.2px, transparent 1.4px), repeating-linear-gradient(115deg, transparent 0 15px, color-mix(in srgb, var(--sk-soft) 28%, transparent) 15px 17px); background-size: 11px 11px, auto; -webkit-mask: radial-gradient(circle 108px at var(--sx, 50%) var(--sy, 50%), #000 0 32%, transparent 74%); mask: radial-gradient(circle 108px at var(--sx, 50%) var(--sy, 50%), #000 0 32%, transparent 74%); }
    .spot { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(circle 96px at var(--sx, 50%) var(--sy, 50%), color-mix(in srgb, var(--sk-acc) 44%, transparent), transparent 72%); opacity: 0; transition: opacity .15s; mix-blend-mode: screen; }
    .card:hover .spot, .card:focus-visible .spot { opacity: 1; }
    .card:hover .pattern, .card:focus-visible .pattern { opacity: .85; }
    h4, p { position: relative; z-index: 1; }
    h4 { margin: 0 0 4px; font: italic 800 17px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; }
    p { margin: 0; font-size: 12.5px; line-height: 1.4; color: color-mix(in srgb, #fff 72%, var(--sk-acc)); }
    .hint { display: inline-flex; margin-top: 11px; padding: 3px 7px; border: 1.5px solid color-mix(in srgb, #fff 38%, transparent); border-radius: 99px; font: 800 9.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .07em; text-transform: uppercase; color: color-mix(in srgb, #fff 78%, transparent); position: relative; z-index: 1; }
    @media (hover: none) { .spot { display: none; } .pattern { opacity: .7; } }`;

  render() {
    return `<button class="card" type="button" aria-label="Spotlight demo card">
      <span class="pattern" aria-hidden="true"></span>
      <span class="spot" aria-hidden="true"></span>
      <h4>Spotlight reveal</h4>
      <p>Move the cursor to cast a reactive light over the printed pattern.</p>
      <span class="hint">Pointer-reactive</span>
    </button>`;
  }

  setup() {
    this.card = this.$('.card');
    this.card.addEventListener('pointermove', (e) => {
      const r = this.card.getBoundingClientRect();
      this.card.style.setProperty('--sx', `${(e.clientX - r.left).toFixed(0)}px`);
      this.card.style.setProperty('--sy', `${(e.clientY - r.top).toFixed(0)}px`);
    });
    this.card.addEventListener('pointerleave', () => {
      this.card.style.setProperty('--sx', '50%');
      this.card.style.setProperty('--sy', '50%');
    });
    this.card.addEventListener('click', () => {
      const c = at(this.card);
      kira(c.x, c.y, { r: 13, life: 0.75 });
      sfx('kachi', c.x, c.y - c.h / 2 - 14, { size: 64, rot: -0.06, life: 0.5, ...hollow() });
      this.emit('select');
    });
  }
}
fx.define('anime-spotlight', SakugaSpotlight);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
