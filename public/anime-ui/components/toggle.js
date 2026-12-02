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

class SakugaToggle extends fx.Base {
  static delegates = true;
  static formAssociated = true;
  static observedAttributes = ['checked', 'disabled', 'label'];
  static css = `
    :host { width: 108px; height: 54px; margin: 89px 21px 20px; }   /* the drawing is bigger than the button: this keeps room for all of it */
    .tog { position: relative; display: block; width: 108px; height: 54px; padding: 0; border: 0; border-radius: 27px; background: none; cursor: pointer; }
    .tog:disabled { cursor: not-allowed; opacity: .5; }
    canvas { position: absolute; left: 50%; top: 50%; width: 150px; height: 162.5px; margin: -115.6px 0 0 -75px; pointer-events: none; }`;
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
    this.b = this.$('.tog'); this.c = this.$('canvas').getContext('2d');
    this.seq = [this.checked ? N - 1 : 0]; this.pos = 0; this.acc = 0; this.shown = -1;
    const img = getSheet(); if (!img.complete) img.addEventListener('load', () => this.draw(this.cur()), { once: true });
    this.b.addEventListener('click', () => this.flip());
    this.form();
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
    this.c.clearRect(0, 0, FW, FH); this.c.drawImage(img, (i % COLS) * FW, Math.floor(i / COLS) * FH, FW, FH, 0, 0, FW, FH); this.shown = i;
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
