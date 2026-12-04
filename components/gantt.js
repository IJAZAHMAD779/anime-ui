// Sakuga Gantt: an interactive project timeline where dragging task bars fires speed lines &  on release.
(() => {
function component(fx) {
const { clamp, at, esc, lines, sfx, hollow } = fx;

class SakugaGantt extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    .hd { display: grid; grid-template-columns: 110px 1fr; border-bottom: 2px solid var(--sk-ink); background: var(--sk-surf, #f4f6fa); font-size: 11.5px; font-weight: 800; color: var(--sk-dim); }
    .hd > div { padding: 7px 10px; }
    .days { display: grid; grid-template-columns: repeat(7, 1fr); text-align: center; border-left: 1.5px solid var(--sk-track, #d0d7e3); }
    .row { display: grid; grid-template-columns: 110px 1fr; border-bottom: 1.5px solid var(--sk-surf-2, #eaeef5); align-items: center; }
    .row:last-child { border-bottom: 0; }
    .name { padding: 10px; font-size: 12.5px; font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .lane { position: relative; height: 38px; border-left: 1.5px solid var(--sk-track, #d0d7e3); touch-action: none; }
    .bar { position: absolute; top: 7px; height: 24px; border: 2px solid var(--sk-ink); border-radius: 8px; background: var(--sk-soft); cursor: grab; display: flex; align-items: center; padding: 0 8px; font-size: 11px; font-weight: 800; user-select: none; }
    .bar.pri { background: var(--sk-acc); color: #fff; }
    .bar:active { cursor: grabbing; }
    @media (max-width: 420px) {
      .hd, .row { grid-template-columns: 120px minmax(0, 1fr); }
      .hd > div { padding: 6px; }
      .name { padding: 8px 6px; font-size: 11px; }
      .bar { padding: 0; font-size: 0; }
    }`;

  render() {
    this.tasks = [
      { id: 1, name: 'Storyboards', start: 5, width: 32, pri: false },
      { id: 2, name: 'Key Animation', start: 28, width: 42, pri: true },
      { id: 3, name: 'VFX Composite', start: 58, width: 34, pri: false },
    ];
    return `<div class="box">
      <div class="hd"><div>Task</div><div class="days"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span></div></div>
      <div class="rows"></div>
    </div>`;
  }

  setup() {
    this.rowsEl = this.$('.rows');
    this.draw();
  }

  draw() {
    this.rowsEl.innerHTML = this.tasks.map((t, i) => `
      <div class="row">
        <div class="name">${esc(t.name)}</div>
        <div class="lane" data-i="${i}">
          <div class="bar${t.pri ? ' pri' : ''}" style="left:${t.start}%;width:${t.width}%" data-i="${i}">${esc(t.name)}</div>
        </div>
      </div>`).join('');

    this.rowsEl.querySelectorAll('.bar').forEach((bar) => {
      let drag = false, startX = 0, origStart = 0;
      bar.addEventListener('pointerdown', (e) => {
        drag = true; startX = e.clientX;
        origStart = this.tasks[Number(bar.dataset.i)].start;
        bar.setPointerCapture(e.pointerId);
      });
      bar.addEventListener('pointermove', (e) => {
        if (!drag) return;
        const lane = bar.parentElement.getBoundingClientRect();
        const t = this.tasks[Number(bar.dataset.i)];
        const deltaPct = ((e.clientX - startX) / lane.width) * 100;
        t.start = Math.round(clamp(origStart + deltaPct, 0, 100 - t.width));
        bar.style.left = `${t.start}%`;
        if (Math.abs(e.movementX) > 4) {
          const c = at(bar);
          lines(c.x, c.y, { n: 3, dir: e.movementX > 0 ? Math.PI : 0, len: 18, spread: 10, life: 0.2 });
        }
      });
      bar.addEventListener('pointerup', () => {
        if (!drag) return;
        drag = false;
        const t = this.tasks[Number(bar.dataset.i)];
        const c = at(bar);
        sfx('pon', c.x, c.y - 24, { size: 62, rot: -0.06, life: 0.5, ...hollow() });
        this.emit('change', { task: t.name, start: t.start });
      });
    });
  }
}
fx.define('anime-gantt', SakugaGantt);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
