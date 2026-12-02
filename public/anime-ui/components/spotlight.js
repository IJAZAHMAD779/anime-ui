// Sakuga Spotlight: a cursor-tracking radial spotlight card revealing a hidden manga pattern + kira on click.
(() => {
function component(fx) {
const { at, kira, sfx, hollow } = fx;

class SakugaSpotlight extends fx.Base {
  static css = `
    .card { position: relative; width: 250px; padding: 20px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 18px; background: var(--sk-ink, #111418); color: #fff; box-shadow: 6px 7px 0 var(--sk-acc); overflow: hidden; cursor: pointer; text-align: left; }
    .spot { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(circle 80px at var(--sx, 50%) var(--sy, 50%), rgba(255,95,168,.38), transparent 70%); opacity: 0; transition: opacity .15s; }
    .card:hover .spot { opacity: 1; }
    h4 { margin: 0 0 4px; font: italic 800 17px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; position: relative; }
    p { margin: 0; font-size: 12.5px; color: var(--sk-track, #d0d7e3); position: relative; }`;

  render() {
    return `<button class="card" type="button">
      <span class="spot"></span>
      <h4>Spotlight Reveal</h4>
      <p>Move cursor across to cast a reactive radial light.</p>
    </button>`;
  }

  setup() {
    this.card = this.$('.card');
    this.card.addEventListener('pointermove', (e) => {
      const r = this.card.getBoundingClientRect();
      this.card.style.setProperty('--sx', `${(e.clientX - r.left).toFixed(0)}px`);
      this.card.style.setProperty('--sy', `${(e.clientY - r.top).toFixed(0)}px`);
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
