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
    .lnk { position: relative; z-index: 1; padding: 6px 10px; border: 0; border-radius: 10px; background: transparent; color: var(--sk-ink); font: 700 13px/1.1 inherit; cursor: pointer; will-change: transform; }
    .menu-btn { display: none; place-items: center; width: 34px; height: 30px; padding: 0; border: 2px solid var(--sk-ink); border-radius: 9px; background: var(--sk-surf, #f4f6fa); color: var(--sk-ink); cursor: pointer; }
    .menu-btn svg { width: 15px; height: 15px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; }
    @media (max-width: 520px) {
      nav { flex-wrap: wrap; row-gap: 6px; }
      .brand { flex: 1 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; }
      .menu-btn { display: grid; flex: none; }
      .links { display: none; flex: 1 0 100%; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px; padding: 6px 0 0; border-top: 1.5px dashed var(--sk-soft); }
      nav.open .links { display: grid; }
      .lnk { width: 100%; padding: 8px 10px; text-align: left; }
      .lnk.act { background: var(--sk-soft); }
      .pill { display: none; }
    }`;

  render() {
    this.items = [...this.querySelectorAll('option, a')].map((el) => el.textContent.trim());
    if (!this.items.length) this.items = ['Home', 'Docs', 'Studio'];
    this.idx = 0;
    const brand = esc(this.getAttribute('brand') || 'Anime UI');
    return `<nav aria-label="Site navigation">
      <span class="brand">${brand}</span>
      <button class="menu-btn" type="button" aria-label="Open navigation" aria-expanded="false">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 5h14M3 10h14M3 15h14"/></svg>
      </button>
      <div class="links">
        <span class="pill"></span>
        ${this.items.map((t, i) => `<button class="lnk${i === 0 ? ' act' : ''}" type="button" data-i="${i}">${esc(t)}</button>`).join('')}
      </div>
    </nav>`;
  }

  setup() {
    this.links = this.$$('.lnk'); this.pill = this.$('.pill');
    this.nav = this.$('nav'); this.menuBtn = this.$('.menu-btn');
    this.sqs = this.links.map((b) => squashy(b, { low: 0.8, wide: 0.2 }));
    this.px = new Spring(0, 420, 22); this.pw = new Spring(50, 420, 22);

    requestAnimationFrame(() => this.place(0, true));

    const closeMenu = (restoreFocus) => {
      this.nav.classList.remove('open');
      this.menuBtn.setAttribute('aria-expanded', 'false');
      if (restoreFocus) this.menuBtn.focus();
    };
    this.closeMenu = closeMenu;

    this.menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = !this.nav.classList.contains('open');
      this.nav.classList.toggle('open', open);
      this.menuBtn.setAttribute('aria-expanded', String(open));
      if (open) requestAnimationFrame(() => this.place(this.idx, true));
    });

    this._onOutside = (e) => {
      if (this.nav.classList.contains('open') && !e.composedPath().includes(this)) closeMenu(false);
    };
    this._onKey = (e) => {
      if (e.key === 'Escape' && this.nav.classList.contains('open')) closeMenu(true);
    };
    document.addEventListener('pointerdown', this._onOutside);
    document.addEventListener('keydown', this._onKey);

    this.links.forEach((b, i) => b.addEventListener('click', () => {
      this.idx = i;
      this.links.forEach((link, j) => link.classList.toggle('act', j === i));
      this.place(i, false);
      closeMenu(false);
      const c = at(b);
      ticks(c.x, c.y - 16, { n: 2, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.32 });
      sfx('kachi', c.x, c.y - 28, { size: 62, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('navigate', { index: i, label: this.items[i] });
    }));
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this._onOutside);
    document.removeEventListener('keydown', this._onKey);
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
