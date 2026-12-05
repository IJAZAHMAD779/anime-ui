// Sakuga Toggle: a switch whose flip is a drawn animation, not a simulation.
// Turn it on and the knob smears across with a torn tail, slams into the end and throws up a splash crown, and the track floods,
// sloshes and settles with a glint. Turn it off and the dash plays back. 43 frames, painted with GPT Image from a sheet of keyframes,
// played at 30 a second. The frames are inside this file as one sprite sheet (about 350 KB), so there is nothing else to fetch.
//
// One file, no dependencies. Load it with a script tag and use <anime-toggle label="Notifications"></anime-toggle>.
// Read el.checked. It fires change when someone flips it. With a name, it is sent with its form like a checkbox.
(() => {
function component(fx) {
const N = 43, FPS = 30, FW = 300, FH = 325, COLS = 8;
const ON = Array.from({ length: N }, (_, i) => i), OFF = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1, 0];
let sheet = null;   // one decoded image for every toggle on the page
const getSheet = () => sheet || (sheet = Object.assign(new Image(), { src: SHEET }));
const hue = (c) => {
  const s = String(c).trim();
  const m = s.match(/^#([0-9a-f]{3,8})$/i);
  let r, g, b;
  if (m) {
    const h = m[1].length < 6 ? m[1].split('').map((x) => x + x).join('') : m[1];
    r = parseInt(h.slice(0, 2), 16); g = parseInt(h.slice(2, 4), 16); b = parseInt(h.slice(4, 6), 16);
  } else {
    const q = s.match(/rgba?\(([^)]+)\)/i);
    if (!q) return null;
    [r, g, b] = q[1].split(/[\s,\/]+/).map(Number);
  }
  if ([r, g, b].some((n) => !Number.isFinite(n))) return null;
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  if (!d) return 0;
  let h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return (h * 60 + 360) % 360;
};

class SakugaToggle extends fx.Base {
  static delegates = true;
  static formAssociated = true;
  static observedAttributes = ['checked', 'disabled', 'label'];
  static css = `
    :host { width: 108px; height: 54px; margin: 89px 21px 20px; }   /* the drawing is bigger than the button: this keeps room for all of it */
    .tog { position: relative; display: block; width: 108px; height: 54px; padding: 0; border: 0; border-radius: 27px; background: none; cursor: pointer; }
    .tog:disabled { cursor: not-allowed; opacity: .5; }
    canvas { position: absolute; left: 50%; top: 50%; width: 150px; height: 162.5px; margin: -115.6px 0 0 -75px; pointer-events: none; transition: filter .2s ease; }`;
  get checked() { return this.hasAttribute('checked'); }
  set checked(v) { this.toggleAttribute('checked', !!v); }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(v) { this.toggleAttribute('disabled', !!v); }
  get value() { return this.getAttribute('value') || 'on'; }
  attributeChangedCallback(name) {
    if (!this.b) return;
    if (name === 'checked') { const on = this.checked; this.b.setAttribute('aria-checked', String(on)); if (!this.flipping) { this.seq = [on ? N - 1 : 0]; this.pos = 0; } this.form(); }
    if (name === 'disabled') this.b.disabled = this.disabled;
    if (name === 'label') this.b.setAttribute('aria-label', this.getAttribute('label') || 'Toggle');
  }
  form() { this.internals.setFormValue(this.checked ? this.value : null); }
  render() {
    return `<button class="tog" type="button" role="switch" part="switch" aria-checked="${this.checked}" aria-label="${fx.esc(this.getAttribute('label') || 'Toggle')}"${this.disabled ? ' disabled' : ''}><canvas width="${FW}" height="${FH}" aria-hidden="true"></canvas></button>`;
  }
  setup() {
    this.b = this.$('.tog'); this.cv = this.$('canvas'); this.c = this.cv.getContext('2d');
    this.seq = [this.checked ? N - 1 : 0]; this.pos = 0; this.acc = 0; this.shown = -1;
    const img = getSheet(); if (!img.complete) img.addEventListener('load', () => this.draw(this.cur()), { once: true });
    this.b.addEventListener('click', () => this.flip());
    // The sheet is painted in a fixed purple: tint it into the live accent so a theme change actually reaches it.
    this.tintC = Object.assign(document.createElement('canvas'), { width: FW, height: FH });
    this.tintG = this.tintC.getContext('2d');
    const test = this.c.createImageData(1, 1) && this.c;
    test.globalCompositeOperation = 'color';
    this.canTint = test.globalCompositeOperation === 'color';
    test.globalCompositeOperation = 'source-over';
    this.tint();
    this._themeObs = new MutationObserver(() => this.tint());
    this._themeObs.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
    this.form();
  }
  tint() {
    this.accent = fx.token('--sk-acc', fx.P.accent, this);
    if (!this.accent) return;
    if (!this.canTint) {
      const h = hue(this.accent);
      this.cv.style.filter = h == null ? '' : `hue-rotate(${Math.round(h - 248)}deg) saturate(1.1)`;
    }
    this.shown = -1;
    this.draw(this.cur());
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    this._themeObs?.disconnect();
  }
  // what a click does: flip it and play the drawing
  flip() {
    if (this.disabled) return; const on = !this.checked;
    this.flipping = true; this.checked = on; this.flipping = false;
    this.seq = on ? ON : OFF; this.pos = fx.calm ? this.seq.length - 1 : 0; this.acc = 0; this.draw(this.cur());
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }
  cur() { return this.seq[Math.min(this.seq.length - 1, this.pos)]; }
  draw(i) {
    const img = getSheet(); if (!img.complete || !img.naturalWidth) return;
    const sx = (i % COLS) * FW, sy = Math.floor(i / COLS) * FH;
    if (this.canTint && this.accent) {
      const t = this.tintG;
      t.setTransform(1, 0, 0, 1, 0, 0);
      t.clearRect(0, 0, FW, FH);
      t.drawImage(img, sx, sy, FW, FH, 0, 0, FW, FH);
      t.globalCompositeOperation = 'color';
      t.fillStyle = this.accent;
      t.globalAlpha = .92;
      t.fillRect(0, 0, FW, FH);
      t.globalAlpha = 1;
      // Restore the drawing's own soft edge now that only its colour has changed.
      t.globalCompositeOperation = 'destination-in';
      t.drawImage(img, sx, sy, FW, FH, 0, 0, FW, FH);
      t.globalCompositeOperation = 'source-over';
      this.c.clearRect(0, 0, FW, FH);
      this.c.drawImage(this.tintC, 0, 0);
    } else {
      this.c.clearRect(0, 0, FW, FH);
      this.c.drawImage(img, sx, sy, FW, FH, 0, 0, FW, FH);
    }
    this.shown = i;
  }
  frame(dt) {
    if (this.pos < this.seq.length - 1) { fx.wake?.(200); this.acc += dt * FPS; while (this.acc >= 1 && this.pos < this.seq.length - 1) { this.acc -= 1; this.pos++; } }
    if (this.cur() !== this.shown) this.draw(this.cur());
  }
}
fx.define('anime-toggle', SakugaToggle);
}

const SHEET = '/anime-ui/toggle-sheet.webp';
// <<< frames
if (window.SakugaFX) component(window.SakugaFX);
})();
