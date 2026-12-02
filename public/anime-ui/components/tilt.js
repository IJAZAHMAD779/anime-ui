// Sakuga Tilt: a pointer-tracking 3D perspective tilt card with manga glare & kira sparkles on click.
(() => {
function component(fx) {
const { at, esc, kira, sfx, hollow } = fx;

class SakugaTilt extends fx.Base {
  static css = `
    .stage { perspective: 700px; }
    .card { position: relative; width: 240px; padding: 20px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 18px; background: linear-gradient(145deg, #ffffff 0%, var(--sk-surf, #f4f6fa) 100%); box-shadow: 6px 8px 0 var(--sk-soft); cursor: pointer; text-align: left; transition: transform .12s ease-out; overflow: hidden; }
    .glare { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(255,95,168,.22), transparent 60%); opacity: 0; transition: opacity .15s; }
    .card:hover .glare { opacity: 1; }
    .tag { display: inline-block; padding: 2px 8px; border: 2px solid var(--sk-ink); border-radius: 99px; background: var(--sk-acc); color: #fff; font-size: 11px; font-weight: 800; margin-bottom: 8px; }
    h4 { margin: 0 0 4px; font: italic 800 18px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; }
    p { margin: 0; font-size: 13px; color: var(--sk-dim); }`;

  render() {
    const title = esc(this.getAttribute('title') || '3D Keyframe Card');
    return `<div class="stage">
      <button class="card" type="button">
        <span class="glare"></span>
        <span class="tag">PRO 3D</span>
        <h4>${title}</h4>
        <p>Move cursor to tilt in 3D space with reactive glare.</p>
      </button>
    </div>`;
  }

  setup() {
    this.card = this.$('.card');
    this.card.addEventListener('pointermove', (e) => {
      const r = this.card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      const rx = (0.5 - py) * 18, ry = (px - 0.5) * 18;
      this.card.style.transform = `rotateX(${rx.toFixed(1)}deg) rotateY(${ry.toFixed(1)}deg)`;
      this.card.style.setProperty('--gx', `${(px * 100).toFixed(0)}%`);
      this.card.style.setProperty('--gy', `${(py * 100).toFixed(0)}%`);
    });
    this.card.addEventListener('pointerleave', () => { this.card.style.transform = ''; });
    this.card.addEventListener('click', () => {
      const c = at(this.card);
      kira(c.x + c.w / 2 - 16, c.y - c.h / 2 + 12, { r: 12, life: 0.75 });
      sfx('kachi', c.x, c.y - c.h / 2 - 14, { size: 66, rot: -0.06, life: 0.5, ...hollow() });
      this.emit('select');
    });
  }
}
fx.define('anime-tilt', SakugaTilt);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
