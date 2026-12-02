// Sakuga Stat: a KPI metric card that springs up and counts on click with kira glints & .
(() => {
function component(fx) {
const { at, esc, squashy, Spring, kira, ticks, sfx, hollow } = fx;

class SakugaStat extends fx.Base {
  static css = `
    .card { min-width: 190px; padding: 14px 18px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); cursor: pointer; text-align: left; will-change: transform; }
    .lbl { font-size: 12.5px; font-weight: 700; color: var(--sk-dim); margin: 0 0 4px; }
    .val { font: italic 800 28px/1.05 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-ink); margin: 0 0 6px; will-change: transform; }
    .del { display: inline-block; padding: 2px 8px; border-radius: 999px; background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); color: var(--sk-acc); font-size: 11.5px; font-weight: 800; }`;

  render() {
    this.target = Number(this.getAttribute('value')) || 2480;
    this.unit = this.getAttribute('unit') || '';
    const label = esc(this.getAttribute('label') || 'Frames Rendered');
    const delta = esc(this.getAttribute('delta') || '+18.4%');
    return `<button class="card" type="button">
      <p class="lbl">${label}</p>
      <p class="val">${this.target.toLocaleString()}${esc(this.unit)}</p>
      <span class="del">${delta}</span>
    </button>`;
  }

  setup() {
    this.card = this.$('.card'); this.valEl = this.$('.val');
    this.sq = squashy(this.card, { low: 0.88, wide: 0.16 });
    this.num = new Spring(this.target, 180, 18);

    this.card.addEventListener('click', () => {
      this.num.x = 0; this.num.to = this.target;
      this.sq.pop.x = 1.1;
      const c = at(this.card);
      kira(c.x + c.w / 2 - 14, c.y - c.h / 2 + 10, { r: 11, life: 0.7 });
      ticks(c.x - c.w / 2, c.y, { n: 3, r: 4, len: 10, dir: Math.PI, fan: 0.45, life: 0.35 });
      sfx('pon', c.x, c.y - c.h / 2 - 16, { size: 68, rot: -0.06, life: 0.55, ...hollow() });
      this.emit('refresh');
    });
  }

  frame(dt) {
    this.sq.step(dt);
    const v = Math.round(this.num.step(dt));
    if (Math.abs(this.num.v) > 0.5 || v !== this.target) {
      this.valEl.textContent = v.toLocaleString() + this.unit;
    } else {
      this.valEl.textContent = this.target.toLocaleString() + this.unit;
    }
  }
}
fx.define('anime-stat', SakugaStat);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
