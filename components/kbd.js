// Sakuga Kbd: an interactive 3D keycap that squashes down on click or real keyboard press, kicking up dust & .
(() => {
function component(fx) {
const { at, esc, squashy, puff, ticks, sfx, hollow } = fx;

class SakugaKbd extends fx.Base {
  static css = `
    .key { display: inline-flex; align-items: center; justify-content: center; min-width: 38px; height: 36px; padding: 0 11px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 10px; background: var(--sk-card); color: var(--sk-ink); font: italic 800 13.5px/1 "Avenir Next", "Nunito", system-ui, sans-serif; box-shadow: 0 5px 0 var(--sk-ink); cursor: pointer; user-select: none; will-change: transform; }
    .key:active, .key.down { transform: translateY(3px); box-shadow: 0 2px 0 var(--sk-ink); }`;

  render() {
    const label = esc(this.getAttribute('key') || this.textContent.trim() || 'Space');
    return `<button class="key" type="button">${label}</button>`;
  }

  setup() {
    this.k = this.$('.key');
    this.sq = squashy(this.k, { low: 0.8, wide: 0.25 });
    const fire = () => {
      this.sq.pop.x = 1.15;
      const c = at(this.k);
      puff(c.x, c.y + 16, { n: 3, size: 6, vx: 0, vy: 10, life: 0.4 });
      ticks(c.x, c.y - 16, { n: 2, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
      sfx('kachi', c.x, c.y - 28, { size: 64, rot: -0.06, life: 0.5, ...hollow() });
      this.emit('press');
    };
    this.k.addEventListener('click', fire);
    const targetKey = (this.getAttribute('bind') || '').toLowerCase();
    if (targetKey) {
      this._kd = (e) => { if (e.key.toLowerCase() === targetKey && !e.repeat) { this.k.classList.add('down'); fire(); } };
      this._ku = (e) => { if (e.key.toLowerCase() === targetKey) this.k.classList.remove('down'); };
      document.addEventListener('keydown', this._kd);
      document.addEventListener('keyup', this._ku);
    }
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    if (this._kd) document.removeEventListener('keydown', this._kd);
    if (this._ku) document.removeEventListener('keyup', this._ku);
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-kbd', SakugaKbd);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
