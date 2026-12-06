// Sakuga Divider: a chapter-break rule that draws itself out from a floating label,
// with a small accent mark and a glint on hover.
(() => {
function component(fx) {
const { esc, at, kira, sfx } = fx;

class SakugaDivider extends fx.Base {
  static css = `
    :host { display: block; width: 100%; max-width: 560px; vertical-align: middle; }
    .divider { position: relative; display: flex; align-items: center; gap: 12px; min-height: 30px; border: 0; color: var(--sk-ink); }
    .line { position: relative; flex: 1 1 0; height: 2px; min-width: 24px; background: currentColor; opacity: .7; transform: scaleX(.2); transform-origin: center; transition: transform .7s cubic-bezier(.2,1,.3,1), opacity .3s ease; }
    .line::after { content: ""; position: absolute; top: -3px; width: 7px; height: 7px; border: 2px solid currentColor; border-radius: 50%; background: var(--sk-card); }
    .line.l::after { right: -1px; }
    .line.r::after { left: -1px; }
    .line.l { background: linear-gradient(90deg, transparent, currentColor 22%, currentColor); }
    .line.r { background: linear-gradient(90deg, currentColor, currentColor 78%, transparent); }
    .label { position: relative; flex: none; display: inline-flex; align-items: center; gap: 8px; max-width: 66%; padding: 5px 11px 6px; border: 1.8px solid var(--sk-ink); border-radius: 99px; background: var(--sk-card); color: var(--sk-ink); box-shadow: 3px 3px 0 var(--sk-acc-soft); font: 750 9.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .13em; text-transform: uppercase; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; cursor: pointer; transition: transform .18s cubic-bezier(.3,1.6,.5,1), box-shadow .18s ease, background .18s ease; }
    .label:hover { transform: translateY(-2px); box-shadow: 3px 6px 0 var(--sk-acc-soft); background: var(--sk-acc-soft); }
    .label:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 3px; }
    .spark { width: 6px; height: 6px; flex: none; background: var(--sk-acc); transform: rotate(45deg); box-shadow: 0 0 0 2px var(--sk-card), 0 0 0 3px var(--sk-ink); }
    .ink { width: 100%; height: 4px; margin-top: 6px; opacity: .22; background-image: radial-gradient(currentColor 1px, transparent 1px); background-size: 9px 4px; transform: scaleX(.7); transition: transform .8s cubic-bezier(.2,1,.3,1); }
    .divider.in .line, .divider.in .ink { transform: scaleX(1); }
    @media (prefers-reduced-motion: reduce) { .line, .ink, .label { transition: none; } }
  `;

  render() {
    const label = this.getAttribute('label') || 'New chapter';
    return `<div class="divider" part="divider" role="separator" aria-label="${esc(label)}">
      <span class="line l" aria-hidden="true"></span>
      <button class="label" part="label" type="button">${`<span class="spark" aria-hidden="true"></span>`}<span>${esc(label)}</span><span class="spark" aria-hidden="true"></span></button>
      <span class="line r" aria-hidden="true"></span>
    </div><div class="ink" aria-hidden="true"></div>`;
  }

  setup() {
    this.divider = this.$('.divider');
    this.label = this.$('.label');
    requestAnimationFrame(() => this.divider?.classList.add('in'));
    this.label.addEventListener('click', () => {
      const c = at(this.label);
      kira(c.x - c.w / 2 - 6, c.y - c.h / 2 + 2, { r: 9, life: 0.55 });
      sfx('pon', c.x, c.y - c.h / 2 - 14, { size: 50, rot: -0.08, life: 0.42 });
      this.emit('select', { label: this.getAttribute('label') || 'New chapter' });
    });
  }
}
fx.define('anime-divider', SakugaDivider);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
