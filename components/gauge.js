// Sakuga Gauge: a radial speedometer gauge with a spring needle; hitting the redzone (90+) fires  & burst!
(() => {
function component(fx) {
const { at, squashy, Spring, burst, sfx } = fx;

class SakugaGauge extends fx.Base {
  static css = `
    .wrap { display: inline-flex; flex-direction: column; align-items: center; gap: 8px; }
    svg { width: 170px; height: 105px; overflow: visible; }
    .val { font: italic 800 22px/1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-ink); margin-top: -18px; }
    .btns { display: flex; gap: 6px; margin-top: 4px; }
    .b { padding: 4px 10px; border: 2px solid var(--sk-ink); border-radius: 99px; background: var(--sk-card); font-size: 11.5px; font-weight: 800; cursor: pointer; will-change: transform; }
    .b.hot { background: var(--sk-acc); color: #fff; }`;

  render() {
    this.val = 62;
    return `<div class="wrap">
      <svg viewBox="0 0 160 100" aria-label="Speedometer gauge">
        <path d="M20 85 A60 60 0 0 1 140 85" fill="none" stroke="var(--sk-track, #d0d7e3)" stroke-width="14" stroke-linecap="round"/>
        <path class="arc" d="M20 85 A60 60 0 0 1 140 85" fill="none" stroke="var(--sk-pri)" stroke-width="14" stroke-linecap="round" stroke-dasharray="188.5" stroke-dashoffset="70"/>
        <g class="ndl" transform="translate(80,85) rotate(22)">
          <line x1="0" y1="0" x2="0" y2="-48" stroke="var(--sk-ink)" stroke-width="4" stroke-linecap="round"/>
          <circle cx="0" cy="0" r="7" fill="var(--sk-acc)" stroke="var(--sk-ink)" stroke-width="2.5"/>
        </g>
      </svg>
      <div class="val">62%</div>
      <div class="btns">
        <button class="b" type="button" data-v="25">25%</button>
        <button class="b" type="button" data-v="62">62%</button>
        <button class="b hot" type="button" data-v="98">MAX!</button>
      </div>
    </div>`;
  }

  setup() {
    this.ndl = this.$('.ndl'); this.arc = this.$('.arc'); this.valEl = this.$('.val');
    this.sp = new Spring(this.val, 220, 14);
    this.sqs = this.$$('.b').map((b) => squashy(b, { low: 0.78, wide: 0.24 }));
    this.back = this.backLayer();

    this.$$('.b').forEach((b) => b.addEventListener('click', () => {
      this.val = Number(b.dataset.v);
      this.sp.to = this.val;
      if (this.val >= 90) {
        const c = at(this.$('svg'));
        burst(c.x, c.y, { r: 70, spikes: 13, life: 0.42, layer: this.back });
        sfx('gogo', c.x, c.y - 44, { size: 102, rot: -0.06, life: 0.8 });
      }
      this.emit('change', { value: this.val });
    }));
  }

  frame(dt) {
    this.sqs.forEach((s) => s.step(dt));
    const v = Math.max(0, Math.min(100, this.sp.step(dt)));
    const deg = -90 + (v / 100) * 180;
    this.ndl.setAttribute('transform', `translate(80,85) rotate(${deg.toFixed(1)})`);
    this.arc.setAttribute('stroke-dashoffset', (188.5 * (1 - v / 100)).toFixed(1));
    this.arc.setAttribute('stroke', v >= 85 ? 'var(--sk-acc)' : 'var(--sk-pri)');
    this.valEl.textContent = `${Math.round(v)}%`;
  }
}
fx.define('anime-gauge', SakugaGauge);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
