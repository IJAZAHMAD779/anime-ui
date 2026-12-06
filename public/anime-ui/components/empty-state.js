// Sakuga Empty State: a friendly blank-panel illustration, a clear next step,
// and a springy call to action for lists, searches, and first-run screens.
(() => {
function component(fx) {
const { esc, icon, at, squashy, ring, ticks, kira, sfx, hollow } = fx;

class SakugaEmptyState extends fx.Base {
  static observedAttributes = ['hide-action', 'action'];

  static css = `
    :host { display: block; width: 100%; max-width: 440px; vertical-align: middle; }
    .empty { position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; padding: 22px 22px 20px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); text-align: center; }
    .empty::before { content: ""; position: absolute; inset: 0; pointer-events: none; opacity: var(--sk-dot-a); background-image: radial-gradient(var(--sk-ink) .8px, transparent .8px); background-size: 15px 15px; mask-image: linear-gradient(180deg, #000, transparent 65%); }
    .ill { position: relative; width: 124px; height: 94px; margin-bottom: 8px; }
    .paper { position: absolute; left: 50%; top: 50%; width: 92px; height: 70px; translate: -50% -50%; rotate: -4deg; border: 2.5px solid var(--sk-ink); border-radius: 7px; background: var(--sk-paper, var(--sk-card, #fff)); box-shadow: 4px 5px 0 var(--sk-acc-soft); display: grid; place-items: center; }
    .paper::before { content: ""; position: absolute; inset: 7px; border: 1.5px dashed color-mix(in srgb, var(--sk-ink) 28%, transparent); border-radius: 4px; }
    .tape { position: absolute; top: -8px; left: 50%; translate: -50%; width: 34px; height: 13px; rotate: 3deg; background: var(--sk-acc); border: 1.5px solid var(--sk-ink); opacity: .85; }
    .paper .glyph { position: relative; display: grid; place-items: center; width: 30px; height: 30px; color: var(--sk-dim); transform: rotate(4deg); }
    .paper .glyph svg { width: 28px; height: 28px; }
    .float { position: absolute; display: block; animation: float 3.4s ease-in-out infinite; }
    .f1 { top: 2px; right: 6px; color: var(--sk-acc); }
    .f2 { bottom: 7px; left: 2px; color: var(--sk-ink); opacity: .55; animation-delay: -1.3s; }
    .f3 { top: 28px; left: 4px; width: 4px; height: 4px; border-radius: 50%; background: var(--sk-acc); animation-delay: -2.1s; }
    .f1 svg { width: 19px; height: 19px; }
    .f2 svg { width: 12px; height: 12px; }
    @keyframes float { 0%, 100% { transform: translateY(0) rotate(-4deg); } 50% { transform: translateY(-5px) rotate(3deg); } }
    .title { position: relative; margin: 2px 0 0; color: var(--sk-ink); font: 800 20px/1.15 "Avenir Next", "Nunito", system-ui, sans-serif; letter-spacing: -.02em; }
    .copy { position: relative; max-width: 290px; margin: 6px 0 15px; color: var(--sk-dim); font-size: 12.5px; line-height: 1.5; }
    .action { position: relative; display: inline-flex; align-items: center; gap: 7px; min-height: 38px; padding: 8px 15px; border: 2px solid var(--sk-ink); border-radius: 11px; background: var(--sk-acc); color: var(--sk-on-pri); box-shadow: 3px 4px 0 var(--sk-soft); font: 750 12px/1 -apple-system, "Segoe UI", system-ui, sans-serif; cursor: pointer; will-change: transform; }
    .action svg { width: 15px; height: 15px; }
    .action:hover { box-shadow: 4px 6px 0 var(--sk-soft); }
    .action:focus-visible { outline: 2.5px solid var(--sk-ink); outline-offset: 3px; }
    :host([compact]) .empty { padding: 15px 16px; }
    :host([compact]) .ill { width: 88px; height: 66px; margin-bottom: 3px; }
    :host([compact]) .paper { width: 64px; height: 48px; }
    :host([compact]) .title { font-size: 16px; }
    :host([compact]) .copy { margin-bottom: 10px; font-size: 11.5px; }
    @media (prefers-reduced-motion: reduce) { .float { animation: none; } }
  `;

  render() {
    const title = this.getAttribute('title') || 'Nothing here yet';
    const copy = this.getAttribute('description') || 'This page is a blank panel. Add your first piece and the story starts here.';
    const action = this.getAttribute('action') || 'Create first item';
    const hide = this.hasAttribute('hide-action');
    return `<section class="empty" part="card">
      <div class="ill" aria-hidden="true"><div class="paper"><span class="tape"></span><span class="glyph">${icon('sparkles', 28)}</span></div><span class="float f1">${icon('sparkles', 19)}</span><span class="float f2">${icon('star', 12)}</span><span class="float f3"></span></div>
      <h3 class="title">${esc(title)}</h3>
      <p class="copy">${esc(copy)}</p>
      ${hide ? '' : `<button class="action" part="action" type="button">${icon('plus', 15)}<span>${esc(action)}</span></button>`}
    </section>`;
  }

  setup() {
    this.empty = this.$('.empty');
    this.action = this.$('.action');
    if (this.action) {
      this.sq = squashy(this.action, { low: 0.84, wide: 0.2 });
      this.action.addEventListener('click', () => {
        this.sq.pop.x = 1.09;
        const c = at(this.action);
        ring(c.x, c.y, { rx: c.w / 2 + 4, ry: c.h / 2 + 4, life: 0.38, w: 2.3 });
        ticks(c.x + c.w / 2 - 8, c.y - c.h / 2, { n: 2, r: 3.2, len: 8, dir: -0.8, fan: 0.5, life: 0.28 });
        kira(c.x - c.w / 2 + 8, c.y - 5, { r: 8, life: 0.5 });
        sfx('pon', c.x, c.y - c.h / 2 - 10, { size: 56, rot: -0.08, life: 0.44, ...hollow() });
        this.emit('action', { title: this.getAttribute('title') || 'Nothing here yet' });
      });
    }
  }

  attributeChangedCallback(name) {
    if (name === 'hide-action' && this.action) this.action.hidden = this.hasAttribute('hide-action');
    if (name === 'action' && this.action) {
      const label = this.action.querySelector('span');
      if (label) label.textContent = this.getAttribute('action') || 'Create first item';
    }
  }

  frame(dt) { this.sq?.step(dt); }
}
fx.define('anime-empty-state', SakugaEmptyState);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
