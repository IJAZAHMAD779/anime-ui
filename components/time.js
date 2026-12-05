// Sakuga Time: a segmented HH:MM AM/PM picker where stepping digits pops them on springs with ticks & .
(() => {
function component(fx) {
const { at, esc, icon, squashy, Spring, ticks, sfx, hollow } = fx;

class SakugaTime extends fx.Base {
  static formAssociated = true;
  static css = `
    .box { display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .seg { display: flex; flex-direction: column; align-items: center; gap: 2px; }
    .arr { width: 26px; height: 18px; border: 0; border-radius: 6px; background: transparent; color: var(--sk-dim); cursor: pointer; display: grid; place-items: center; padding: 0; }
    .arr .sk-ico { width: 12px; height: 12px; transition: transform .15s ease; }
    .arr.up .sk-ico { transform: rotate(180deg); }
    .arr:active .sk-ico { transform: scale(.8); }
    .arr.up:active .sk-ico { transform: rotate(180deg) scale(.8); }
    .arr:focus-visible { outline: 2px solid var(--sk-acc); outline-offset: 1px; }
    .arr:hover { background: var(--sk-surf, #f4f6fa); color: var(--sk-ink); }
    .num { min-width: 32px; text-align: center; font: italic 800 18px/1 "Avenir Next", "Nunito", system-ui, sans-serif; will-change: transform; }
    .col { font: 800 18px/1 inherit; color: var(--sk-dim); }
    .ampm { padding: 6px 10px; border: 2px solid var(--sk-ink); border-radius: 10px; background: var(--sk-surf, #f4f6fa); font: italic 800 13px/1 "Avenir Next", "Nunito", system-ui, sans-serif; cursor: pointer; will-change: transform; }`;

  get value() { return `${String(this.h).padStart(2, '0')}:${String(this.m).padStart(2, '0')} ${this.pm ? 'PM' : 'AM'}`; }

  render() {
    this.h = 9; this.m = 30; this.pm = false;
    const label = esc(this.getAttribute('label') || 'Time');
    return `<div class="box" role="group" aria-label="${label}">
      <div class="seg">
        <button class="arr up" type="button" data-d="h" data-v="1" aria-label="Increase hour">${icon('chevronDown', 12)}</button>
        <span class="num h">09</span>
        <button class="arr" type="button" data-d="h" data-v="-1" aria-label="Decrease hour">${icon('chevronDown', 12)}</button>
      </div>
      <span class="col">:</span>
      <div class="seg">
        <button class="arr up" type="button" data-d="m" data-v="1" aria-label="Increase minutes">${icon('chevronDown', 12)}</button>
        <span class="num m">30</span>
        <button class="arr" type="button" data-d="m" data-v="-1" aria-label="Decrease minutes">${icon('chevronDown', 12)}</button>
      </div>
      <button class="ampm" type="button">AM</button>
    </div>`;
  }

  setup() {
    this.hEl = this.$('.h'); this.mEl = this.$('.m'); this.apBtn = this.$('.ampm');
    this.sh = new Spring(1, 500, 14); this.sm = new Spring(1, 500, 14);
    this.sqAp = squashy(this.apBtn, { low: 0.78, wide: 0.25 });
    this.sync();

    this.$$('.arr').forEach((b) => b.addEventListener('click', () => {
      const v = Number(b.dataset.v);
      if (b.dataset.d === 'h') {
        this.h = ((this.h - 1 + v + 12) % 12) + 1;
        this.sh.x = 1.32;
      } else {
        this.m = (this.m + v + 60) % 60;
        this.sm.x = 1.32;
      }
      this.sync();
      const c = at(b);
      ticks(c.x, c.y - 10, { n: 2, r: 4, len: 9, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
      this.emit('change', { value: this.value });
    }));

    this.apBtn.addEventListener('click', () => {
      this.pm = !this.pm; this.sync();
      this.sqAp.pop.x = 1.15;
      const c = at(this.apBtn);
      sfx('kachi', c.x, c.y - 26, { size: 64, rot: -0.06, life: 0.5, ...hollow() });
      this.emit('change', { value: this.value });
    });
  }

  sync() {
    this.hEl.textContent = String(this.h).padStart(2, '0');
    this.mEl.textContent = String(this.m).padStart(2, '0');
    this.apBtn.textContent = this.pm ? 'PM' : 'AM';
    this.internals?.setFormValue(this.value);
  }

  frame(dt) {
    this.sqAp.step(dt);
    const sh = this.sh.step(dt), sm = this.sm.step(dt);
    this.hEl.style.transform = Math.abs(sh - 1) < 0.002 ? '' : `scale(${sh.toFixed(3)})`;
    this.mEl.style.transform = Math.abs(sm - 1) < 0.002 ? '' : `scale(${sm.toFixed(3)})`;
  }
}
fx.define('anime-time', SakugaTime);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
