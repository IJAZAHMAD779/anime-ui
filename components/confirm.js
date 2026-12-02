// Sakuga Confirm: a two-step safety button; first click arms & shakes with , second click fires an impact burst + 
(() => {
function component(fx) {
const { later, at, esc, squashy, Spring, burst, shards, puff, sfx } = fx;

class SakugaConfirm extends fx.Base {
  static css = `
    .btn { padding: 12px 24px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); color: var(--sk-ink); font: italic 800 16px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; box-shadow: var(--sk-sh); cursor: pointer; will-change: transform; }
    .btn.armed { background: var(--sk-acc); color: #fff; box-shadow: 5px 6px 0 var(--sk-ink); }`;

  render() {
    this.armed = false; this.seq = 0;
    const label = esc(this.getAttribute('label') || 'Delete Cut');
    return `<button class="btn" type="button">${label}</button>`;
  }

  setup() {
    this.btn = this.$('.btn');
    this.sq = squashy(this.btn, { low: 0.72, wide: 0.28 });
    this.shake = new Spring(0, 680, 14);
    this.back = this.backLayer();
    const baseLabel = this.getAttribute('label') || 'Delete Cut';
    const confirmLabel = this.getAttribute('confirm-label') || 'Click again to confirm!';

    this.btn.addEventListener('click', () => {
      const c = at(this.btn), n = ++this.seq;
      if (!this.armed) {
        this.armed = true;
        this.btn.classList.add('armed');
        this.btn.textContent = confirmLabel;
        this.shake.v += 220;
        sfx('gogo', c.x, c.y - 36, { size: 96, rot: -0.06, life: 0.85 });
        later(3000, () => {
          if (n === this.seq && this.armed) {
            this.armed = false; this.btn.classList.remove('armed'); this.btn.textContent = baseLabel;
          }
        });
      } else {
        this.armed = false; this.btn.classList.remove('armed'); this.btn.textContent = baseLabel;
        this.sq.pop.x = 1.24;
        burst(c.x, c.y, { r: 88, spikes: 15, life: 0.45, layer: this.back });
        shards(c.x, c.y, { n: 9, speed: 220, size: 7, life: 0.8, arc: 6.28 });
        puff(c.x, c.y + 16, { n: 4, size: 10, vx: 0, vy: 12, life: 0.6 });
        sfx('don', c.x, c.y - 54, { size: 136, rot: -0.1, life: 0.9 });
        this.emit('confirm');
      }
    });
  }

  frame(dt) {
    this.sq.step(dt);
    const x = this.shake.step(dt);
    if (Math.abs(x) > 0.2) this.btn.style.transform += ` translateX(${x.toFixed(1)}px)`;
  }
}
fx.define('anime-confirm', SakugaConfirm);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
