// Sakuga Sankey: a real proportioned flow diagram with cubic ribbons, node and percentage labels, hover dimming, and a tooltip.
(() => {
function component(fx) {
const { at, sfx } = fx;

class SakugaSankey extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { padding: 9px 10px 7px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .top { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; padding: 0 2px 2px; }
    .ttl { font: italic 800 13px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .tip { color: var(--sk-dim); font-size: 10px; font-weight: 700; white-space: nowrap; }
    .tip.on { color: var(--sk-acc); }
    svg { display: block; width: 100%; height: auto; overflow: visible; }
    .rib { fill-opacity: .32; cursor: pointer; transition: fill-opacity .15s ease, filter .15s ease; transform-box: fill-box; transform-origin: left center; animation: flow-in .7s cubic-bezier(.22,1,.36,1) both; }
    .rib.acc { fill: var(--sk-acc); }
    .rib.soft { fill: var(--sk-soft); fill-opacity: .55; }
    .rib.track { fill: var(--sk-track); }
    .rib:hover, .rib:focus-visible, .rib.on { fill-opacity: .72; filter: saturate(1.15); outline: none; }
    svg.hot .rib:not(.on) { fill-opacity: .15; }
    .node { stroke: var(--sk-ink); stroke-width: 2; }
    .node.acc { fill: var(--sk-acc); }
    .node.ink { fill: var(--sk-ink); }
    .node.soft { fill: var(--sk-soft); }
    .node.track { fill: var(--sk-track); }
    .nl { font: 800 10.5px/1 -apple-system, "BlinkMacSystemFont", "Segoe UI", system-ui, sans-serif; fill: var(--sk-ink); }
    .nv { font: 700 8.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; fill: var(--sk-dim); }
    .pct { font: 800 8.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; fill: var(--sk-ink); paint-order: stroke; stroke: var(--sk-card); stroke-width: 2.5px; stroke-linejoin: round; pointer-events: none; }
    .pct.on { fill: var(--sk-acc); }
    @keyframes flow-in { from { transform: scaleX(.02); opacity: 0; } to { transform: scaleX(1); opacity: 1; } }
    @media (prefers-reduced-motion: reduce) { .rib { animation: none; } }
    @media (max-width: 360px) { .tip { display: none; } }`;

  render() {
    const src = [
      { id: 'Web', total: 80, y: 24, cls: 'ink' },
      { id: 'CLI', total: 20, y: 108, cls: 'acc' },
    ];
    const dst = [
      { id: 'Pro', total: 72, y: 24, cls: 'ink' },
      { id: 'Free', total: 28, y: 100, cls: 'track' },
    ];
    const flows = [
      { s: 'Web', t: 'Pro', v: 52, cls: 'acc' },
      { s: 'Web', t: 'Free', v: 28, cls: 'soft' },
      { s: 'CLI', t: 'Pro', v: 20, cls: 'acc' },
    ];
    const scale = .9, sx = 66, tx = 330, c1 = 142, c2 = 256;
    const so = {}, to = {};
    src.forEach((n) => { so[n.id] = n.y; });
    dst.forEach((n) => { to[n.id] = n.y; });
    const paths = flows.map((f, i) => {
      const sy = so[f.s], ty = to[f.t], h = f.v * scale;
      so[f.s] += h; to[f.t] += h;
      const d = `M ${sx} ${sy} C ${c1} ${sy}, ${c2} ${ty}, ${tx} ${ty} L ${tx} ${ty + h} C ${c2} ${ty + h}, ${c1} ${sy + h}, ${sx} ${sy + h} Z`;
      const label = `${f.s} to ${f.t}`;
      const t = i === 0 ? .34 : i === 1 ? .84 : .22;
      const cubic = (a, b, c, dd) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c + t ** 3 * dd;
      const lx = cubic(sx, c1, c2, tx);
      const ly = (cubic(sy, ty, ty, ty) + cubic(sy + h, sy + h, ty + h, ty + h)) / 2 + 3;
      return `<path class="rib ${f.cls}" d="${d}" tabindex="0" role="button" data-f="${label}" data-v="${f.v}" aria-label="${label}: ${f.v}%"><title>${label}: ${f.v}%</title></path>
        <text class="pct" x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle">${f.v}%</text>`;
    }).join('');
    const nodes = (arr, left) => arr.map((n) => {
      const h = n.total * scale;
      const x = left ? 54 : 330;
      return `<rect class="node ${n.cls}" x="${x}" y="${n.y}" width="12" height="${h}" rx="4"/>
        <text class="nl" x="${left ? 48 : 348}" y="${n.y + 9}" text-anchor="${left ? 'end' : 'start'}">${n.id}</text>
        <text class="nv" x="${left ? 48 : 348}" y="${n.y + 20}" text-anchor="${left ? 'end' : 'start'}">${n.total}%</text>`;
    }).join('');
    return `<div class="box">
      <div class="top"><span class="ttl">Acquisition → plan</span><span class="tip">Hover a flow</span></div>
      <svg viewBox="0 0 400 146" role="group" aria-label="Sankey diagram: Web 52% to Pro, Web 28% to Free, CLI 20% to Pro">
        ${paths}${nodes(src, true)}${nodes(dst, false)}
      </svg>
    </div>`;
  }

  setup() {
    this.svg = this.$('svg'); this.tip = this.$('.tip');
    this.$$('.rib').forEach((r) => {
      const on = () => {
        this.svg.classList.add('hot'); r.classList.add('on');
        this.$$('.pct').forEach((p) => p.classList.remove('on'));
        this.tip.textContent = `${r.dataset.f} · ${r.dataset.v}%`;
        this.tip.classList.add('on');
      };
      const off = () => {
        this.svg.classList.remove('hot'); r.classList.remove('on');
        this.tip.textContent = 'Hover a flow'; this.tip.classList.remove('on');
      };
      r.addEventListener('pointerenter', on);
      r.addEventListener('pointerleave', off);
      r.addEventListener('focus', on);
      r.addEventListener('blur', off);
      const pick = () => {
        const c = at(this.svg);
        sfx('shu', c.x, c.y - 36, { size: 76, rot: -0.06, life: 0.55 });
        this.emit('select', { flow: r.dataset.f, value: Number(r.dataset.v) });
      };
      r.addEventListener('click', pick);
      r.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
    });
  }
}
fx.define('anime-sankey', SakugaSankey);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
