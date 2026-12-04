// Sakuga Spreadsheet: an editable cell grid with =SUM / =AVG formula evaluation; committing formulas fires  & kira glints.
(() => {
function component(fx) {
const { at, esc, kira, ticks, sfx, hollow } = fx;

class SakugaSpreadsheet extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    .fbar { display: flex; align-items: center; gap: 8px; padding: 7px 10px; border-bottom: 2px solid var(--sk-ink); background: var(--sk-surf, #f4f6fa); font-size: 12.5px; }
    .cref { min-width: 32px; font: italic 800 13px/1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-acc); }
    .finp { flex: 1; border: 1.5px solid var(--sk-track, #d0d7e3); border-radius: 7px; padding: 4px 8px; background: var(--sk-card); font: 600 12.5px/1.2 ui-monospace, monospace; color: var(--sk-ink); }
    table { width: 100%; table-layout: fixed; border-collapse: collapse; font-size: 12.5px; }
    th { background: var(--sk-surf, #f4f6fa); border-bottom: 1.5px solid var(--sk-track, #d0d7e3); border-right: 1.5px solid var(--sk-track, #d0d7e3); padding: 5px 8px; font-weight: 800; color: var(--sk-dim); text-align: center; }
    td { border-bottom: 1.5px solid var(--sk-surf-2, #eaeef5); border-right: 1.5px solid var(--sk-surf-2, #eaeef5); padding: 0; }
    th:first-child, td:first-child { width: 30px; }
    td input { width: 100%; min-width: 0; border: 0; padding: 6px 6px; background: transparent; font: 600 12.5px/1.2 inherit; color: var(--sk-ink); outline: none; }
    @media (max-width: 400px) {
      td input { padding: 6px 4px; font-size: 11.5px; }
      th { padding: 5px 3px; }
      .fbar { gap: 6px; padding: 6px 8px; }
      .finp { font-size: 11.5px; }
    }
    td input:focus { background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); }
    td.fx input { color: var(--sk-acc); font-weight: 800; }`;

  render() {
    this.raw = {
      A1: '120', B1: '80', C1: '=SUM(A1:B1)',
      A2: '45',  B2: '95', C2: '=AVG(A2:B2)',
      A3: '60',  B3: '40', C3: '=SUM(A1:A3)',
    };
    this.active = 'C1';
    return `<div class="box">
      <div class="fbar"><span class="cref">C1</span><input class="finp" type="text" aria-label="Formula bar"></div>
      <table>
        <thead><tr><th></th><th>A</th><th>B</th><th>C</th></tr></thead>
        <tbody></tbody>
      </table>
    </div>`;
  }

  setup() {
    this.tbody = this.$('tbody'); this.cref = this.$('.cref'); this.finp = this.$('.finp');
    this.draw();
    this.finp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        this.raw[this.active] = this.finp.value;
        this.draw(true);
      }
    });
  }

  evalCell(key, depth = 0) {
    if (depth > 5) return '#ERR';
    const v = String(this.raw[key] ?? '');
    if (!v.startsWith('=')) return v;
    const m = v.match(/^=(SUM|AVG)\(([A-C][1-3]):([A-C][1-3])\)$/i);
    if (!m) return '#NAME?';
    const [, fn, s, e] = m;
    const cols = ['A', 'B', 'C'];
    const c1 = cols.indexOf(s[0].toUpperCase()), r1 = Number(s[1]);
    const c2 = cols.indexOf(e[0].toUpperCase()), r2 = Number(e[1]);
    const nums = [];
    for (let r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
      for (let c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
        const n = parseFloat(this.evalCell(cols[c] + r, depth + 1));
        if (!Number.isNaN(n)) nums.push(n);
      }
    }
    if (!nums.length) return '0';
    const sum = nums.reduce((a, b) => a + b, 0);
    return fn.toUpperCase() === 'SUM' ? String(sum) : (sum / nums.length).toFixed(1);
  }

  draw(fxOn) {
    this.cref.textContent = this.active;
    this.finp.value = this.raw[this.active] ?? '';
    this.tbody.innerHTML = [1, 2, 3].map((r) => `<tr><th>${r}</th>${['A', 'B', 'C'].map((col) => {
      const k = col + r, isFx = String(this.raw[k] ?? '').startsWith('=');
      return `<td class="${isFx ? 'fx' : ''}"><input data-k="${k}" value="${esc(this.evalCell(k))}" aria-label="Cell ${k}"></td>`;
    }).join('')}</tr>`).join('');

    this.tbody.querySelectorAll('input').forEach((inp) => {
      const k = inp.dataset.k;
      inp.addEventListener('focus', () => {
        this.active = k; this.cref.textContent = k; this.finp.value = this.raw[k] ?? '';
        inp.value = this.raw[k] ?? '';
      });
      inp.addEventListener('blur', () => {
        if (inp.value !== this.raw[k]) { this.raw[k] = inp.value; this.draw(true); }
        else inp.value = this.evalCell(k);
      });
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') inp.blur(); });
    });

    if (fxOn) {
      const c = at(this.finp);
      kira(c.x + c.w / 2 - 12, c.y, { r: 10, life: 0.65 });
      ticks(c.x, c.y - 16, { n: 2, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
      sfx('kachi', c.x, c.y - 26, { size: 62, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('change', { cell: this.active, value: this.raw[this.active] });
    }
  }
}
fx.define('anime-spreadsheet', SakugaSpreadsheet);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
