// Anime Drawer: a quick slide-over side panel that streaks in with speed lines and lands with dust puffs.
(() => {
function component(fx) {
const { later, at, esc, icon, Spring, puff, lines } = fx;

class SakugaDrawer extends fx.Base {
  static observedAttributes = ['open', 'title'];
  static css = `
    .backdrop { position: fixed; inset: 0; background: color-mix(in srgb, var(--sk-ink) 28%, transparent); z-index: 900; display: none; backdrop-filter: blur(1.5px); }
    .backdrop.vis { display: block; }
    .panel { position: fixed; top: 12px; right: 12px; bottom: 12px; width: min(360px, calc(100vw - 24px)); border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 20px; background: var(--sk-card); box-shadow: var(--sk-sh); z-index: 901; display: none; flex-direction: column; overflow: hidden; will-change: transform; }
    .panel.vis { display: flex; }
    .hd { display: flex; align-items: center; justify-content: space-between; padding: 16px 18px; border-bottom: 1.5px solid var(--sk-track, #d0d7e3); }
    .hd h3 { margin: 0; font: italic 800 18px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .x { width: 32px; height: 32px; border: 2px solid var(--sk-ink); border-radius: 10px; background: transparent; color: var(--sk-ink); cursor: pointer; display: grid; place-items: center; padding: 0; }
    .x .sk-ico { width: 15px; height: 15px; }
    .x:hover { background: var(--sk-surf, #f4f6fa); }
    .x:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }
    .bd { flex: 1; padding: 18px; overflow-y: auto; }`;

  get isOpen() { return this.hasAttribute('open'); }
  show() { this.setOpen(true); }
  hide() { this.setOpen(false); }

  render() {
    const title = esc(this.getAttribute('title') || 'Anime Drawer');
    return `<div class="backdrop"></div>
      <aside class="panel" role="dialog" aria-modal="true" aria-label="${title}">
        <div class="hd"><h3>${title}</h3><button class="x" type="button" aria-label="Close">${icon('close', 15)}</button></div>
        <div class="bd"><slot>Slide-over panel content goes here.</slot></div>
      </aside>`;
  }

  setup() {
    this.bd = this.$('.backdrop'); this.panel = this.$('.panel'); this.x = this.$('.x');
    this.tx = new Spring(420, 900, 38);
    this.x.addEventListener('click', () => this.hide());
    this.bd.addEventListener('click', () => this.hide());
    this._key = (e) => { if (e.key === 'Escape' && this.isOpen) this.hide(); };
    document.addEventListener('keydown', this._key);
    if (this.isOpen) this.setOpen(true);
  }

  attributeChangedCallback(n) {
    if (n === 'open' && this.ready) this.setOpen(this.hasAttribute('open'));
  }

  setOpen(v) {
    if (this._setting) return;
    this._setting = true;
    if (v && !this.isOpen) this.setAttribute('open', '');
    if (!v && this.isOpen) this.removeAttribute('open');
    this._setting = false;
    if (v) {
      this.panel.style.transform = 'translateX(420px)';
      this.bd.classList.add('vis'); this.panel.classList.add('vis');
      this.tx.x = 420; this.tx.to = 0;
      fx.wake?.(700);
      this.x.focus({ preventScroll: true });
      later(60, () => {
        if (!this.isOpen) return;
        const c = at(this.panel, 0, 0.5);
        lines(c.x + 20, c.y, { n: 7, dir: 0, len: 50, spread: 90, life: 0.3 });
        puff(c.x, c.y - 80, { n: 4, size: 10, vx: -20, vy: -14, life: 0.6 });
        puff(c.x, c.y + 80, { n: 4, size: 10, vx: -20, vy: 14, life: 0.6 });
      });
      this.emit('open');
    } else {
      if (!this.panel.classList.contains('vis')) return;
      this.tx.to = 440;
      later(150, () => {
        if (!this.isOpen) { this.bd.classList.remove('vis'); this.panel.classList.remove('vis'); }
      });
      this.emit('close');
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('keydown', this._key);
  }

  frame(dt) {
    if (!this.panel.classList.contains('vis')) return;
    const x = this.tx.step(dt);
    this.panel.style.transform = `translateX(${x.toFixed(1)}px)`;
  }
}
fx.define('anime-drawer', SakugaDrawer);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
