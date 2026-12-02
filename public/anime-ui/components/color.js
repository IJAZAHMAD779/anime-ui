// Sakuga Color: a swatch picker where picking a colour squashes the swatch, fires a ring, ticks & kira glint.
(() => {
function component(fx) {
const { at, esc, Spring, ring, ticks, kira, sfx, hollow } = fx;

class SakugaColor extends fx.Base {
  static delegates = true;
  static formAssociated = true;
  static observedAttributes = ['value'];
  static css = `
    .row { display: inline-flex; flex-wrap: wrap; gap: 10px; padding: 6px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .sw { width: 32px; height: 32px; border: 2.5px solid var(--sk-ink); border-radius: 10px; cursor: pointer; position: relative; padding: 0; will-change: transform; }
    .sw[aria-checked="true"] { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }`;

  get value() { return this._val; }
  set value(v) { this._val = v; this.sync(); }

  render() {
    this.colors = (this.getAttribute('colors') || '#ff5fa8,#8f8df7,#1d1a4a,#00c2a8,#ffb703,#ef476f').split(',').map((s) => s.trim());
    this._val = this.getAttribute('value') || this.colors[0];
    const label = esc(this.getAttribute('label') || 'Color');
    return `<div class="row" role="radiogroup" aria-label="${label}">
      ${this.colors.map((c, i) => `<button class="sw" type="button" role="radio" data-i="${i}" data-c="${esc(c)}" aria-label="${esc(c)}" style="background:${esc(c)}"></button>`).join('')}
    </div>`;
  }

  setup() {
    this.btns = this.$$('.sw');
    this.springs = this.btns.map(() => new Spring(1, 520, 14));
    this.sync();

    this.btns.forEach((b, i) => b.addEventListener('click', () => {
      this._val = b.dataset.c;
      this.sync();
      this.springs[i].x = 0.72;
      const c = at(b);
      ring(c.x, c.y, { rx: 22, ry: 22, life: 0.42, w: 3.5 });
      ticks(c.x, c.y - 18, { n: 3, r: 6, len: 12, dir: -Math.PI / 2, fan: 0.55, life: 0.38 });
      kira(c.x + 12, c.y - 12, { r: 10, life: 0.7 });
      sfx('kachi', c.x, c.y - 34, { size: 70, rot: -0.08, life: 0.55, ...hollow() });
      this.emit('change', { value: this._val });
    }));
  }

  sync() {
    this.btns?.forEach((b) => b.setAttribute('aria-checked', String(b.dataset.c === this._val)));
    this.internals?.setFormValue(this._val);
  }

  frame(dt) {
    this.btns.forEach((b, i) => {
      const s = this.springs[i].step(dt);
      b.style.transform = Math.abs(s - 1) < 0.002 ? '' : `scale(${s.toFixed(3)})`;
    });
  }
}
fx.define('anime-color', SakugaColor);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
