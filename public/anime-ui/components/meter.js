// Sakuga Meter: a segmented power-level / equalizer meter; clicking levels pops segments with ticks &  at max!
(() => {
function component(fx) {
const { at, Spring, ticks, burst, sfx, hollow } = fx;

class SakugaMeter extends fx.Base {
  static css = `
    .wrap { display: inline-flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 16px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .bars { display: flex; align-items: flex-end; gap: 5px; height: 48px; }
    .seg { width: 16px; border: 2px solid var(--sk-ink); border-radius: 6px; background: var(--sk-surf-2, #eaeef5); cursor: pointer; padding: 0; transition: background .15s; will-change: transform; }
    .seg.on { background: var(--sk-pri); }
    .seg.on.hot { background: var(--sk-acc); }
    .lbl { font: italic 800 12.5px/1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-dim); }`;

  render() {
    this.val = Number(this.getAttribute('value')) || 5;
    this.max = 8;
    return `<div class="wrap" role="group" aria-label="Power level">
      <div class="bars">${Array.from({ length: this.max }, (_, i) => `<button class="seg" type="button" data-v="${i + 1}" style="height:${18 + i * 4}px" aria-label="Level ${i + 1}"></button>`).join('')}</div>
      <span class="lbl"></span>
    </div>`;
  }

  setup() {
    this.segs = this.$$('.seg'); this.lbl = this.$('.lbl');
    this.springs = this.segs.map(() => new Spring(1, 520, 14));
    this.sync();

    this.segs.forEach((s, i) => s.addEventListener('click', () => {
      this.val = i + 1;
      this.sync();
      this.springs[i].x = 1.35;
      const c = at(s);
      ticks(c.x, c.y - 20, { n: 2, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.35 });
      if (this.val === this.max) {
        burst(c.x, c.y, { r: 60, spikes: 11, life: 0.38 });
        sfx('gogo', c.x - 16, c.y - 40, { size: 96, rot: -0.06, life: 0.75 });
      } else {
        sfx('pon', c.x, c.y - 30, { size: 60, rot: -0.06, life: 0.48, ...hollow() });
      }
      this.emit('change', { value: this.val });
    }));
  }

  sync() {
    this.segs.forEach((s, i) => {
      const on = i < this.val;
      s.classList.toggle('on', on);
      s.classList.toggle('hot', on && i >= this.max - 2);
    });
    this.lbl.textContent = `Power: ${this.val}/${this.max}`;
  }

  frame(dt) {
    this.segs.forEach((s, i) => {
      const sc = this.springs[i].step(dt);
      s.style.transform = Math.abs(sc - 1) < 0.002 ? '' : `scaleY(${sc.toFixed(3)})`;
    });
  }
}
fx.define('anime-meter', SakugaMeter);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
