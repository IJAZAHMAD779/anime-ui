// Sakuga Cron: a 5-field cron schedule builder with human-readable translation &  on preset switch.
(() => {
function component(fx) {
const { at, esc, squashy, ticks, sfx, hollow } = fx;

class SakugaCron extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 340px; }
    .box { padding: 12px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); display: grid; gap: 9px; }
    .expr { padding: 8px 10px; border: 2px solid var(--sk-ink); border-radius: 10px; background: var(--sk-ink, #111418); color: #fff; font: 800 14px/1 ui-monospace, monospace; text-align: center; letter-spacing: .08em; }
    .desc { font-size: 12.5px; font-weight: 700; color: var(--sk-acc); text-align: center; }
    .btns { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; }
    .b { padding: 4px 10px; border: 2px solid var(--sk-ink); border-radius: 99px; background: var(--sk-surf, #f4f6fa); font-size: 11.5px; font-weight: 800; cursor: pointer; will-change: transform; }
    .b.act { background: var(--sk-soft); }`;

  render() {
    this.presets = [
      { expr: '*/5 * * * *', desc: 'Every 5 minutes', lbl: '5m' },
      { expr: '0 9 * * 1-5', desc: 'Weekdays at 09:00', lbl: 'Workdays' },
      { expr: '0 0 * * 0', desc: 'Every Sunday at midnight', lbl: 'Weekly' },
    ];
    this.cur = this.presets[1];
    return `<div class="box">
      <div class="expr">${esc(this.cur.expr)}</div>
      <div class="desc">${esc(this.cur.desc)}</div>
      <div class="btns">${this.presets.map((p, i) => `<button class="b${i === 1 ? ' act' : ''}" type="button" data-i="${i}">${p.lbl}</button>`).join('')}</div>
    </div>`;
  }

  setup() {
    this.expr = this.$('.expr'); this.desc = this.$('.desc');
    this.btns = this.$$('.b');
    this.sqs = this.btns.map((b) => squashy(b, { low: 0.78, wide: 0.24 }));
    this.btns.forEach((b, i) => b.addEventListener('click', () => {
      this.cur = this.presets[i];
      this.expr.textContent = this.cur.expr; this.desc.textContent = this.cur.desc;
      this.btns.forEach((x, j) => x.classList.toggle('act', j === i));
      const c = at(b);
      ticks(c.x, c.y - 14, { n: 2, r: 4, len: 9, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
      sfx('pon', c.x, c.y - 26, { size: 60, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('change', this.cur);
    }));
  }

  frame(dt) { this.sqs.forEach((s) => s.step(dt)); }
}
fx.define('anime-cron', SakugaCron);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
