// Sakuga Tilt: a pointer-tracking 3D card whose glare and tint follow the cursor, with kira sparkles on click.
(() => {
function component(fx) {
const { at, esc, kira, sfx, hollow } = fx;

class SakugaTilt extends fx.Base {
  static css = `
    .stage { perspective: 700px; }
    .card { position: relative; width: 240px; padding: 20px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 18px; background: radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), var(--sk-acc-soft), transparent 58%), linear-gradient(145deg, var(--sk-card) 0%, var(--sk-surf, #f4f6fa) 100%); box-shadow: 6px 8px 0 var(--sk-soft); cursor: pointer; text-align: left; transition: transform .12s ease-out, box-shadow .18s ease; overflow: hidden; will-change: transform; transform-style: preserve-3d; }
    .card:hover, .card:focus-visible { box-shadow: 8px 10px 0 color-mix(in srgb, var(--sk-acc) 48%, var(--sk-soft)); }
    .card:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 4px; }
    .glare { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), color-mix(in srgb, var(--sk-acc) 34%, transparent) 0, transparent 56%), linear-gradient(calc(var(--ga, 135deg) + 25deg), transparent 34%, color-mix(in srgb, var(--sk-soft) 42%, transparent) 48%, transparent 64%); opacity: 0; transition: opacity .15s; mix-blend-mode: multiply; }
    .card:hover .glare, .card:focus-visible .glare { opacity: 1; }
    :host-context(.dark) .glare { mix-blend-mode: screen; }
    @media (hover: none) { .glare { display: none; } }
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
      this.card.style.setProperty('--ga', `${Math.round(Math.atan2(py - .5, px - .5) * 180 / Math.PI + 90)}deg`);
    });
    this.card.addEventListener('pointerleave', () => { this.card.style.transform = ''; this.card.style.setProperty('--gx', '50%'); this.card.style.setProperty('--gy', '50%'); });
    this.card.addEventListener('pointerdown', () => { this.card.style.transform += ' scale(.985)'; });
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
