// Sakuga Modal: a dialog that springs in with corner puffs and glints, then shrinks away fast on close.
(() => {
function component(fx) {
const { later, at, esc, icon, Spring, kira, puff, ticks } = fx;

class SakugaModal extends fx.Base {
  static observedAttributes = ['open', 'title'];
  static css = `
    .backdrop { position: fixed; inset: 0; background: color-mix(in srgb, var(--sk-ink) 34%, transparent); z-index: 920; display: none; place-items: center; padding: 16px; }
    .backdrop.vis { display: grid; }
    .dialog { position: relative; width: min(480px, 100%); max-height: calc(100vh - 32px); border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 20px; background: var(--sk-card); box-shadow: var(--sk-sh); display: flex; flex-direction: column; overflow: hidden; will-change: transform; }
    .hd { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 20px; border-bottom: 1.5px solid var(--sk-track, #d0d7e3); }
    .hd h3 { margin: 0; font: italic 800 19px/1.15 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .x { width: 32px; height: 32px; border: 2px solid var(--sk-ink); border-radius: 10px; background: transparent; color: var(--sk-ink); cursor: pointer; display: grid; place-items: center; flex: none; padding: 0; }
    .x .sk-ico { width: 15px; height: 15px; }
    .x:hover { background: var(--sk-surf, #f4f6fa); }
    .x:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }
    .bd { padding: 18px 20px; overflow-y: auto; font-size: 14.5px; line-height: 1.55; }`;

  get isOpen() { return this.hasAttribute('open'); }
  set title(v) { this.setAttribute('title', v); if (this.h3) this.h3.textContent = v; }
  show() { this.setOpen(true); }
  hide() { this.setOpen(false); }

  render() {
    const title = esc(this.getAttribute('title') || 'Dialog');
    return `<div class="backdrop">
      <div class="dialog" role="dialog" aria-modal="true" aria-label="${title}">
        <div class="hd"><h3>${title}</h3><button class="x" type="button" aria-label="Close">${icon('close', 15)}</button></div>
        <div class="bd"><slot>Modal content</slot></div>
      </div>
    </div>`;
  }

  setup() {
    this.bd = this.$('.backdrop'); this.dlg = this.$('.dialog'); this.h3 = this.$('h3'); this.x = this.$('.x');
    this.sc = new Spring(0.88, 760, 32);
    this.x.addEventListener('click', () => this.hide());
    this.bd.addEventListener('click', (e) => { if (e.target === this.bd) this.hide(); });
    this._key = (e) => { if (e.key === 'Escape' && this.isOpen) this.hide(); };
    document.addEventListener('keydown', this._key);
    if (this.isOpen) this.setOpen(true);
  }

  attributeChangedCallback(n) {
    if (!this.ready) return;
    if (n === 'title' && this.h3) this.h3.textContent = this.getAttribute('title') || 'Dialog';
    if (n === 'open') this.setOpen(this.hasAttribute('open'));
  }

  setOpen(v) {
    if (this._setting) return;
    this._setting = true;
    if (v && !this.isOpen) this.setAttribute('open', '');
    if (!v && this.isOpen) this.removeAttribute('open');
    this._setting = false;
    if (v) {
      this.dlg.style.transform = 'scale(.88)';
      this.bd.classList.add('vis');
      this.sc.x = 0.88; this.sc.to = 1;
      fx.wake?.(500);
      this.x.focus({ preventScroll: true });
      later(20, () => {
        if (!this.isOpen) return;
        const c = at(this.dlg);
        // Keep the FX on the frame, not over the content: two corner puffs and a pair of glints.
        puff(c.x - c.w / 2 + 14, c.y - c.h / 2 + 12, { n: 3, size: 8, vx: -24, vy: -18, life: 0.55 });
        puff(c.x + c.w / 2 - 14, c.y + c.h / 2 - 12, { n: 3, size: 8, vx: 24, vy: 18, life: 0.55 });
        kira(c.x - c.w / 2 + 16, c.y - c.h / 2 + 12, { r: 9, life: 0.55 });
        kira(c.x + c.w / 2 - 16, c.y - c.h / 2 + 12, { r: 7, life: 0.5 });
        ticks(c.x, c.y - c.h / 2, { n: 3, r: 10, len: 12, dir: -Math.PI / 2, fan: 0.7, life: 0.32 });
      });
      this.emit('open');
    } else {
      if (!this.bd.classList.contains('vis')) return;
      this.sc.to = 0.9;
      later(110, () => { if (!this.isOpen) this.bd.classList.remove('vis'); });
      this.emit('close');
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('keydown', this._key);
  }

  frame(dt) {
    if (!this.bd.classList.contains('vis')) return;
    const s = Math.max(0.1, this.sc.step(dt));
    this.dlg.style.transform = `scale(${s.toFixed(3)})`;
  }
}
fx.define('anime-modal', SakugaModal);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
