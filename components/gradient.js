// Sakuga Gradient: a multi-stop CSS gradient builder with angle slider, stop presets & kira glint on copy.
(() => {
function component(fx) {
const { at, squashy, kira, sfx, hollow } = fx;

class SakugaGradient extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 320px; }
    .box { padding: 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); display: grid; gap: 10px; }
    .prev { height: 74px; border: 2.5px solid var(--sk-ink); border-radius: 11px; }
    .row { display: flex; align-items: center; justify-content: space-between; gap: 8px; font-size: 12px; font-weight: 800; }
    .sws { display: flex; gap: 6px; }
    .sw { width: 24px; height: 24px; border: 2px solid var(--sk-ink); border-radius: 7px; cursor: pointer; padding: 0; }
    .cp { padding: 4px 11px; border: 2px solid var(--sk-ink); border-radius: 99px; background: var(--sk-surf, #f4f6fa); font-weight: 800; font-size: 11.5px; cursor: pointer; will-change: transform; }`;

  render() {
    this.presets = [['#ff5fa8', '#8f8df7'], ['#00c2a8', '#1d1a4a'], ['#ffb703', '#ef476f']];
    this.stops = this.presets[0]; this.ang = 135;
    return `<div class="box">
      <div class="prev"></div>
      <div class="row">
        <span>Angle <span class="ang">135°</span></span>
        <input type="range" min="0" max="360" value="135" aria-label="Gradient angle" style="flex:1">
      </div>
      <div class="row">
        <div class="sws">${this.presets.map((p, i) => `<button class="sw" type="button" data-i="${i}" style="background:linear-gradient(135deg,${p[0]},${p[1]})" aria-label="Preset ${i + 1}"></button>`).join('')}</div>
        <button class="cp" type="button">Copy CSS</button>
      </div>
    </div>`;
  }

  setup() {
    this.prev = this.$('.prev'); this.angEl = this.$('.ang'); this.rng = this.$('input'); this.cp = this.$('.cp');
    this.sq = squashy(this.cp, { low: 0.78, wide: 0.24 });
    this.sync();

    this.rng.addEventListener('input', () => { this.ang = Number(this.rng.value); this.sync(); });
    this.$$('.sw').forEach((b) => b.addEventListener('click', () => {
      this.stops = this.presets[Number(b.dataset.i)]; this.sync();
      const c = at(b); sfx('kachi', c.x, c.y - 22, { size: 54, rot: -0.06, life: 0.45, ...hollow() });
    }));
    this.cp.addEventListener('click', async () => {
      const css = `linear-gradient(${this.ang}deg, ${this.stops[0]}, ${this.stops[1]})`;
      try { await navigator.clipboard.writeText(css); } catch {}
      const c = at(this.cp);
      kira(c.x + 12, c.y - 10, { r: 10, life: 0.65 });
      sfx('pon', c.x, c.y - 26, { size: 60, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('copy', { css });
    });
  }

  sync() {
    this.angEl.textContent = `${this.ang}°`;
    this.prev.style.background = `linear-gradient(${this.ang}deg, ${this.stops[0]}, ${this.stops[1]})`;
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-gradient', SakugaGradient);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
