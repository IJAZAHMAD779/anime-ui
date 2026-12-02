// Sakuga Navbar: a compact top navigation bar where the active pill springs across links with ticks & .
(() => {
function component(fx) {
const { at, esc, squashy, Spring, ticks, sfx, hollow } = fx;

class SakugaNavbar extends fx.Base {
  static fromChildren = true;
  static css = `
    :host { width: 100%; max-width: 440px; }
    nav { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .brand { font: italic 800 15px/1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-ink); white-space: nowrap; }
    .links { position: relative; display: flex; gap: 4px; }
    .pill { position: absolute; top: 0; bottom: 0; border-radius: 10px; background: var(--sk-soft); z-index: 0; pointer-events: none; }
    .lnk { position: relative; z-index: 1; padding: 6px 10px; border: 0; border-radius: 10px; background: transparent; color: var(--sk-ink); font: 700 13px/1.1 inherit; cursor: pointer; will-change: transform; }`;

  render() {
    this.items = [...this.querySelectorAll('option, a')].map((el) => el.textContent.trim());
    if (!this.items.length) this.items = ['Home', 'Docs', 'Studio'];
    this.idx = 0;
    const brand = esc(this.getAttribute('brand') || 'Anime UI');
    return `<nav aria-label="Site navigation">
      <span class="brand">${brand}</span>
      <div class="links">
        <span class="pill"></span>
        ${this.items.map((t, i) => `<button class="lnk" type="button" data-i="${i}">${esc(t)}</button>`).join('')}
      </div>
    </nav>`;
  }

  setup() {
    this.links = this.$$('.lnk'); this.pill = this.$('.pill');
    this.sqs = this.links.map((b) => squashy(b, { low: 0.8, wide: 0.2 }));
    this.px = new Spring(0, 420, 22); this.pw = new Spring(50, 420, 22);

    requestAnimationFrame(() => this.place(0, true));
    this.links.forEach((b, i) => b.addEventListener('click', () => {
      this.idx = i; this.place(i, false);
      const c = at(b);
      ticks(c.x, c.y - 16, { n: 2, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.32 });
      sfx('kachi', c.x, c.y - 28, { size: 62, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('navigate', { index: i, label: this.items[i] });
    }));
  }

  place(i, snap) {
    const b = this.links[i]; if (!b) return;
    this.px.to = b.offsetLeft; this.pw.to = b.offsetWidth;
    if (snap) { this.px.x = this.px.to; this.pw.x = this.pw.to; }
  }

  frame(dt) {
    this.sqs.forEach((s) => s.step(dt));
    this.pill.style.left = `${this.px.step(dt).toFixed(1)}px`;
    this.pill.style.width = `${this.pw.step(dt).toFixed(1)}px`;
  }
}
fx.define('anime-navbar', SakugaNavbar);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
