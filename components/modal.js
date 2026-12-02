// Sakuga Modal: a dialog that springs in with an impact burst behind it, corner puffs & , and shrinks away on close.
(() => {
function component(fx) {
const { later, at, esc, Spring, burst, puff, sfx } = fx;

class SakugaModal extends fx.Base {
  static observedAttributes = ['open', 'title'];
  static css = `
    .backdrop { position: fixed; inset: 0; background: rgba(29, 26, 74, .34); z-index: 920; display: none; place-items: center; padding: 16px; }
    .backdrop.vis { display: grid; }
    .dialog { position: relative; width: min(480px, 100%); max-height: calc(100vh - 32px); border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 20px; background: var(--sk-card); box-shadow: var(--sk-sh); display: flex; flex-direction: column; overflow: hidden; will-change: transform; }
    .hd { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 20px; border-bottom: 1.5px solid var(--sk-track, #d0d7e3); }
    .hd h3 { margin: 0; font: italic 800 19px/1.15 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .x { width: 32px; height: 32px; border: 2px solid var(--sk-ink); border-radius: 10px; background: transparent; font-weight: 800; cursor: pointer; display: grid; place-items: center; flex: none; }
    .x:hover { background: var(--sk-surf, #f4f6fa); }
    .bd { padding: 18px 20px; overflow-y: auto; font-size: 14.5px; line-height: 1.55; }`;

  get isOpen() { return this.hasAttribute('open'); }
  set title(v) { this.setAttribute('title', v); if (this.h3) this.h3.textContent = v; }
  show() { this.setOpen(true); }
  hide() { this.setOpen(false); }

  render() {
    const title = esc(this.getAttribute('title') || 'Dialog');
    return `<div class="backdrop">
      <div class="dialog" role="dialog" aria-modal="true" aria-label="${title}">
        <div class="hd"><h3>${title}</h3><button class="x" type="button" aria-label="Close">&times;</button></div>
        <div class="bd"><slot>Modal content</slot></div>
      </div>
    </div>`;
  }

  setup() {
    this.bd = this.$('.backdrop'); this.dlg = this.$('.dialog'); this.h3 = this.$('h3'); this.x = this.$('.x');
    this.sc = new Spring(0.6, 460, 17);
    this.x.addEventListener('click', () => this.hide());
    this.bd.addEventListener('click', (e) => { if (e.target === this.bd) this.hide(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.isOpen) this.hide(); });
    if (this.isOpen) this.setOpen(true);
  }

  attributeChangedCallback(n) {
    if (!this.ready) return;
    if (n === 'title' && this.h3) this.h3.textContent = this.getAttribute('title') || 'Dialog';
    if (n === 'open') this.setOpen(this.hasAttribute('open'));
  }

  setOpen(v) {
    if (v) {
      this.setAttribute('open', '');
      this.bd.classList.add('vis');
      this.sc.x = 0.65; this.sc.to = 1;
      later(30, () => {
        if (!this.isOpen) return;
        const c = at(this.dlg);
        burst(c.x, c.y, { r: Math.min(130, c.w * 0.4), spikes: 15, life: 0.42 });
        puff(c.x - c.w / 2 + 12, c.y - c.h / 2 + 12, { n: 4, size: 11, vx: -28, vy: -20, life: 0.65 });
        puff(c.x + c.w / 2 - 12, c.y + c.h / 2 - 12, { n: 4, size: 11, vx: 28, vy: 20, life: 0.65 });
        sfx('don', c.x, c.y - c.h / 2 - 22, { size: 120, rot: -0.06, life: 0.8 });
      });
      this.emit('open');
    } else {
      this.removeAttribute('open');
      this.sc.to = 0.72;
      later(140, () => { if (!this.isOpen) this.bd.classList.remove('vis'); });
      this.emit('close');
    }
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
