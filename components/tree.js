// Sakuga Tree: an expandable file/folder tree where toggling folders squashes the row and pops ticks & .
(() => {
function component(fx) {
const { at, esc, ticks, sfx, hollow } = fx;

class SakugaTree extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 320px; }
    .box { padding: 10px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .row { width: 100%; display: flex; align-items: center; gap: 8px; padding: 6px 8px; border: 0; border-radius: 9px; background: transparent; color: var(--sk-ink); font-weight: 700; font-size: 13.5px; cursor: pointer; text-align: left; }
    .row:hover { background: var(--sk-surf, #f4f6fa); }
    .ch { padding-left: 18px; }
    .ch.hid { display: none; }`;

  render() {
    return `<div class="box" role="tree">
      <div class="node">
        <button class="row dir" type="button" aria-expanded="true"><span>▾ 📁</span><span>anime-vfx/</span></button>
        <div class="ch">
          <button class="row file" type="button"><span>📄</span><span>core.js</span></button>
          <button class="row dir2" type="button" aria-expanded="true"><span>▾ 📁</span><span>components/</span></button>
          <div class="ch">
            <button class="row file" type="button"><span>⚡</span><span>button.js</span></button>
            <button class="row file" type="button"><span>⚡</span><span>toggle.js</span></button>
          </div>
        </div>
      </div>
    </div>`;
  }

  setup() {
    this.$$('.dir, .dir2').forEach((d) => {
      d.addEventListener('click', () => {
        const ch = d.nextElementSibling;
        const open = ch.classList.toggle('hid') === false;
        d.setAttribute('aria-expanded', String(open));
        d.firstElementChild.textContent = open ? '▾ 📁' : '▸ 📁';
        const c = at(d);
        ticks(c.x - c.w / 2 + 12, c.y, { n: 2, r: 4, len: 9, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
        sfx('kachi', c.x + 20, c.y - 18, { size: 60, rot: -0.06, life: 0.45, ...hollow() });
      });
    });
    this.$$('.file').forEach((f) => f.addEventListener('click', () => {
      const c = at(f);
      ticks(c.x + c.w / 2, c.y, { n: 2, r: 4, len: 9, dir: 0, fan: 0.4, life: 0.3 });
      this.emit('select', { file: f.textContent.trim() });
    }));
  }
}
fx.define('anime-tree', SakugaTree);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
