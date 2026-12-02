// Sakuga Heatmap: a contribution/activity intensity matrix where clicking cells pops ticks & .
(() => {
function component(fx) {
const { at, ticks, sfx, hollow } = fx;

class SakugaHeatmap extends fx.Base {
  static css = `
    .box { padding: 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .hd { display: flex; justify-content: space-between; font-size: 12px; font-weight: 800; margin-bottom: 8px; color: var(--sk-dim); }
    .grid { display: grid; grid-template-columns: repeat(10, 18px); gap: 4px; }
    .cell { width: 18px; height: 18px; border: 1.5px solid var(--sk-ink); border-radius: 5px; cursor: pointer; padding: 0; }
    .l0 { background: var(--sk-surf, #f4f6fa); }
    .l1 { background: var(--sk-track, #d0d7e3); }
    .l2 { background: var(--sk-soft, #b8c7e0); }
    .l3 { background: var(--sk-pri, #ff5512); }
    .l4 { background: var(--sk-acc, #ff5512); }`;

  render() {
    this.levels = [1, 2, 0, 3, 4, 2, 1, 0, 2, 3, 2, 4, 3, 1, 2, 3, 4, 2, 1, 0, 0, 1, 3, 4, 2, 1, 2, 3, 4, 2];
    return `<div class="box">
      <div class="hd"><span>Commit Intensity</span><span class="st">Click any cell</span></div>
      <div class="grid">${this.levels.map((l, i) => `<button class="cell l${l}" type="button" data-i="${i}" aria-label="Day ${i + 1}, level ${l}"></button>`).join('')}</div>
    </div>`;
  }

  setup() {
    this.st = this.$('.st');
    this.$$('.cell').forEach((cell, i) => cell.addEventListener('click', () => {
      this.levels[i] = (this.levels[i] + 1) % 5;
      cell.className = `cell l${this.levels[i]}`;
      this.st.textContent = `Day ${i + 1}: Level ${this.levels[i]}`;
      const c = at(cell);
      ticks(c.x, c.y - 10, { n: 2, r: 4, len: 8, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
      sfx('kachi', c.x, c.y - 22, { size: 54, rot: -0.06, life: 0.42, ...hollow() });
      this.emit('change', { day: i + 1, level: this.levels[i] });
    }));
  }
}
fx.define('anime-heatmap', SakugaHeatmap);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
