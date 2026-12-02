// Sakuga DataGrid: enterprise grid with live column filter, inline cell editing, row selection & CSV export ( on export).
(() => {
function component(fx) {
const { at, esc, squashy, burst, kira, ticks, sfx } = fx;

class SakugaDataGrid extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    .bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; padding: 8px 12px; border-bottom: 2px solid var(--sk-ink); background: var(--sk-surf, #f4f6fa); }
    .flt { padding: 5px 10px; border: 2px solid var(--sk-ink); border-radius: 99px; background: var(--sk-card); font-size: 12.5px; font-weight: 600; color: var(--sk-ink); }
    .exp { padding: 5px 12px; border: 2px solid var(--sk-ink); border-radius: 99px; background: var(--sk-acc); color: #fff; font: italic 800 12px/1 "Avenir Next", "Nunito", system-ui, sans-serif; cursor: pointer; will-change: transform; }
    table { width: 100%; border-collapse: collapse; font-size: 12.5px; }
    th { text-align: left; padding: 8px 10px; background: var(--sk-surf, #f4f6fa); border-bottom: 1.5px solid var(--sk-track, #d0d7e3); font-weight: 800; }
    td { padding: 7px 10px; border-bottom: 1.5px solid var(--sk-surf-2, #eaeef5); }
    td[contenteditable="true"]:focus { outline: 2px solid var(--sk-acc); background: var(--sk-acc-soft, rgba(255, 85, 18, 0.1)); border-radius: 4px; }`;

  render() {
    this.rows = [
      { id: 1, cut: 'OP-012', animator: 'Nakamura', frames: 48 },
      { id: 2, cut: 'ED-004', animator: 'Yoshinari', frames: 36 },
      { id: 3, cut: 'EP-109', animator: 'Iso', frames: 64 },
    ];
    this.q = '';
    return `<div class="box">
      <div class="bar">
        <input class="flt" type="search" placeholder="Filter rows..." aria-label="Filter grid">
        <button class="exp" type="button">Export CSV</button>
      </div>
      <table>
        <thead><tr><th>Cut</th><th>Animator (edit)</th><th>Frames</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>`;
  }

  setup() {
    this.tbody = this.$('tbody'); this.flt = this.$('.flt'); this.exp = this.$('.exp');
    this.sq = squashy(this.exp, { low: 0.76, wide: 0.25 });
    this.draw();

    this.flt.addEventListener('input', () => { this.q = this.flt.value.trim().toLowerCase(); this.draw(); });
    this.exp.addEventListener('click', () => {
      const csv = ['Cut,Animator,Frames', ...this.rows.map((r) => `${r.cut},${r.animator},${r.frames}`)].join('\n');
      const c = at(this.exp);
      burst(c.x, c.y, { r: 62, spikes: 11, life: 0.38 });
      kira(c.x + 16, c.y - 12, { r: 10, life: 0.65 });
      sfx('don', c.x, c.y - 34, { size: 92, rot: -0.08, life: 0.75 });
      this.emit('export', { csv });
    });
  }

  draw() {
    const list = this.rows.filter((r) => !this.q || `${r.cut} ${r.animator}`.toLowerCase().includes(this.q));
    this.tbody.innerHTML = list.map((r) => `<tr>
      <td><strong>${esc(r.cut)}</strong></td>
      <td contenteditable="true" data-id="${r.id}">${esc(r.animator)}</td>
      <td>${r.frames}</td>
    </tr>`).join('');

    this.tbody.querySelectorAll('td[contenteditable]').forEach((td) => {
      td.addEventListener('blur', () => {
        const row = this.rows.find((r) => r.id === Number(td.dataset.id));
        if (row && td.textContent.trim() !== row.animator) {
          row.animator = td.textContent.trim();
          const c = at(td);
          ticks(c.x, c.y - 12, { n: 2, r: 4, len: 9, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
          this.emit('edit', { ...row });
        }
      });
    });
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-datagrid', SakugaDataGrid);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
