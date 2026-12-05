// Sakuga OTP: a 4-6 digit code input where each digit pops in with dust, and a complete code fires a burst, then auto-clears for the next code.
(() => {
function component(fx) {
const { at, esc, Spring, puff, burst, kira, ticks, sfx, hollow } = fx;

class SakugaOtp extends fx.Base {
  static delegates = true;
  static formAssociated = true;
  static observedAttributes = ['length', 'disabled', 'value'];
  static css = `
    .row { display: inline-flex; gap: 8px; }
    input { width: 44px; height: 52px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 13px; background: var(--sk-card); color: var(--sk-ink); font: italic 800 22px/1 "Avenir Next", "Nunito", system-ui, sans-serif; text-align: center; box-shadow: var(--sk-sh); caret-color: var(--sk-acc); will-change: transform; }
    input.filled { border-color: var(--sk-pri); background: var(--sk-surf, #f4f6fa); }
    input:disabled { opacity: .45; cursor: not-allowed; }`;

  get len() { return Math.min(8, Math.max(3, Number(this.getAttribute('length')) || 4)); }
  get value() { return this.boxes ? this.boxes.map((b) => b.value).join('') : ''; }
  set value(v) {
    const s = String(v ?? '').slice(0, this.len);
    this.boxes?.forEach((b, i) => { b.value = s[i] || ''; b.classList.toggle('filled', !!b.value); });
    this.internals?.setFormValue(this.value);
  }

  render() {
    const label = esc(this.getAttribute('label') || 'Verification code');
    const val = (this.getAttribute('value') || '').replace(/\D/g, '').slice(0, this.len);
    return `<div class="row" role="group" aria-label="${label}">
      ${Array.from({ length: this.len }, (_, i) => `<input type="text" inputmode="numeric" maxlength="1" value="${esc(val[i] || '')}" class="${val[i] ? 'filled' : ''}" aria-label="Digit ${i + 1}">`).join('')}
    </div>`;
  }

  setup() {
    this.boxes = this.$$('input');
    this.springs = this.boxes.map(() => new Spring(1, 520, 14));
    this.back = this.backLayer();
    this.internals?.setFormValue(this.value);

    this.boxes.forEach((b, i) => {
      b.addEventListener('input', () => {
        const clean = b.value.replace(/\D/g, '').slice(-1);
        b.value = clean;
        b.classList.toggle('filled', !!clean);
        this._done = false;
        clearTimeout(this._resetT);
        if (clean) {
          this.springs[i].x = 1.28;
          const c = at(b);
          puff(c.x, c.y + 22, { n: 3, size: 6.5, vx: 0, vy: 12, life: 0.45 });
          ticks(c.x, c.y - 24, { n: 2, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.32 });
          if (i < this.len - 1) this.boxes[i + 1].focus();
        }
        this.checkDone();
      });
      b.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !b.value && i > 0) {
          this.boxes[i - 1].focus();
          this.boxes[i - 1].value = '';
          this.boxes[i - 1].classList.remove('filled');
          this.checkDone();
        }
      });
      b.addEventListener('paste', (e) => {
        e.preventDefault();
        const txt = (e.clipboardData?.getData('text') || '').replace(/\D/g, '').slice(0, this.len);
        if (!txt) return;
        this.value = txt;
        this.boxes[Math.min(txt.length, this.len - 1)].focus();
        this.checkDone(true);
      });
    });
  }

  attributeChangedCallback(name, _old, v) {
    if (name === 'value' && this.boxes) this.value = v;
  }

  checkDone(fromPaste) {
    const val = this.value;
    this.internals?.setFormValue(val);
    this.emit('input', { value: val });
    if (val.length === this.len && !this._done) {
      this._done = true;
      const c = at(this.$('.row'));
      burst(c.x, c.y, { r: 78, spikes: 13, life: 0.42, layer: this.back });
      sfx('don', c.x, c.y - 54, { size: 136, rot: -0.08, life: 0.85 });
      this.boxes.forEach((b, idx) => {
        this.springs[idx].x = 1.24;
        const bc = at(b, 0.85, 0.15);
        kira(bc.x, bc.y, { r: 10, life: 0.7 });
      });
      this.emit('complete', { value: val });
      this.emit('change', { value: val });
      // Keep the completed code readable for a beat, then clear the row and hand focus back for the next one.
      clearTimeout(this._resetT);
      this._resetT = setTimeout(() => this.resetBoxes(), 900);
    } else if (fromPaste) {
      const c = at(this.boxes[0]);
      sfx('kachi', c.x, c.y - 30, { size: 70, life: 0.55, ...hollow() });
    }
  }

  resetBoxes() {
    if (!this.boxes?.length) return;
    this._done = false;
    this.boxes.forEach((b, i) => {
      b.value = '';
      b.classList.remove('filled');
      this.springs[i].x = 0.82;
      this.springs[i].to = 1;
    });
    this._done = false;
    this.internals?.setFormValue('');
    this.emit('input', { value: '' });
    this.boxes[0]?.focus();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearTimeout(this._resetT);
  }

  frame(dt) {
    this.boxes.forEach((b, i) => {
      const s = this.springs[i].step(dt);
      b.style.transform = Math.abs(s - 1) < 0.002 ? '' : `scale(${s.toFixed(3)})`;
    });
  }
}
fx.define('anime-otp', SakugaOtp);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
