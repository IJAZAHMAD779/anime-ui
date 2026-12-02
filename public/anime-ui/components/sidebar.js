// Sakuga Sidebar: a collapsible navigation rail that squashes and fires speed lines +  on collapse/expand.
(() => {
function component(fx) {
const { at, esc, squashy, lines, ticks, sfx } = fx;

class SakugaSidebar extends fx.Base {
  static css = `
    .rail { width: 196px; padding: 10px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); transition: width .22s cubic-bezier(.34,1.3,.64,1); overflow: hidden; }
    .rail.col { width: 62px; }
    .top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
    .ttl { font: italic 800 14px/1 "Avenir Next", "Nunito", system-ui, sans-serif; white-space: nowrap; }
    .rail.col .ttl, .rail.col .lbl { display: none; }
    .tog { width: 34px; height: 30px; border: 2px solid var(--sk-ink); border-radius: 9px; background: var(--sk-surf, #f4f6fa); font-weight: 800; cursor: pointer; flex: none; will-change: transform; }
    .it { width: 100%; display: flex; align-items: center; gap: 10px; padding: 8px 9px; border: 0; border-radius: 10px; background: transparent; color: var(--sk-ink); font-weight: 700; font-size: 13px; cursor: pointer; text-align: left; }
    .it:hover { background: var(--sk-surf, #f4f6fa); }
    .it.act { background: var(--sk-soft); font-weight: 800; }`;

  render() {
    this.items = [
      { ico: '⚡', label: 'Effects' },
      { ico: '🎨', label: 'Tokens' },
      { ico: '⚙', label: 'Springs' },
    ];
    this.act = 0; this.collapsed = false;
    return `<aside class="rail" aria-label="Sidebar">
      <div class="top"><span class="ttl">Studio</span><button class="tog" type="button" aria-label="Toggle sidebar">⇄</button></div>
      ${this.items.map((it, i) => `<button class="it${i === 0 ? ' act' : ''}" type="button" data-i="${i}"><span>${it.ico}</span><span class="lbl">${esc(it.label)}</span></button>`).join('')}
    </aside>`;
  }

  setup() {
    this.rail = this.$('.rail'); this.tog = this.$('.tog'); this.els = this.$$('.it');
    this.sq = squashy(this.tog, { low: 0.78, wide: 0.22 });

    this.tog.addEventListener('click', () => {
      this.collapsed = !this.collapsed;
      this.rail.classList.toggle('col', this.collapsed);
      const c = at(this.rail);
      lines(c.x + c.w / 2, c.y, { n: 4, dir: this.collapsed ? Math.PI : 0, len: 24, spread: 26, life: 0.25 });
      sfx('shu', c.x, c.y - c.h / 2 - 14, { size: 78, rot: -0.06, life: 0.58 });
      this.emit('toggle', { collapsed: this.collapsed });
    });

    this.els.forEach((b, i) => b.addEventListener('click', () => {
      this.els.forEach((x, j) => x.classList.toggle('act', j === i));
      const c = at(b);
      ticks(c.x + c.w / 2, c.y, { n: 2, r: 4, len: 10, dir: 0, fan: 0.45, life: 0.3 });
      this.emit('select', this.items[i]);
    }));
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-sidebar', SakugaSidebar);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
