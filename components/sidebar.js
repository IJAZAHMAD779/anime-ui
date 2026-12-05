// Sakuga Sidebar: a collapsible studio rail with real line icons, an active marker, and speed lines on collapse/expand.
(() => {
function component(fx) {
const { at, esc, icon, squashy, lines, ticks, sfx } = fx;

class SakugaSidebar extends fx.Base {
  static observedAttributes = ['collapsed'];
  static css = `
    .rail { width: 216px; padding: 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); transition: width .24s cubic-bezier(.34,1.3,.64,1), padding .24s ease; overflow: hidden; }
    .rail.col { width: 64px; padding: 12px 8px; }
    .top { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 14px; }
    .brand { display: flex; align-items: center; gap: 8px; min-width: 0; }
    .mark { width: 30px; height: 30px; flex: none; border-radius: 10px; background: var(--sk-acc); color: #fff; display: grid; place-items: center; box-shadow: 2px 2px 0 var(--sk-soft); }
    .mark .sk-ico { width: 17px; height: 17px; }
    .ttl { font: italic 800 14px/1 "Avenir Next", "Nunito", system-ui, sans-serif; white-space: nowrap; }
    .sub { display: block; margin-top: 3px; font: 700 9.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; color: var(--sk-dim); letter-spacing: .06em; text-transform: uppercase; }
    .rail.col .brand, .rail.col .sec, .rail.col .lbl, .rail.col .foot { display: none; }
    .rail.col .top { justify-content: center; }
    .tog { width: 32px; height: 30px; flex: none; border: 2px solid var(--sk-btn-line); border-radius: 9px; background: var(--sk-surf, #f4f6fa); color: var(--sk-ink); cursor: pointer; display: grid; place-items: center; padding: 0; will-change: transform; }
    .tog .sk-ico { width: 15px; height: 15px; }
    .tog:hover { background: var(--sk-acc-soft); }
    .tog:focus-visible, .it:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }
    .sec { margin: 12px 8px 6px; color: var(--sk-dim); font: 800 9.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .13em; text-transform: uppercase; }
    .items { display: grid; gap: 3px; }
    .it { position: relative; width: 100%; display: flex; align-items: center; gap: 10px; padding: 9px 10px; border: 0; border-radius: 10px; background: transparent; color: var(--sk-ink); font: 700 13px/1.15 -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", system-ui, sans-serif; cursor: pointer; text-align: left; transition: background .14s ease, color .14s ease; }
    .it .sk-ico { width: 17px; height: 17px; flex: none; color: var(--sk-dim); transition: color .14s ease, transform .18s cubic-bezier(.34,1.56,.64,1); }
    .it:hover { background: var(--sk-surf, #f4f6fa); }
    .it:hover .sk-ico { color: var(--sk-ink); transform: translateY(-1px); }
    .it.act { background: var(--sk-acc-soft); font-weight: 800; }
    .it.act .sk-ico { color: var(--sk-acc); }
    .it.act::before { content: ""; position: absolute; left: 0; top: 8px; bottom: 8px; width: 3px; border-radius: 0 4px 4px 0; background: var(--sk-acc); }
    .rail.col .it { justify-content: center; padding: 10px 0; }
    .rail.col .it.act::before { left: -8px; }
    .foot { display: flex; align-items: center; gap: 8px; margin-top: 14px; padding-top: 10px; border-top: 2px dashed var(--sk-soft); color: var(--sk-dim); font: 700 10.5px/1.3 -apple-system, "Segoe UI", system-ui, sans-serif; }
    .dot { width: 7px; height: 7px; border-radius: 50%; background: #10b981; box-shadow: 0 0 0 3px color-mix(in srgb, #10b981 18%, transparent); flex: none; }`;

  get collapsed() { return this.hasAttribute('collapsed'); }
  set collapsed(v) { this.toggleAttribute('collapsed', !!v); }

  render() {
    this.items = [
      { ico: 'bolt', label: 'Effects', hint: 'Springs and ink effects' },
      { ico: 'palette', label: 'Tokens', hint: 'Colour and type tokens' },
      { ico: 'sliders', label: 'Springs', hint: 'Motion tuning' },
    ];
    this.act = 0; this.collapsed = this.hasAttribute('collapsed');
    return `<aside class="rail${this.collapsed ? ' col' : ''}" aria-label="Studio sidebar">
      <div class="top">
        <span class="brand"><span class="mark">${icon('sparkles', 17)}</span><span><span class="ttl">Studio</span><span class="sub">Anime UI</span></span></span>
        <button class="tog" type="button" aria-label="${this.collapsed ? 'Expand sidebar' : 'Collapse sidebar'}" aria-expanded="${!this.collapsed}">${icon('panel', 15)}</button>
      </div>
      <div class="sec">Workspace</div>
      <div class="items">
        ${this.items.map((it, i) => `<button class="it${i === 0 ? ' act' : ''}" type="button" data-i="${i}" title="${esc(it.label)} · ${esc(it.hint)}"${i === 0 ? ' aria-current="page"' : ''}>${icon(it.ico, 17)}<span class="lbl">${esc(it.label)}</span></button>`).join('')}
      </div>
      <div class="foot"><span class="dot"></span><span>All systems ready</span></div>
    </aside>`;
  }

  setup() {
    this.rail = this.$('.rail'); this.tog = this.$('.tog'); this.els = this.$$('.it');
    this.sq = squashy(this.tog, { low: 0.78, wide: 0.22 });

    this.tog.addEventListener('click', () => {
      const next = !this.rail.classList.contains('col');
      this.rail.classList.toggle('col', next);
      this.toggleAttribute('collapsed', next);
      this.tog.setAttribute('aria-expanded', String(!next));
      this.tog.setAttribute('aria-label', next ? 'Expand sidebar' : 'Collapse sidebar');
      const c = at(this.rail);
      lines(c.x + c.w / 2, c.y, { n: 4, dir: next ? Math.PI : 0, len: 24, spread: 26, life: 0.25 });
      sfx('shu', c.x, c.y - c.h / 2 - 14, { size: 78, rot: -0.06, life: 0.58 });
      this.emit('toggle', { collapsed: next });
    });

    this.els.forEach((b, i) => b.addEventListener('click', () => {
      this.els.forEach((x, j) => {
        x.classList.toggle('act', j === i);
        if (j === i) x.setAttribute('aria-current', 'page'); else x.removeAttribute('aria-current');
      });
      const c = at(b);
      ticks(c.x + c.w / 2, c.y, { n: 2, r: 4, len: 10, dir: 0, fan: 0.45, life: 0.3 });
      this.emit('select', this.items[i]);
    }));
  }

  attributeChangedCallback(name, _old, v) {
    if (name !== 'collapsed' || !this.rail) return;
    this.rail.classList.toggle('col', v !== null);
    this.tog?.setAttribute('aria-expanded', String(v === null));
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-sidebar', SakugaSidebar);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
