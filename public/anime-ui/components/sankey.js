// Sakuga Sankey: a ribbon flow diagram connecting sources to targets with hover highlight & .
(() => {
function component(fx) {
const { at, sfx } = fx;

class SakugaSankey extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { padding: 10px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    svg { display: block; width: 100%; height: 130px; }
    .rib { fill: none; stroke-opacity: .45; cursor: pointer; transition: stroke-opacity .15s; }
    .rib:hover { stroke-opacity: .88; }
    text { font: 800 11px/1 system-ui, sans-serif; fill: var(--sk-ink); }`;

  render() {
    return `<div class="box"><svg viewBox="0 0 320 130" aria-label="Sankey flow">
      <path class="rib" data-f="Web -> Pro (52%)" d="M40 30 C160 30, 160 28, 280 28" stroke="${fx.P.accent}" stroke-width="22"/>
      <path class="rib" data-f="Web -> Free (28%)" d="M40 52 C160 52, 160 95, 280 95" stroke="${fx.P.shade}" stroke-width="14"/>
      <path class="rib" data-f="CLI -> Pro (20%)" d="M40 100 C160 100, 160 48, 280 48" stroke="${fx.P.accent}" stroke-width="12"/>
      <rect x="8" y="14" width="32" height="52" rx="6" fill="${fx.P.ink}"/><text x="12" y="44" style="fill:#fff">Web</text>
      <rect x="8" y="84" width="32" height="32" rx="6" fill="${fx.P.accent}"/><text x="14" y="104" style="fill:#fff">CLI</text>
      <rect x="280" y="12" width="32" height="52" rx="6" fill="${fx.P.ink}"/><text x="286" y="42" style="fill:#fff">Pro</text>
      <rect x="280" y="80" width="32" height="32" rx="6" fill="var(--sk-track, #d0d7e3)"/><text x="284" y="100">Free</text>
    </svg></div>`;
  }

  setup() {
    this.$$('.rib').forEach((r) => r.addEventListener('click', () => {
      const c = at(this.$('svg'));
      sfx('shu', c.x, c.y - 36, { size: 76, rot: -0.06, life: 0.55 });
      this.emit('select', { flow: r.dataset.f });
    }));
  }
}
fx.define('anime-sankey', SakugaSankey);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
