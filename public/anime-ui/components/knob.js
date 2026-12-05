// Sakuga Knob: a rotary dial that follows the pointer's angle, with a conic progress ring, wheel and arrow-key control, and ticks at 100.
(() => {
function component(fx) {
const { clamp, at, ticks, sfx } = fx;

class SakugaKnob extends fx.Base {
  static css = `
    .wrap { display: inline-flex; flex-direction: column; align-items: center; gap: 7px; user-select: none; }
    .dial { --v: .5; position: relative; width: 68px; height: 68px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 99px; background: var(--sk-card); box-shadow: var(--sk-sh); cursor: grab; touch-action: none; display: grid; place-items: center; }
    .dial:active { cursor: grabbing; }
    .dial:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 4px; }
    .arc { position: absolute; inset: -6px; border-radius: inherit; background: conic-gradient(from 225deg, var(--sk-acc) calc(var(--v) * 270deg), var(--sk-track) 0); -webkit-mask: radial-gradient(farthest-side, transparent calc(100% - 5px), #000 calc(100% - 4px)); mask: radial-gradient(farthest-side, transparent calc(100% - 5px), #000 calc(100% - 4px)); pointer-events: none; }
    .ptr { position: absolute; top: 8px; width: 5px; height: 17px; border-radius: 9px; background: var(--sk-acc); transform-origin: 50% 23px; transition: transform .08s linear; }
    .hub { width: 9px; height: 9px; border: 2px solid var(--sk-ink); border-radius: 50%; background: var(--sk-card); }
    .val { font: italic 800 14px/1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-ink); font-variant-numeric: tabular-nums; }
    .val small { font-size: 10px; color: var(--sk-dim); font-style: normal; margin-left: 1px; }`;

  render() {
    this.val = 50;
    const unit = this.getAttribute('unit') || '';
    return `<div class="wrap">
      <div class="dial" role="slider" aria-label="${this.getAttribute('label') || 'Rotary knob'}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" tabindex="0">
        <span class="arc"></span><span class="ptr"></span><span class="hub"></span>
      </div>
      <span class="val"><b class="num">50</b><small>${unit}</small></span>
    </div>`;
  }

  setup() {
    this.dial = this.$('.dial'); this.ptr = this.$('.ptr'); this.num = this.$('.num');
    this.sync();
    let drag = null;

    const angle = (e) => {
      const r = this.dial.getBoundingClientRect();
      return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
    };

    this.dial.addEventListener('pointerdown', (e) => {
      if (e.button != null && e.button !== 0) return;
      this.dial.setPointerCapture(e.pointerId);
      this.dial.focus({ preventScroll: true });
      drag = { id: e.pointerId, a: angle(e), v: this.val, moved: false };
    });
    this.dial.addEventListener('pointermove', (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      let d = angle(e) - drag.a;
      while (d > Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      drag.a = angle(e);
      drag.v = clamp(drag.v + (d / (Math.PI * 1.5)) * 100, 0, 100);
      drag.moved = true;
      this.set(drag.v);
    });
    const end = () => {
      if (!drag) return;
      const moved = drag.moved;
      drag = null;
      if (!moved) return;
      const c = at(this.dial);
      ticks(c.x, c.y - 24, { n: 2, r: 4, len: 9, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
      if (this.val === 100) sfx('gogo', c.x, c.y - 42, { size: 90, rot: -0.06, life: 0.7 });
      this.emit('change', { value: this.val });
    };
    this.dial.addEventListener('pointerup', end);
    this.dial.addEventListener('pointercancel', end);

    this.dial.addEventListener('wheel', (e) => {
      if (this.hasAttribute('disabled')) return;
      e.preventDefault();
      this.set(this.val + (e.deltaY < 0 ? 2 : -2));
      clearTimeout(this._wt);
      this._wt = setTimeout(() => this.emit('change', { value: this.val }), 120);
    }, { passive: false });

    this.dial.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 10 : 1;
      let v = this.val;
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') v += step;
      else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') v -= step;
      else if (e.key === 'PageUp') v += 10;
      else if (e.key === 'PageDown') v -= 10;
      else if (e.key === 'Home') v = 0;
      else if (e.key === 'End') v = 100;
      else return;
      e.preventDefault();
      this.set(v);
      this.emit('change', { value: this.val });
    });
  }

  set(v) {
    const next = Math.round(clamp(v, 0, 100));
    if (next === this.val) { this.sync(); return; }
    this.val = next;
    this.sync();
    this.emit('input', { value: this.val });
  }

  sync() {
    const deg = -135 + (this.val / 100) * 270;
    this.ptr.style.transform = `rotate(${deg}deg)`;
    this.dial.style.setProperty('--v', (this.val / 100).toFixed(4));
    this.num.textContent = this.val;
    this.dial.setAttribute('aria-valuenow', String(this.val));
    this.dial.setAttribute('aria-valuetext', `${this.val}${this.getAttribute('unit') || ''}`);
  }
}
fx.define('anime-knob', SakugaKnob);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
