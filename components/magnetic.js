// Sakuga Magnetic: a pointer-attracted magnetic CTA button on springs that snaps back with wob & fires  on click.
(() => {
function component(fx) {
const { at, esc, Spring, burst, wob, sfx } = fx;

class SakugaMagnetic extends fx.Base {
  static css = `
    .wrap { padding: 18px; display: inline-grid; place-items: center; }
    .btn { padding: 13px 26px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 99px; background: var(--sk-ink); color: #fff; font: italic 800 16px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; box-shadow: 5px 6px 0 var(--sk-acc); cursor: pointer; will-change: transform; }`;

  render() {
    const label = esc(this.getAttribute('label') || 'Magnetic CTA');
    return `<div class="wrap"><button class="btn" type="button">${label}</button></div>`;
  }

  setup() {
    this.wrap = this.$('.wrap'); this.btn = this.$('.btn');
    this.sx = new Spring(0, 320, 14); this.sy = new Spring(0, 320, 14);
    this.back = this.backLayer();

    this.wrap.addEventListener('pointermove', (e) => {
      const r = this.wrap.getBoundingClientRect();
      this.sx.to = (e.clientX - (r.left + r.width / 2)) * 0.38;
      this.sy.to = (e.clientY - (r.top + r.height / 2)) * 0.38;
    });
    this.wrap.addEventListener('pointerleave', () => { this.sx.to = 0; this.sy.to = 0; });
    this.btn.addEventListener('click', () => {
      const c = at(this.btn);
      burst(c.x, c.y, { r: 74, spikes: 13, life: 0.42, layer: this.back });
      wob(c.x - c.w / 2 - 6, c.y, { dir: -1, r: 9 });
      wob(c.x + c.w / 2 + 6, c.y, { dir: 1, r: 9 });
      sfx('don', c.x, c.y - 44, { size: 112, rot: -0.08, life: 0.8 });
      this.emit('click');
    });
  }

  frame(dt) {
    const x = this.sx.step(dt), y = this.sy.step(dt);
    this.btn.style.transform = Math.abs(x) < 0.1 && Math.abs(y) < 0.1 ? '' : `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
  }
}
fx.define('anime-magnetic', SakugaMagnetic);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
