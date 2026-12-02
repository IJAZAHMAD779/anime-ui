// Sakuga Countdown: an animated MM:SS timer that pulses on ticks and fires a burst +  on completion.
(() => {
function component(fx) {
const { at, squashy, Spring, burst, kira, ticks, sfx } = fx;

class SakugaCountdown extends fx.Base {
  static css = `
    .box { display: inline-flex; align-items: center; gap: 12px; padding: 10px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .time { min-width: 68px; font: italic 800 24px/1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-ink); text-align: center; will-change: transform; }
    .btn { padding: 6px 12px; border: 2px solid var(--sk-ink); border-radius: 10px; background: var(--sk-surf, #f4f6fa); font-weight: 800; font-size: 12.5px; cursor: pointer; will-change: transform; }
    .btn.pri { background: var(--sk-acc); color: #fff; }`;

  render() {
    this.total = Math.max(1, Number(this.getAttribute('seconds')) || 5);
    this.rem = this.total; this.running = false;
    return `<div class="box">
      <span class="time" aria-live="polite"></span>
      <button class="btn pri go" type="button">Start</button>
      <button class="btn rst" type="button">Reset</button>
    </div>`;
  }

  setup() {
    this.tEl = this.$('.time'); this.go = this.$('.go'); this.rst = this.$('.rst');
    this.sqGo = squashy(this.go, { low: 0.78, wide: 0.25 });
    this.sqRst = squashy(this.rst, { low: 0.78, wide: 0.25 });
    this.pop = new Spring(1, 500, 14);
    this.back = this.backLayer();
    this.draw();

    this.go.addEventListener('click', () => {
      if (this.rem <= 0) this.rem = this.total;
      this.running = !this.running;
      this.go.textContent = this.running ? 'Pause' : 'Start';
      if (this.running) this.startLoop();
      else clearInterval(this._iv);
    });
    this.rst.addEventListener('click', () => {
      this.running = false; clearInterval(this._iv);
      this.rem = this.total; this.go.textContent = 'Start'; this.draw();
    });
  }
  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this._iv); }

  startLoop() {
    clearInterval(this._iv);
    this._iv = setInterval(() => {
      this.rem--;
      this.pop.x = 1.25;
      fx.wake?.(600);
      this.draw();
      const c = at(this.tEl);
      if (this.rem > 0) {
        ticks(c.x, c.y - 18, { n: 2, r: 4, len: 9, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
      } else {
        clearInterval(this._iv); this.running = false; this.go.textContent = 'Start';
        burst(c.x, c.y, { r: 74, spikes: 13, life: 0.45, layer: this.back });
        kira(c.x + 20, c.y - 18, { r: 12, life: 0.75 });
        sfx('don', c.x, c.y - 44, { size: 112, rot: -0.08, life: 0.85 });
        this.emit('done');
      }
    }, 1000);
  }

  draw() {
    const m = Math.floor(this.rem / 60), s = this.rem % 60;
    this.tEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  frame(dt) {
    this.sqGo.step(dt); this.sqRst.step(dt);
    const p = this.pop.step(dt);
    this.tEl.style.transform = Math.abs(p - 1) < 0.002 ? '' : `scale(${p.toFixed(3)})`;
  }
}
fx.define('anime-countdown', SakugaCountdown);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
