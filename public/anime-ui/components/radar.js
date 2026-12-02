// Sakuga Radar: a polygon radar/spider stat chart with interactive preset toggle & spring-interpolated vertices.
(() => {
function component(fx) {
const { at, squashy, Spring, kira, sfx, hollow } = fx;

class SakugaRadar extends fx.Base {
  static css = `
    .wrap { display: inline-flex; flex-direction: column; align-items: center; gap: 8px; }
    svg { width: 170px; height: 150px; overflow: visible; }
    .btn { padding: 4px 12px; border: 2px solid var(--sk-ink); border-radius: 99px; background: var(--sk-surf, #f4f6fa); font: italic 800 12px/1 "Avenir Next", "Nunito", system-ui, sans-serif; cursor: pointer; will-change: transform; }`;

  render() {
    this.sets = [[0.9, 0.75, 0.85, 0.65, 0.95], [0.6, 0.95, 0.7, 0.9, 0.65]];
    this.cur = 0;
    return `<div class="wrap">
      <svg viewBox="-80 -75 160 150" aria-label="Radar chart">
        <polygon points="0,-55 52,-17 32,45 -32,45 -52,-17" fill="var(--sk-surf, #f4f6fa)" stroke="var(--sk-track, #d0d7e3)" stroke-width="1.5"/>
        <polygon points="0,-33 31,-10 19,27 -19,27 -31,-10" fill="none" stroke="var(--sk-track, #d0d7e3)" stroke-width="1.5"/>
        <polygon class="poly" points="" fill="rgba(255,95,168,.24)" stroke="var(--sk-acc)" stroke-width="2.5" stroke-linejoin="round"/>
      </svg>
      <button class="btn" type="button">Switch Build</button>
    </div>`;
  }

  setup() {
    this.poly = this.$('.poly'); this.btn = this.$('.btn');
    this.sq = squashy(this.btn, { low: 0.78, wide: 0.24 });
    this.sp = this.sets[0].map((v) => new Spring(v, 280, 16));

    this.btn.addEventListener('click', () => {
      this.cur = 1 - this.cur;
      this.sets[this.cur].forEach((v, i) => { this.sp[i].to = v; });
      const c = at(this.$('svg'));
      kira(c.x + 28, c.y - 28, { r: 10, life: 0.6 });
      sfx('pon', c.x, c.y - 46, { size: 58, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('change', { build: this.cur });
    });
  }

  frame(dt) {
    this.sqs?.step?.(dt); this.sq.step(dt);
    const pts = this.sp.map((s, i) => {
      const a = -Math.PI / 2 + (i / 5) * Math.PI * 2, r = s.step(dt) * 55;
      return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
    }).join(' ');
    this.poly.setAttribute('points', pts);
  }
}
fx.define('anime-radar', SakugaRadar);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
