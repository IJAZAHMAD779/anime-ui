// Sakuga Treemap: a hierarchical area-proportional treemap with click-to-inspect ticks & .
(() => {
function component(fx) {
const { at, ticks, sfx, hollow } = fx;

class SakugaTreemap extends fx.Base {
  static css = `
    :host { width: 100%; }
    .map { display: grid; grid-template-columns: 1.5fr 1fr; gap: 6px; height: 145px; padding: 8px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .col { display: grid; gap: 6px; }
    .blk { border: 2px solid var(--sk-ink); border-radius: 10px; padding: 8px; font: italic 800 12px/1.15 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-ink); text-align: left; cursor: pointer; display: flex; flex-direction: column; justify-content: space-between; }
    .blk span { font-size: 11px; font-weight: 700; opacity: .8; }
    .b1 { background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); } .b2 { background: var(--sk-track, #d0d7e3); } .b3 { background: var(--sk-soft, #b8c7e0); } .b4 { background: var(--sk-surf, #f4f6fa); }`;

  render() {
    return `<div class="map" role="region" aria-label="Treemap chart">
      <button class="blk b1" type="button" data-n="Core Engine (42%)">Core Engine<span>42%</span></button>
      <div class="col">
        <button class="blk b2" type="button" data-n="Forms (28%)">Forms<span>28%</span></button>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px">
          <button class="blk b3" type="button" data-n="Viz (18%)">Viz<span>18%</span></button>
          <button class="blk b4" type="button" data-n="Nav (12%)">Nav<span>12%</span></button>
        </div>
      </div>
    </div>`;
  }

  setup() {
    this.$$('.blk').forEach((b) => b.addEventListener('click', () => {
      const c = at(b);
      ticks(c.x, c.y - 12, { n: 3, r: 4, len: 9, dir: -Math.PI / 2, fan: 0.5, life: 0.32 });
      sfx('pon', c.x, c.y - 24, { size: 58, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('select', { slice: b.dataset.n });
    }));
  }
}
fx.define('anime-treemap', SakugaTreemap);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
