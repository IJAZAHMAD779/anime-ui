// Sakuga Breadcrumb: a navigation trail where clicking a crumb squashes it and pops ticks & .
(() => {
function component(fx) {
const { at, esc, squashy, ticks, sfx, hollow } = fx;

class SakugaBreadcrumb extends fx.Base {
  static fromChildren = true;
  static css = `
    nav { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 8px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 999px; background: var(--sk-card); box-shadow: var(--sk-sh); }
    .crumb { border: 0; background: transparent; color: var(--sk-dim); font-weight: 700; font-size: 13.5px; padding: 3px 7px; border-radius: 8px; cursor: pointer; will-change: transform; }
    .crumb:hover { color: var(--sk-ink); background: var(--sk-surf, #f4f6fa); }
    .crumb[aria-current="page"] { color: var(--sk-ink); font-weight: 800; background: var(--sk-soft); }
    .sep { color: var(--sk-dim); font-weight: 800; user-select: none; font-size: 12px; }`;

  render() {
    this.items = [...this.querySelectorAll('a, option, span')].map((el) => ({
      label: el.textContent.trim(),
      value: el.getAttribute('value') || el.getAttribute('href') || el.textContent.trim(),
    }));
    if (!this.items.length) this.items = [{ label: 'Home', value: 'home' }, { label: 'Library', value: 'library' }, { label: 'Components', value: 'components' }];
    return `<nav aria-label="Breadcrumb">${this.items.map((it, i) => `${i ? '<span class="sep" aria-hidden="true">/</span>' : ''}<button class="crumb" type="button" data-i="${i}"${i === this.items.length - 1 ? ' aria-current="page"' : ''}>${esc(it.label)}</button>`).join('')}</nav>`;
  }

  setup() {
    this.btns = this.$$('.crumb');
    this.sqs = this.btns.map((b) => squashy(b, { low: 0.78, wide: 0.25 }));
    this.btns.forEach((b, i) => b.addEventListener('click', () => {
      this.btns.forEach((x, j) => (j === i ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current')));
      const c = at(b);
      ticks(c.x, c.y - 14, { n: 3, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.35 });
      sfx('kachi', c.x, c.y - 28, { size: 68, rot: -0.06, life: 0.55, ...hollow() });
      this.emit('navigate', { index: i, ...this.items[i] });
    }));
  }

  frame(dt) { this.sqs.forEach((s) => s.step(dt)); }
}
fx.define('anime-breadcrumb', SakugaBreadcrumb);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
