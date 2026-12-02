// Sakuga Confetti: an anime celebration cannon that fires bursts, crystal shards, kira glints, smoke rings & 
(() => {
function component(fx) {
const { later, at, esc, squashy, burst, shards, kira, donut, puff, sfx } = fx;

class SakugaConfetti extends fx.Base {
  static css = `
    .btn { padding: 13px 26px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-acc); color: #fff; font: italic 800 17px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; box-shadow: var(--sk-sh); cursor: pointer; will-change: transform; }`;

  render() {
    const label = esc(this.getAttribute('label') || 'Impact Burst');
    return `<button class="btn" type="button">${label}</button>`;
  }

  setup() {
    this.btn = this.$('.btn');
    this.sq = squashy(this.btn, { low: 0.65, wide: 0.3 });
    this.back = this.backLayer();
    this.btn.addEventListener('click', () => this.fire());
  }

  fire() {
    this.sq.pop.x = 1.26;
    const c = at(this.btn);
    burst(c.x, c.y, { r: 105, spikes: 17, life: 0.5, layer: this.back });
    shards(c.x, c.y, { n: 16, speed: 300, size: 8, life: 1.0, arc: 6.28, grav: 280 });
    puff(c.x - 44, c.y + 10, { n: 5, size: 12, vx: -40, vy: -12, life: 0.7 });
    puff(c.x + 44, c.y + 10, { n: 5, size: 12, vx: 40, vy: -12, life: 0.7 });
    for (const [dx, dy] of [[-52, -32], [56, -28], [0, -56]]) {
      kira(c.x + dx, c.y + dy, { r: 13, life: 0.85 });
    }
    donut(c.x, c.y - 36, { r: 28, vx: 0, vy: -58, life: 1.1 });
    later(90, () => sfx('don', c.x, c.y - 68, { size: 150, rot: -0.1, life: 0.95 }));
    this.emit('fire');
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-confetti', SakugaConfetti);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
