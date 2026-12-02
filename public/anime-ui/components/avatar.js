// Sakuga Avatar: a clickable user avatar with status dot that pops a ring, kira glint & .
(() => {
function component(fx) {
const { at, esc, squashy, ring, kira, sfx, hollow } = fx;

class SakugaAvatar extends fx.Base {
  static css = `
    .av { position: relative; width: 56px; height: 56px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 16px; background: var(--sk-soft); color: var(--sk-ink); font: italic 800 20px/1 "Avenir Next", "Nunito", system-ui, sans-serif; display: grid; place-items: center; box-shadow: var(--sk-sh); cursor: pointer; padding: 0; will-change: transform; }
    .dot { position: absolute; right: -5px; bottom: -5px; width: 15px; height: 15px; border: 2.5px solid var(--sk-ink); border-radius: 99px; background: var(--sk-acc); }`;

  render() {
    const initials = esc(this.getAttribute('initials') || 'SK');
    const name = esc(this.getAttribute('name') || 'Sakuga Animator');
    return `<button class="av" type="button" aria-label="${name}">${initials}<span class="dot" aria-hidden="true"></span></button>`;
  }

  setup() {
    this.av = this.$('.av');
    this.sq = squashy(this.av, { low: 0.78, wide: 0.28 });
    this.av.addEventListener('click', () => {
      this.sq.pop.x = 1.18;
      const c = at(this.av);
      ring(c.x, c.y, { rx: 32, ry: 32, life: 0.45, w: 3.5 });
      kira(c.x + 22, c.y - 22, { r: 11, life: 0.7 });
      sfx('kachi', c.x, c.y - 38, { size: 68, rot: -0.06, life: 0.55, ...hollow() });
      this.emit('select');
    });
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-avatar', SakugaAvatar);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
