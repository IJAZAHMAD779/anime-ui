// Sakuga Mindmap: a radial node-branch mindmap where clicking nodes pops puffs & .
(() => {
function component(fx) {
const { at, esc, puff, sfx, hollow } = fx;

class SakugaMindmap extends fx.Base {
  static css = `
    :host { width: 100%; }
    .map { position: relative; height: 160px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    svg { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
    .nd { position: absolute; padding: 6px 11px; border: 2.5px solid var(--sk-ink); border-radius: 99px; background: var(--sk-surf, #f4f6fa); font: italic 800 12px/1 "Avenir Next", "Nunito", system-ui, sans-serif; cursor: pointer; transform: translate(-50%, -50%); }
    .nd.root { background: var(--sk-acc); color: #fff; padding: 9px 14px; font-size: 13px; }`;

  render() {
    this.nodes = [
      { id: 'root', label: 'Anime UI', x: 50, y: 50, root: true },
      { id: 'a', label: 'Springs', x: 20, y: 24 },
      { id: 'b', label: 'Canvas', x: 80, y: 24 },
      { id: 'c', label: 'A11y', x: 22, y: 78 },
      { id: 'd', label: 'SFX', x: 78, y: 78 },
    ];
    return `<div class="map">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        ${this.nodes.slice(1).map((n) => `<line x1="50" y1="50" x2="${n.x}" y2="${n.y}" stroke="var(--sk-track, #d0d7e3)" stroke-width="1.2"/>`).join('')}
      </svg>
      ${this.nodes.map((n) => `<button class="nd${n.root ? ' root' : ''}" type="button" style="left:${n.x}%;top:${n.y}%" data-n="${esc(n.label)}">${esc(n.label)}</button>`).join('')}
    </div>`;
  }

  setup() {
    this.$$('.nd').forEach((b) => b.addEventListener('click', () => {
      const c = at(b);
      puff(c.x, c.y, { n: 3, size: 7, vx: 0, vy: -10, life: 0.45 });
      sfx('pon', c.x, c.y - 24, { size: 58, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('select', { node: b.dataset.n });
    }));
  }
}
fx.define('anime-mindmap', SakugaMindmap);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
