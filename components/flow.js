// Sakuga Flow: an interactive node-and-wire workflow canvas where dragging nodes updates bezier wires & snaps with .
(() => {
function component(fx) {
const { clamp, at, ticks, sfx, hollow } = fx;

class SakugaFlow extends fx.Base {
  static css = `
    :host { width: 100%; }
    .canvas { position: relative; height: 170px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: radial-gradient(var(--sk-track, #d0d7e3) 1.2px, transparent 1.2px) 0 0 / 16px 16px var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; touch-action: none; user-select: none; }
    svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    path { fill: none; stroke: var(--sk-ink); stroke-width: 3; stroke-linecap: round; }
    .node { position: absolute; padding: 7px 12px; border: 2.5px solid var(--sk-ink); border-radius: 11px; background: var(--sk-card); box-shadow: 3px 4px 0 var(--sk-soft); font: italic 800 12.5px/1 "Avenir Next", "Nunito", system-ui, sans-serif; cursor: grab; }
    .node.acc { background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); border-color: var(--sk-acc); }
    .node:active { cursor: grabbing; }`;

  render() {
    this.nodes = [
      { id: 'a', label: 'Trigger', left: '4%', top: 24, acc: false },
      { id: 'b', label: 'Spring', left: '36%', top: 92, acc: true },
      { id: 'c', label: 'Burst!', right: '4%', top: 36, acc: false },
    ];
    return `<div class="canvas" role="region" aria-label="Node workflow canvas">
      <svg><path class="w1"/><path class="w2"/></svg>
      ${this.nodes.map((n, i) => `<div class="node${n.acc ? ' acc' : ''}" data-i="${i}" style="${n.right ? `right:${n.right};` : `left:${n.left};`}top:${n.top}px">${n.label}</div>`).join('')}
    </div>`;
  }

  setup() {
    this.cv = this.$('.canvas'); this.w1 = this.$('.w1'); this.w2 = this.$('.w2');
    this.els = this.$$('.node');
    this.wires();

    this.els.forEach((el, i) => {
      let drag = false, ox = 0, oy = 0;
      el.addEventListener('pointerdown', (e) => {
        drag = true; const r = el.getBoundingClientRect();
        ox = e.clientX - r.left; oy = e.clientY - r.top;
        el.setPointerCapture(e.pointerId);
      });
      el.addEventListener('pointermove', (e) => {
        if (!drag) return;
        const cr = this.cv.getBoundingClientRect();
        const x = clamp(e.clientX - cr.left - ox, 6, cr.width - el.offsetWidth - 6);
        const y = clamp(e.clientY - cr.top - oy, 6, cr.height - el.offsetHeight - 6);
        this.nodes[i].left = `${Math.round(x)}px`; this.nodes[i].right = null;
        el.style.left = `${x}px`; el.style.right = 'auto'; el.style.top = `${y}px`;
        this.wires();
      });
      el.addEventListener('pointerup', () => {
        if (!drag) return;
        drag = false;
        const c = at(el);
        ticks(c.x, c.y - 16, { n: 2, r: 4, len: 9, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
        sfx('kachi', c.x, c.y - 24, { size: 58, rot: -0.06, life: 0.45, ...hollow() });
        this.emit('move', { node: this.nodes[i].label, x: Math.round(el.offsetLeft), y: Math.round(el.offsetTop) });
      });
    });
  }

  wires() {
    const mid = (el) => [el.offsetLeft + el.offsetWidth / 2, el.offsetTop + el.offsetHeight / 2];
    const [x1, y1] = mid(this.els[0]), [x2, y2] = mid(this.els[1]), [x3, y3] = mid(this.els[2]);
    const curve = (ax, ay, bx, by) => `M${ax} ${ay} C${(ax + bx) / 2} ${ay}, ${(ax + bx) / 2} ${by}, ${bx} ${by}`;
    this.w1.setAttribute('d', curve(x1, y1, x2, y2));
    this.w2.setAttribute('d', curve(x2, y2, x3, y3));
  }
}
fx.define('anime-flow', SakugaFlow);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
