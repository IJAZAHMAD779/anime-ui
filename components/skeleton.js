// Sakuga Skeleton: a manga-styled content placeholder that reveals real content with kira glints & 
(() => {
function component(fx) {
const { at, Spring, kira, puff, sfx, hollow } = fx;

class SakugaSkeleton extends fx.Base {
  static observedAttributes = ['loaded'];
  static css = `
    :host { width: 100%; max-width: 320px; }
    .card { padding: 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); will-change: transform; }
    .row { display: flex; align-items: center; gap: 12px; }
    .av { width: 42px; height: 42px; border-radius: 12px; background: var(--sk-surf-2, #eaeef5); flex: none; }
    .lines { flex: 1; display: grid; gap: 8px; }
    .ln { height: 12px; border-radius: 6px; background: linear-gradient(90deg, var(--sk-surf-2, #eaeef5) 25%, #f7f6fd 50%, var(--sk-surf-2, #eaeef5) 75%); background-size: 200% 100%; animation: sh 1.4s infinite linear; }
    .ln.s { width: 60%; }
    @keyframes sh { to { background-position: -200% 0; } }
    @media (prefers-reduced-motion: reduce) { .ln { animation: none; } }
    .real { display: none; }
    .card.loaded .skel { display: none; }
    .card.loaded .real { display: block; }
    .real h4 { margin: 0 0 4px; font: italic 800 16px/1.2 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .real p { margin: 0; font-size: 13.5px; color: var(--sk-dim); }`;

  get loaded() { return this.hasAttribute('loaded'); }
  set loaded(v) { this.toggleAttribute('loaded', !!v); }

  render() {
    return `<div class="card${this.loaded ? ' loaded' : ''}">
      <div class="skel">
        <div class="row"><div class="av"></div><div class="lines"><div class="ln"></div><div class="ln s"></div></div></div>
      </div>
      <div class="real"><slot><h4>Frame #042 Loaded</h4><p>Key animation and smear frames ready for compositing.</p></slot></div>
    </div>`;
  }

  setup() {
    this.card = this.$('.card');
    this.sc = new Spring(1, 480, 14);
  }

  attributeChangedCallback(n) {
    if (n === 'loaded' && this.card) {
      this.card.classList.toggle('loaded', this.loaded);
    }
  }

  reveal() {
    this.loaded = true;
    this.sc.x = 1.14;
    const c = at(this.card);
    kira(c.x - c.w / 2 + 16, c.y - c.h / 2 + 12, { r: 12, life: 0.7 });
    kira(c.x + c.w / 2 - 16, c.y + c.h / 2 - 12, { r: 10, life: 0.7 });
    puff(c.x, c.y, { n: 4, size: 9, vx: 0, vy: -12, life: 0.5 });
    sfx('pon', c.x, c.y - c.h / 2 - 20, { size: 74, rot: -0.06, life: 0.6, ...hollow() });
  }

  reset() { this.loaded = false; }

  frame(dt) {
    const s = this.sc.step(dt);
    this.card.style.transform = Math.abs(s - 1) < 0.002 ? '' : `scale(${s.toFixed(3)})`;
  }
}
fx.define('anime-skeleton', SakugaSkeleton);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
