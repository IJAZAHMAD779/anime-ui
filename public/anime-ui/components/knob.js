// Sakuga Knob: a studio rotary dial (0-100) dragged vertically with ticks &  at 100!
(() => {
function component(fx) {
const { clamp, at, ticks, sfx } = fx;

class SakugaKnob extends fx.Base {
  static css = `
    .wrap { display: inline-flex; flex-direction: column; align-items: center; gap: 6px; user-select: none; }
    .dial { position: relative; width: 64px; height: 64px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 99px; background: var(--sk-card); box-shadow: var(--sk-sh); cursor: ns-resize; touch-action: none; display: grid; place-items: center; }
    .ptr { position: absolute; top: 8px; width: 5px; height: 16px; border-radius: 9px; background: var(--sk-acc); transform-origin: 50% 21px; }
    .val { font: italic 800 14px/1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-ink); }`;

  render() {
    this.val = 50;
    return `<div class="wrap">
      <div class="dial" role="slider" aria-label="Rotary knob" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" tabindex="0">
        <span class="ptr"></span>
      </div>
      <span class="val">50</span>
    </div>`;
  }

  setup() {
    this.dial = this.$('.dial'); this.ptr = this.$('.ptr'); this.valEl = this.$('.val');
    this.sync();
    let drag = false, sy = 0, sv = 50;

    this.dial.addEventListener('pointerdown', (e) => { drag = true; sy = e.clientY; sv = this.val; this.dial.setPointerCapture(e.pointerId); });
    this.dial.addEventListener('pointermove', (e) => {
      if (!drag) return;
      this.val = Math.round(clamp(sv + (sy - e.clientY) * 0.8, 0, 100));
      this.sync();
      this.emit('input', { value: this.val });
    });
    this.dial.addEventListener('pointerup', () => {
      if (!drag) return;
      drag = false;
      const c = at(this.dial);
      ticks(c.x, c.y - 24, { n: 2, r: 4, len: 9, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
      if (this.val === 100) sfx('gogo', c.x, c.y - 42, { size: 90, rot: -0.06, life: 0.7 });
      this.emit('change', { value: this.val });
    });
  }

  sync() {
    const deg = -135 + (this.val / 100) * 270;
    this.ptr.style.transform = `rotate(${deg}deg)`;
    this.valEl.textContent = this.val;
    this.dial.setAttribute('aria-valuenow', String(this.val));
  }
}
fx.define('anime-knob', SakugaKnob);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
