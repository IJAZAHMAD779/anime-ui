// Sakuga Table: a sortable manga-ink data table where sorting fires speed lines & , and row selection pops ticks.
(() => {
function component(fx) {
const { at, esc, lines, ticks, sfx, hollow } = fx;

class SakugaTable extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 440px; }
    .wrap { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    table { width: 100%; border-collapse: collapse; font-size: 13.5px; }
    th { text-align: left; padding: 10px 12px; background: var(--sk-surf, #f4f6fa); border-bottom: 2px solid var(--sk-ink); font: italic 800 13px/1.2 "Avenir Next", "Nunito", system-ui, sans-serif; cursor: pointer; user-select: none; }
    th:hover { background: #eae8fa; }
    td { padding: 9px 12px; border-bottom: 1.5px solid var(--sk-surf-2, #eaeef5); }
    tr:last-child td { border-bottom: 0; }
    tbody tr { cursor: pointer; }
    tbody tr:hover { background: var(--sk-surf, #f4f6fa); }
    tbody tr.sel { background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); font-weight: 700; }
    @media (max-width: 400px) {
      th { padding: 8px 7px; font-size: 12px; }
      td { padding: 8px 7px; font-size: 12.5px; }
    }`;

  render() {
    this.rows = [
      { name: 'Impact Burst', type: 'Canvas', fps: 60 },
      { name: 'Smear Toggle', type: 'Sprites', fps: 30 },
      { name: 'Spring Tabs', type: 'Physics', fps: 60 },
    ];
    this.sortKey = 'name'; this.asc = true; this.selIdx = -1;
    return `<div class="wrap"><table>
      <thead><tr><th data-k="name">Component</th><th data-k="type">Engine</th><th data-k="fps">FPS</th></tr></thead>
      <tbody></tbody>
    </table></div>`;
  }

  setup() {
    this.tbody = this.$('tbody');
    this.drawRows();
    this.$$('th').forEach((th) => th.addEventListener('click', () => {
      const k = th.dataset.k;
      this.asc = this.sortKey === k ? !this.asc : true;
      this.sortKey = k;
      this.rows.sort((a, b) => (a[k] > b[k] ? 1 : -1) * (this.asc ? 1 : -1));
      this.drawRows();
      const c = at(th);
      lines(c.x, c.y, { n: 4, dir: this.asc ? -Math.PI / 2 : Math.PI / 2, len: 20, spread: 18, life: 0.25 });
      sfx('kachi', c.x, c.y - 22, { size: 64, rot: -0.06, life: 0.5, ...hollow() });
      this.emit('sort', { key: k, asc: this.asc });
    }));
  }

  drawRows() {
    this.tbody.innerHTML = this.rows.map((r, i) => `<tr class="${i === this.selIdx ? 'sel' : ''}" data-i="${i}"><td>${esc(r.name)}</td><td>${esc(r.type)}</td><td>${r.fps}</td></tr>`).join('');
    this.tbody.querySelectorAll('tr').forEach((tr) => tr.addEventListener('click', () => {
      this.selIdx = Number(tr.dataset.i);
      this.drawRows();
      const c = at(tr);
      ticks(c.x - c.w / 2, c.y, { n: 3, r: 4, len: 10, dir: Math.PI, fan: 0.45, life: 0.35 });
      this.emit('select', this.rows[this.selIdx]);
    }));
  }
}
fx.define('anime-table', SakugaTable);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
