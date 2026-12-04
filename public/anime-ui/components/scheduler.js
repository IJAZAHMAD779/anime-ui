// Sakuga Scheduler: a weekly time-slot resource grid where clicking slots schedules/toggles events on springs + .
(() => {
function component(fx) {
const { at, esc, ticks, puff, sfx, hollow } = fx;

class SakugaScheduler extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    .grid { display: grid; grid-template-columns: 52px repeat(4, minmax(0, 1fr)); font-size: 12px; }
    .hd { padding: 7px 6px; background: var(--sk-surf, #f4f6fa); border-bottom: 2px solid var(--sk-ink); border-right: 1.5px solid var(--sk-track, #d0d7e3); font-weight: 800; text-align: center; }
    .hd:last-child { border-right: 0; }
    .tm { padding: 10px 6px; background: var(--sk-surf, #f4f6fa); border-bottom: 1.5px solid var(--sk-surf-2, #eaeef5); border-right: 1.5px solid var(--sk-track, #d0d7e3); font-weight: 700; color: var(--sk-dim); text-align: center; }
    .cell { padding: 4px; border-bottom: 1.5px solid var(--sk-surf-2, #eaeef5); border-right: 1.5px solid var(--sk-surf-2, #eaeef5); min-height: 40px; cursor: pointer; display: grid; place-items: center; }
    .cell:hover { background: var(--sk-surf, #f4f6fa); }
    .ev { width: 100%; min-width: 0; padding: 4px 3px; border: 2px solid var(--sk-ink); border-radius: 8px; background: var(--sk-soft); font-size: 11px; font-weight: 800; text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; animation: pop .22s cubic-bezier(.34,1.56,.64,1); }
    .ev.hot { background: var(--sk-acc); color: #fff; }
    @keyframes pop { from { transform: scale(.65); } to { transform: scale(1); } }
    @media (max-width: 420px) {
      .grid { grid-template-columns: 44px repeat(4, minmax(0, 1fr)); font-size: 10.5px; }
      .hd, .tm { padding: 5px 2px; }
      .cell { padding: 2px; }
      .ev { padding: 3px 1px; font-size: 9.5px; border-width: 1.5px; border-radius: 6px; }
    }`;

  render() {
    this.days = ['Mon', 'Tue', 'Wed', 'Thu'];
    this.hours = ['09:00', '11:00', '14:00'];
    this.events = { '0-1': { label: 'Sync', hot: false }, '1-2': { label: 'Review', hot: true }, '2-0': { label: 'Render', hot: false } };
    return `<div class="box"><div class="grid"></div></div>`;
  }

  setup() {
    this.grid = this.$('.grid');
    this.draw();
  }

  draw() {
    let html = `<div class="hd">Time</div>${this.days.map((d) => `<div class="hd">${d}</div>`).join('')}`;
    this.hours.forEach((h, r) => {
      html += `<div class="tm">${h}</div>`;
      this.days.forEach((d, c) => {
        const k = `${r}-${c}`, ev = this.events[k];
        html += `<div class="cell" data-k="${k}" data-d="${d}" data-h="${h}" tabindex="0">${ev ? `<span class="ev${ev.hot ? ' hot' : ''}">${esc(ev.label)}</span>` : ''}</div>`;
      });
    });
    this.grid.innerHTML = html;

    this.grid.querySelectorAll('.cell').forEach((cell) => {
      cell.addEventListener('click', () => {
        const k = cell.dataset.k;
        const pt = at(cell);
        if (this.events[k]) {
          delete this.events[k];
          puff(pt.x, pt.y, { n: 3, size: 6, vx: 0, vy: -8, life: 0.4 });
          this.draw();
          this.emit('change', { action: 'removed', slot: `${cell.dataset.d} ${cell.dataset.h}` });
        } else {
          this.events[k] = { label: 'Cut', hot: true };
          this.draw();
          ticks(pt.x, pt.y - 16, { n: 3, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.32 });
          sfx('kachi', pt.x, pt.y - 24, { size: 60, rot: -0.06, life: 0.48, ...hollow() });
          this.emit('change', { action: 'added', slot: `${cell.dataset.d} ${cell.dataset.h}` });
        }
      });
    });
  }
}
fx.define('anime-scheduler', SakugaScheduler);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
