// Sakuga TOTP: a rotating 6-digit MFA authenticator card with countdown bar & one-click copy ().
(() => {
function component(fx) {
const { at, squashy, kira, sfx, hollow } = fx;

class SakugaTotp extends fx.Base {
  static css = `
    .box { display: inline-flex; align-items: center; gap: 12px; padding: 10px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); cursor: pointer; will-change: transform; }
    .code { font: italic 800 22px/1 ui-monospace, monospace; letter-spacing: .12em; color: var(--sk-ink); }
    .ring { width: 28px; height: 28px; border-radius: 99px; border: 3px solid var(--sk-acc); display: grid; place-items: center; font-size: 11px; font-weight: 800; color: var(--sk-acc); }`;

  render() {
    this.code = '482 910'; this.sec = 24;
    return `<button class="box" type="button" aria-label="Copy 2FA code">
      <span class="code">${this.code}</span>
      <span class="ring">${this.sec}</span>
    </button>`;
  }

  setup() {
    this.box = this.$('.box'); this.codeEl = this.$('.code'); this.ring = this.$('.ring');
    this.sq = squashy(this.box, { low: 0.8, wide: 0.24 });
    this._iv = setInterval(() => {
      this.sec--;
      if (this.sec <= 0) {
        this.sec = 30;
        const n = Math.floor(100000 + Math.random() * 899999);
        this.code = `${String(n).slice(0, 3)} ${String(n).slice(3)}`;
        this.codeEl.textContent = this.code;
      }
      this.ring.textContent = this.sec;
    }, 1000);

    this.box.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(this.code.replace(/\s/g, '')); } catch {}
      const c = at(this.box);
      kira(c.x + c.w / 2 - 10, c.y - 10, { r: 10, life: 0.65 });
      sfx('kachi', c.x, c.y - 28, { size: 60, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('copy', { code: this.code.replace(/\s/g, '') });
    });
  }
  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this._iv); }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-totp', SakugaTotp);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
