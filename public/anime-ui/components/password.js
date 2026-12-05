// Sakuga Password: a password field with a real show/hide icon, a slash/pop on reveal, dust on type, and a strength bar.
(() => {
function component(fx) {
const { rnd, at, esc, icon, squashy, puff, slash, sfx, hollow } = fx;

class SakugaPassword extends fx.Base {
  static delegates = true;
  static formAssociated = true;
  static css = `
    :host { width: var(--sk-password-width, 240px); }
    .wrap { position: relative; display: flex; align-items: center; }
    input { width: 100%; padding: 10px 44px 10px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); color: var(--sk-ink); font-weight: 700; box-shadow: var(--sk-sh); caret-color: var(--sk-acc); }
    input::placeholder { color: var(--sk-dim); font-weight: 500; }
    .eye { position: absolute; right: 6px; width: 32px; height: 32px; border: 0; border-radius: 10px; background: transparent; color: var(--sk-dim); cursor: pointer; display: grid; place-items: center; will-change: transform; transition: color .16s ease, background .16s ease; }
    .eye .sk-ico { width: 18px; height: 18px; }
    .eye:hover { background: var(--sk-surf, #f4f6fa); color: var(--sk-ink); }
    .eye:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }
    .meter { height: 5px; margin-top: 8px; border-radius: 99px; background: var(--sk-surf-2, #eaeef5); overflow: hidden; }
    .bar { height: 100%; width: 0%; background: var(--sk-acc); transition: width .22s cubic-bezier(.34,1.3,.64,1); }`;

  get value() { return this.inp ? this.inp.value : ''; }
  set value(v) { if (this.inp) { this.inp.value = v ?? ''; this.sync(); } }

  render() {
    const ph = esc(this.getAttribute('placeholder') || 'Enter password');
    return `<div class="wrap">
      <input type="password" placeholder="${ph}" aria-label="Password">
      <button class="eye" type="button" aria-label="Show password" aria-pressed="false" title="Show password">${icon('eye', 18)}</button>
    </div>
    <div class="meter"><div class="bar"></div></div>`;
  }

  setup() {
    this.inp = this.$('input'); this.eye = this.$('.eye'); this.bar = this.$('.bar');
    this.sq = squashy(this.eye, { low: 0.74, wide: 0.25 });

    this.inp.addEventListener('input', () => {
      this.sync();
      const c = at(this.inp, rnd(0.15, 0.7), 0.85);
      puff(c.x, c.y, { n: 2, size: 5.5, vx: rnd(-10, 10), vy: -10, life: 0.35 });
      this.emit('input', { value: this.inp.value });
    });

    this.eye.addEventListener('click', () => {
      const show = this.inp.type === 'password';
      this.inp.type = show ? 'text' : 'password';
      this.eye.innerHTML = icon(show ? 'eyeOff' : 'eye', 18);
      this.eye.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      this.eye.setAttribute('aria-pressed', String(show));
      this.eye.title = show ? 'Hide password' : 'Show password';
      this.sq.pop.x = 1.2;
      const c = at(this.eye);
      slash(c.x, c.y, { len: 36, ang: -0.6, life: 0.3, thick: 7 });
      sfx('kachi', c.x, c.y - 26, { size: 64, rot: -0.06, life: 0.48, ...hollow() });
    });
  }

  sync() {
    if (!this.inp) return;
    const len = this.inp.value.length;
    const pct = Math.min(100, len * 10);
    this.bar.style.width = `${pct}%`;
    this.internals?.setFormValue(this.inp.value);
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-password', SakugaPassword);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
