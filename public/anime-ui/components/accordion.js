// Sakuga Accordion: collapsible panels whose headers squash on press, panels spring open with puffs & .
(() => {
function component(fx) {
const { at, esc, squashy, puff, ticks, sfx } = fx;

class SakugaAccordion extends fx.Base {
  static fromChildren = true;
  static css = `
    :host { width: var(--sk-accordion-width, 100%); max-width: 380px; }
    .list { display: grid; gap: 10px; }
    .item { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    .head { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 12px 15px; border: 0; background: transparent; color: var(--sk-ink); font: italic 800 15.5px/1.2 "Avenir Next", "Nunito", system-ui, sans-serif; cursor: pointer; text-align: left; will-change: transform; }
    .chev { width: 14px; height: 14px; flex: none; fill: none; stroke: var(--sk-ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; transition: transform .22s cubic-bezier(.34,1.56,.64,1); }
    .item.open .chev { transform: rotate(180deg); }
    .body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .24s cubic-bezier(.34,1.3,.64,1); }
    .item.open .body { grid-template-rows: 1fr; }
    .inner { overflow: hidden; }
    .pad { padding: 0 15px 14px; font-size: 14px; color: var(--sk-dim); line-height: 1.5; }`;

  render() {
    this.items = [...this.querySelectorAll('section, details, div[data-title]')].map((el) => ({
      title: el.getAttribute('data-title') || el.querySelector('summary, h3, h4')?.textContent || 'Section',
      body: el.getAttribute('data-body') || el.innerHTML,
      open: el.hasAttribute('open'),
    }));
    if (!this.items.length) {
      this.items = [
        { title: 'How do springs work?', body: 'Every control runs on a damped harmonic spring instead of linear CSS easings.', open: true },
        { title: 'Is there any dependency?', body: 'Zero dependencies. Pure Web Components + a shared 2D canvas overlay.', open: false },
      ];
    }
    return `<div class="list">${this.items.map((it, i) => `
      <div class="item${it.open ? ' open' : ''}" data-i="${i}">
        <button class="head" type="button" aria-expanded="${it.open}">
          <span>${esc(it.title)}</span>
          <svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6"/></svg>
        </button>
        <div class="body"><div class="inner"><div class="pad">${it.body}</div></div></div>
      </div>`).join('')}</div>`;
  }

  setup() {
    this.els = this.$$('.item');
    this.sqs = this.$$('.head').map((h) => squashy(h, { low: 0.88, wide: 0.15 }));
    this.els.forEach((item, i) => {
      const btn = item.querySelector('.head');
      btn.addEventListener('click', () => {
        const opening = !item.classList.contains('open');
        item.classList.toggle('open', opening);
        btn.setAttribute('aria-expanded', String(opening));
        const c = at(btn);
        if (opening) {
          puff(c.x - c.w / 2 + 16, c.y + c.h / 2, { n: 3, size: 7, vx: -16, vy: 8, life: 0.5 });
          puff(c.x + c.w / 2 - 16, c.y + c.h / 2, { n: 3, size: 7, vx: 16, vy: 8, life: 0.5 });
          sfx('shu', c.x + c.w / 2 - 36, c.y - 18, { size: 80, rot: -0.08, life: 0.65 });
        } else {
          ticks(c.x + c.w / 2 - 14, c.y, { n: 2, r: 5, len: 10, dir: -0.5, fan: 0.4, life: 0.35 });
        }
        this.emit('change', { index: i, open: opening, title: this.items[i].title });
      });
    });
  }

  frame(dt) { this.sqs.forEach((s) => s.step(dt)); }
}
fx.define('anime-accordion', SakugaAccordion);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
