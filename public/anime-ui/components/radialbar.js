// Sakuga RadialBar: concentric activity rings that animate on springs and pop  on click.
(() => {
function component(fx) {
const { at, Spring, kira, sfx, hollow } = fx;

class SakugaRadialBar extends fx.Base {
  static css = `
    .wrap { display: inline-grid; place-items: center; cursor: pointer; }
    svg { width: 136px; height: 136px; transform: rotate(-90deg); }`;

  render() {
    this.vals = [0.82, 0.64, 0.91];
    return `<div class="wrap" role="button" tabindex="0" aria-label="Radial activity rings">
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="48" fill="none" stroke="var(--sk-surf-2, #eaeef5)" stroke-width="10"/>
        <circle class="r0" cx="60" cy="60" r="48" fill="none" stroke="var(--sk-acc)" stroke-width="10" stroke-linecap="round" stroke-dasharray="301.6" stroke-dashoffset="301.6"/>
        <circle cx="60" cy="60" r="34" fill="none" stroke="var(--sk-surf-2, #eaeef5)" stroke-width="10"/>
        <circle class="r1" cx="60" cy="60" r="34" fill="none" stroke="var(--sk-pri)" stroke-width="10" stroke-linecap="round" stroke-dasharray="213.6" stroke-dashoffset="213.6"/>
        <circle cx="60" cy="60" r="20" fill="none" stroke="var(--sk-surf-2, #eaeef5)" stroke-width="10"/>
        <circle class="r2" cx="60" cy="60" r="20" fill="none" stroke="var(--sk-ink)" stroke-width="10" stroke-linecap="round" stroke-dasharray="125.7" stroke-dashoffset="125.7"/>
      </svg>
    </div>`;
  }

  setup() {
    this.rings = [this.$('.r0'), this.$('.r1'), this.$('.r2')];
    this.circs = [301.6, 213.6, 125.7];
    this.sp = this.vals.map((v) => { const s = new Spring(0, 220, 16); s.to = v; return s; });

    this.$('.wrap').addEventListener('click', () => {
      this.sp.forEach((s, i) => { s.x = 0.1; s.to = [0.85, 0.7, 0.95][i]; });
      const c = at(this.$('svg'));
      kira(c.x + 28, c.y - 28, { r: 11, life: 0.7 });
      sfx('pon', c.x, c.y - 44, { size: 60, rot: -0.06, life: 0.5, ...hollow() });
      this.emit('pulse');
    });
  }

  frame(dt) {
    this.sp.forEach((s, i) => {
      const v = Math.max(0, Math.min(1, s.step(dt)));
      this.rings[i].setAttribute('stroke-dashoffset', (this.circs[i] * (1 - v)).toFixed(1));
    });
  }
}
fx.define('anime-radialbar', SakugaRadialBar);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
