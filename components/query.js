// Sakuga Query: a visual SQL/rule query builder (AND/OR rules) with live SQL output &  on rule add/remove.
(() => {
function component(fx) {
const { at, esc, squashy, ticks, sfx, hollow } = fx;

class SakugaQuery extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { padding: 10px 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); display: grid; gap: 8px; }
    .hd { display: flex; align-items: center; justify-content: space-between; }
    .comb, .add { padding: 4px 10px; border: 2px solid var(--sk-ink); border-radius: 99px; background: var(--sk-surf, #f4f6fa); font-weight: 800; font-size: 11.5px; cursor: pointer; }
    .add { background: var(--sk-acc); color: #fff; }
    .row { display: flex; flex-wrap: wrap; gap: 6px; align-items: center; }
    select, input { padding: 4px 7px; border: 1.5px solid var(--sk-ink); border-radius: 8px; background: #fff; font: 700 12px/1.2 inherit; color: var(--sk-ink); }
    .rm { border: 0; background: transparent; font-weight: 900; color: var(--sk-acc); cursor: pointer; }
    .sql { padding: 6px 9px; border-radius: 8px; background: var(--sk-surf, #f4f6fa); font: 600 11.5px/1.4 ui-monospace, monospace; color: var(--sk-dim); }`;

  render() {
    this.op = 'AND';
    this.rules = [{ f: 'fps', o: '>=', v: '60' }, { f: 'studio', o: '=', v: 'Trigger' }];
    return `<div class="box">
      <div class="hd">
        <button class="comb" type="button">Match: AND</button>
        <button class="add" type="button">+ Rule</button>
      </div>
      <div class="rows"></div>
      <div class="sql"></div>
    </div>`;
  }

  setup() {
    this.comb = this.$('.comb'); this.add = this.$('.add'); this.rowsEl = this.$('.rows'); this.sqlEl = this.$('.sql');
    this.sq = squashy(this.add, { low: 0.78, wide: 0.24 });
    this.draw();

    this.comb.addEventListener('click', () => {
      this.op = this.op === 'AND' ? 'OR' : 'AND';
      this.comb.textContent = `Match: ${this.op}`;
      this.syncSql();
    });
    this.add.addEventListener('click', () => {
      this.rules.push({ f: 'tag', o: '=', v: 'sakuga' });
      this.draw();
      const c = at(this.add);
      ticks(c.x, c.y - 14, { n: 2, r: 4, len: 9, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
      sfx('kachi', c.x, c.y - 24, { size: 58, rot: -0.06, life: 0.45, ...hollow() });
    });
  }

  draw() {
    this.rowsEl.innerHTML = this.rules.map((r, i) => `<div class="row">
      <select data-i="${i}" data-k="f"><option${r.f === 'fps' ? ' selected' : ''}>fps</option><option${r.f === 'studio' ? ' selected' : ''}>studio</option><option${r.f === 'tag' ? ' selected' : ''}>tag</option></select>
      <select data-i="${i}" data-k="o"><option${r.o === '=' ? ' selected' : ''}>=</option><option${r.o === '>=' ? ' selected' : ''}>&gt;=</option><option${r.o === '!=' ? ' selected' : ''}>!=</option></select>
      <input data-i="${i}" data-k="v" value="${esc(r.v)}" size="8">
      <button class="rm" type="button" data-i="${i}" aria-label="Remove rule">&times;</button>
    </div>`).join('');

    this.rowsEl.querySelectorAll('select, input').forEach((el) => el.addEventListener('input', () => {
      this.rules[Number(el.dataset.i)][el.dataset.k] = el.value;
      this.syncSql();
    }));
    this.rowsEl.querySelectorAll('.rm').forEach((b) => b.addEventListener('click', () => {
      if (this.rules.length > 1) { this.rules.splice(Number(b.dataset.i), 1); this.draw(); }
    }));
    this.syncSql();
  }

  syncSql() {
    const q = this.rules.map((r) => `${r.f} ${r.o} '${r.v}'`).join(` ${this.op} `);
    this.sqlEl.textContent = `WHERE ${q}`;
    this.emit('change', { sql: this.sqlEl.textContent });
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-query', SakugaQuery);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
