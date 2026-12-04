// Sakuga Context Menu: right-click (or click) zone that pops a floating action menu with speed lines & .
(() => {
function component(fx) {
const { later, at, esc, Spring, lines, ticks, sfx, hollow } = fx;

class SakugaContext extends fx.Base {
  static fromChildren = true;
  static css = `
    .zone { position: relative; padding: 20px 24px; border: 2px dashed var(--sk-soft); border-radius: var(--sk-r); background: var(--sk-surf, #f4f6fa); color: var(--sk-dim); font-weight: 700; font-size: 13.5px; text-align: center; cursor: context-menu; user-select: none; }
    .menu { position: fixed; min-width: 170px; padding: 6px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 14px; background: var(--sk-card); box-shadow: var(--sk-sh); z-index: 950; display: none; transform-origin: top left; }
    .menu.vis { display: block; }
    .it { width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; border: 0; border-radius: 9px; background: transparent; color: var(--sk-ink); font-weight: 700; font-size: 13.5px; cursor: pointer; text-align: left; }
    .it:hover, .it:focus-visible { background: var(--sk-surf, #f4f6fa); }
    .zone:focus-visible, .it:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }
    .it.danger { color: var(--sk-acc); }`;

  render() {
    this.items = [...this.querySelectorAll('option')].map((o) => ({
      label: o.textContent.trim(),
      value: o.getAttribute('value') || o.textContent.trim(),
      danger: o.hasAttribute('danger'),
    }));
    if (!this.items.length) this.items = [{ label: 'Duplicate', value: 'dup' }, { label: 'Inspect VFX', value: 'inspect' }, { label: 'Delete', value: 'del', danger: true }];
    const hint = esc(this.getAttribute('label') || 'Right-click (or tap) here for context menu');
    return `<div class="zone" tabindex="0" role="button" aria-haspopup="menu" aria-expanded="false" aria-controls="sk-context-menu">${hint}</div>
      <div class="menu" id="sk-context-menu" role="menu" aria-label="Context actions">
        ${this.items.map((it, i) => `<button class="it${it.danger ? ' danger' : ''}" type="button" role="menuitem" data-i="${i}" tabindex="-1">${esc(it.label)}</button>`).join('')}
      </div>`;
  }

  setup() {
    this.zone = this.$('.zone'); this.menu = this.$('.menu');
    this.sc = new Spring(0, 520, 17); this.open = false;

    const showAt = (cx, cy, focusItem = false) => {
      this.open = true;
      this.zone.setAttribute('aria-expanded', 'true');
      this.menu.style.left = `${Math.min(innerWidth - 190, Math.max(10, cx))}px`;
      this.menu.style.top = `${Math.min(innerHeight - 160, Math.max(10, cy))}px`;
      this.menu.classList.add('vis');
      this.sc.x = 0.65; this.sc.to = 1;
      if (focusItem) this.$$('.it')[0]?.focus();
      lines(cx + scrollX, cy + scrollY, { n: 4, dir: -0.7, len: 24, spread: 12, life: 0.25 });
      sfx('kachi', cx + scrollX + 44, cy + scrollY - 12, { size: 68, rot: 0.08, life: 0.55, ...hollow() });
    };

    this.zone.addEventListener('contextmenu', (e) => { e.preventDefault(); showAt(e.clientX, e.clientY, true); });
    this.zone.addEventListener('click', (e) => showAt(e.clientX, e.clientY, true));
    this.zone.addEventListener('keydown', (e) => {
      const menuKey = e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10');
      if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'ArrowDown' && !menuKey) return;
      e.preventDefault();
      const r = this.zone.getBoundingClientRect();
      showAt(menuKey ? r.left + 18 : r.left + 12, menuKey ? r.top + 18 : r.bottom - 6, true);
    });
    this.$$('.it').forEach((btn, i) => btn.addEventListener('click', () => {
      const c = at(btn);
      ticks(c.x + c.w / 2, c.y, { n: 3, r: 4, len: 10, dir: 0, fan: 0.5, life: 0.32 });
      this.hide(true);
      this.emit('select', this.items[i]);
    }));
    this.menu.addEventListener('keydown', (e) => {
      const items = this.$$('.it');
      const at = items.indexOf(this.root.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const next = e.key === 'ArrowDown' ? (at + 1) % items.length : (at - 1 + items.length) % items.length;
        items[next]?.focus();
      } else if (e.key === 'Home' || e.key === 'End') {
        e.preventDefault();
        items[e.key === 'Home' ? 0 : items.length - 1]?.focus();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        this.hide(true);
      } else if (e.key === 'Tab') {
        this.hide();
      }
    });
    this._outside = (e) => { if (this.open && !e.composedPath().includes(this.menu) && !e.composedPath().includes(this.zone)) this.hide(); };
    this._esc = (e) => { if (this.open && e.key === 'Escape') { e.preventDefault(); this.hide(true); } };
    document.addEventListener('pointerdown', this._outside);
    document.addEventListener('keydown', this._esc);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this._outside);
    document.removeEventListener('keydown', this._esc);
  }

  hide(returnFocus = false) {
    if (!this.open) { if (returnFocus) this.zone?.focus(); return; }
    const hadFocus = this.menu.contains(this.root.activeElement);
    this.open = false; this.sc.to = 0;
    this.zone.setAttribute('aria-expanded', 'false');
    later(140, () => { if (!this.open) this.menu.classList.remove('vis'); });
    if (returnFocus || hadFocus) this.zone.focus();
  }

  frame(dt) {
    if (!this.menu.classList.contains('vis')) return;
    this.menu.style.transform = `scale(${Math.max(0.05, this.sc.step(dt)).toFixed(3)})`;
  }
}
fx.define('anime-context', SakugaContext);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
