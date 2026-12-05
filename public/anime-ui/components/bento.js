// Sakuga Bento: an asymmetric bento showcase with metric tiles, a live spring mini-chart, and spring-hover depth.
(() => {
function component(fx) {
const { at, esc, icon, kira, ticks, sfx, hollow } = fx;

class SakugaBento extends fx.Base {
  static css = `
    :host { width: 100%; }
    .bento { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
    .tile { position: relative; min-height: 96px; padding: 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 16px; background: radial-gradient(circle at 82% 16%, var(--sk-acc-soft), transparent 55%), var(--sk-card); box-shadow: 4px 5px 0 var(--sk-soft); text-align: left; cursor: pointer; overflow: hidden; transition: transform .16s cubic-bezier(.34,1.56,.64,1), box-shadow .16s ease; }
    .tile::before { content: ""; position: absolute; inset: 0; background-image: radial-gradient(color-mix(in srgb, var(--sk-ink) 14%, transparent) 1px, transparent 1.2px); background-size: 9px 9px; opacity: .3; pointer-events: none; }
    .tile:hover, .tile:focus-visible { transform: translateY(-3px); box-shadow: 6px 8px 0 color-mix(in srgb, var(--sk-acc) 42%, var(--sk-soft)); }
    .tile:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }
    .tile.span2 { grid-column: span 2; }
    .tile.acc { background: radial-gradient(circle at 82% 16%, color-mix(in srgb, var(--sk-acc) 30%, transparent), transparent 60%), var(--sk-acc-soft); }
    .kick { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; color: var(--sk-dim); font: 800 9.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .12em; text-transform: uppercase; }
    .kick .sk-ico { width: 15px; height: 15px; color: var(--sk-acc); }
    .tile h4 { position: relative; margin: 0 0 3px; font: italic 800 15px/1.14 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .tile p { position: relative; margin: 0; font-size: 11.5px; line-height: 1.35; color: var(--sk-dim); max-width: 30ch; }
    .stat { position: relative; display: flex; align-items: baseline; gap: 3px; font: italic 900 27px/1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-acc); margin-bottom: 4px; }
    .stat small { font: 800 10px/1 -apple-system, "Segoe UI", system-ui, sans-serif; color: var(--sk-dim); font-style: normal; }
    .wave { position: absolute; right: 12px; bottom: 10px; display: flex; align-items: flex-end; gap: 3px; height: 34px; opacity: .9; }
    .wave i { display: block; width: 4px; height: var(--h); border-radius: 3px; background: var(--sk-acc); transform-origin: bottom; animation: bento-wave 1.8s ease-in-out infinite alternate; animation-delay: var(--d); }
    @keyframes bento-wave { from { transform: scaleY(.45); opacity: .45; } to { transform: scaleY(1); opacity: 1; } }
    .go { position: absolute; right: 10px; top: 10px; color: var(--sk-dim); opacity: .55; transition: transform .16s ease, opacity .16s ease; }
    .go .sk-ico { width: 14px; height: 14px; }
    .tile:hover .go { transform: translate(2px, -2px); opacity: 1; color: var(--sk-acc); }
    .row { display: flex; gap: 4px; margin-top: 9px; }
    .row span { display: grid; place-items: center; width: 25px; height: 25px; border: 1.8px solid var(--sk-ink); border-radius: 8px; background: var(--sk-card); color: var(--sk-ink); }
    .row .sk-ico { width: 13px; height: 13px; }
    @media (max-width: 620px) { .bento { grid-template-columns: repeat(2, minmax(0, 1fr)); } .tile.span2 { grid-column: span 2; } }
    @media (max-width: 430px) { .bento { grid-template-columns: 1fr; } .tile.span2 { grid-column: auto; } .tile { min-height: 88px; } }
    @media (prefers-reduced-motion: reduce) { .wave i { animation: none; } }`;

  render() {
    return `<div class="bento">
      <button class="tile span2" type="button" data-n="Springs">
        <span class="kick">Motion <span class="go">${icon('arrowRight', 14)}</span></span>
        <h4>Harmonic spring engine</h4>
        <p>Velocity-driven squash, stretch, and settle — no easing table.</p>
        <span class="wave" aria-hidden="true"><i style="--h:16px;--d:0s"></i><i style="--h:28px;--d:.12s"></i><i style="--h:10px;--d:.24s"></i><i style="--h:22px;--d:.36s"></i><i style="--h:32px;--d:.48s"></i><i style="--h:14px;--d:.6s"></i><i style="--h:24px;--d:.72s"></i></span>
      </button>
      <button class="tile acc" type="button" data-n="Canvas">
        <span class="kick">FX <span class="go">${icon('bolt', 14)}</span></span>
        <span class="stat">1<small>canvas</small></span>
        <h4>Zero DOM bloat</h4>
        <p>Every spark shares one effects layer.</p>
      </button>
      <button class="tile" type="button" data-n="Size">
        <span class="kick">Payload <span class="go">${icon('download', 14)}</span></span>
        <span class="stat">0<small>deps</small></span>
        <h4>Drop-in files</h4>
        <p>One core, one component, no build step.</p>
      </button>
      <button class="tile span2" type="button" data-n="A11y">
        <span class="kick">Accessibility <span class="go">${icon('check', 14)}</span></span>
        <h4>Keyboard and ARIA by default</h4>
        <p>Focus states, live values, and a real reduced-motion path.</p>
        <span class="row" aria-hidden="true"><span>${icon('lock', 13)}</span><span>${icon('star', 13)}</span><span>${icon('sparkles', 13)}</span></span>
      </button>
    </div>`;
  }

  setup() {
    this.$$('.tile').forEach((t) => t.addEventListener('click', () => {
      const c = at(t);
      kira(c.x + c.w / 2 - 14, c.y - c.h / 2 + 12, { r: 10, life: 0.65 });
      ticks(c.x - c.w / 2, c.y, { n: 2, r: 4, len: 9, dir: Math.PI, fan: 0.45, life: 0.32 });
      sfx('pon', c.x, c.y - c.h / 2 - 12, { size: 62, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('select', { tile: t.dataset.n });
    }));
  }
}
fx.define('anime-bento', SakugaBento);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
