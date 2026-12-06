// Sakuga Rating Summary: a compact review score with fractional star fill,
// a review count, and a verdict badge. The stars pop in one after another.
(() => {
function component(fx) {
const { clamp, esc } = fx;
const STAR = 'm12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.4l6.2-.9Z';

class SakugaRatingSummary extends fx.Base {
  static css = `
    :host { display: inline-block; width: 100%; max-width: 354px; vertical-align: middle; container-type: inline-size; }
    .box { display: flex; align-items: center; gap: 14px; padding: 14px 16px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); transition: transform .2s cubic-bezier(.3,1.6,.5,1), box-shadow .2s ease; }
    :host(:hover) .box { transform: translateY(-2px) rotate(-.25deg); box-shadow: 4px 9px 0 var(--sk-soft); }
    .score { display: flex; align-items: baseline; gap: 3px; flex: none; }
    .num { font: italic 900 36px/.9 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-acc); letter-spacing: -.04em; }
    .of { font: 700 10px/1 -apple-system, "Segoe UI", system-ui, sans-serif; color: var(--sk-dim); }
    .main { min-width: 0; }
    .stars { display: flex; align-items: center; gap: 2px; height: 18px; }
    .star { position: relative; display: block; width: 16px; height: 16px; transform-origin: 50% 85%; }
    .star svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
    .base { fill: var(--sk-track); stroke: var(--sk-ink); stroke-width: 1.35; stroke-linejoin: round; }
    .fill { position: absolute; inset: 0; width: 0; overflow: hidden; }
    .fill svg { width: 16px; height: 16px; }
    .fill path { fill: var(--sk-acc); stroke: var(--sk-ink); stroke-width: 1.35; stroke-linejoin: round; }
    .meta { display: flex; align-items: center; gap: 7px; margin-top: 4px; min-width: 0; }
    .verdict { flex: none; padding: 2px 7px 3px; border: 1.5px solid var(--sk-ink); border-radius: 99px; background: var(--sk-acc-soft); color: var(--sk-ink); font: 800 9px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .04em; text-transform: uppercase; }
    .count { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 11px; color: var(--sk-dim); }
    .box.in .star { animation: rs-pop .55s cubic-bezier(.2,1.8,.5,1) both; }
    .box.in .star:nth-child(2) { animation-delay: .06s; }
    .box.in .star:nth-child(3) { animation-delay: .12s; }
    .box.in .star:nth-child(4) { animation-delay: .18s; }
    .box.in .star:nth-child(5) { animation-delay: .24s; }
    .box.in .star:nth-child(6) { animation-delay: .3s; }
    .box.in .star:nth-child(7) { animation-delay: .36s; }
    .box.in .star:nth-child(8) { animation-delay: .42s; }
    @keyframes rs-pop { from { opacity: 0; transform: scale(.2) rotate(-25deg); } 70% { opacity: 1; transform: scale(1.16) rotate(4deg); } to { opacity: 1; transform: scale(1) rotate(0); } }
    @container (max-width: 280px) {
      .box { padding: 12px 13px; gap: 10px; }
      .num { font-size: 30px; }
      .star, .fill svg { width: 14px; height: 14px; }
      .meta { gap: 5px; }
      .verdict { padding: 2px 5px 3px; font-size: 8px; letter-spacing: .03em; }
      .count { font-size: 9.5px; white-space: normal; overflow: visible; line-height: 1.15; }
      .meta { flex-wrap: wrap; row-gap: 2px; }
    }
    @media (prefers-reduced-motion: reduce) { :host(:hover) .box { transform: none; } .box.in .star { animation: none; } }
  `;

  render() {
    const max = clamp(+this.getAttribute('max') || 5, 1, 8);
    const score = clamp(+this.getAttribute('score') || 4.8, 0, max);
    const count = Math.max(0, Math.round(+this.getAttribute('count') || 1284));
    const verdict = this.getAttribute('label') || 'Excellent';
    const stars = Array.from({ length: Math.round(max) }, (_, i) => {
      const pct = Math.round(clamp(score - i, 0, 1) * 100);
      return `<span class="star" aria-hidden="true"><svg viewBox="0 0 24 24"><path class="base" d="${STAR}"/></svg><span class="fill" style="width:${pct}%"><svg viewBox="0 0 24 24"><path d="${STAR}"/></svg></span></span>`;
    }).join('');
    return `<div class="box" part="card" role="img" aria-label="Rated ${score.toFixed(1)} out of ${max} from ${count.toLocaleString()} reviews">
      <span class="score" aria-hidden="true"><span class="num">${score.toFixed(1)}</span><span class="of">/ ${Math.round(max)}</span></span>
      <span class="main"><span class="stars">${stars}</span><span class="meta"><span class="verdict">${esc(verdict)}</span><span class="count">${count.toLocaleString()} reviews</span></span></span>
    </div>`;
  }

  setup() {
    this.box = this.$('.box');
    requestAnimationFrame(() => this.box?.classList.add('in'));
  }
}
fx.define('anime-rating-summary', SakugaRatingSummary);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
