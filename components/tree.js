// Sakuga Tree: an expandable project tree with real folder/file icons, guide lines, and a tick/kachi on every open.
(() => {
function component(fx) {
const { at, esc, icon, ticks, sfx, hollow } = fx;

class SakugaTree extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 330px; }
    .box { padding: 10px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .hd { display: flex; align-items: center; gap: 7px; padding: 2px 8px 9px; color: var(--sk-dim); font: 800 9.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .12em; text-transform: uppercase; }
    .hd .sk-ico { width: 13px; height: 13px; }
    .row { width: 100%; min-height: 30px; display: flex; align-items: center; gap: 7px; padding: 5px 8px; border: 0; border-radius: 8px; background: transparent; color: var(--sk-ink); font: 700 13px/1.2 -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", system-ui, sans-serif; cursor: pointer; text-align: left; transition: background .12s ease; }
    .row:hover { background: var(--sk-surf, #f4f6fa); }
    .row:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: -1px; }
    .row.sel { background: var(--sk-acc-soft); font-weight: 800; }
    .tw { width: 12px; height: 12px; flex: none; color: var(--sk-dim); display: grid; place-items: center; transition: transform .16s cubic-bezier(.34,1.56,.64,1); }
    .tw .sk-ico { width: 12px; height: 12px; }
    .node.closed > .row .tw { transform: rotate(-90deg); }
    .ic { width: 16px; height: 16px; flex: none; display: grid; place-items: center; color: var(--sk-dim); }
    .ic .sk-ico { width: 16px; height: 16px; }
    .node > .row .ic, .row.dir .ic { color: var(--sk-acc); }
    .nm { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .badge { margin-left: auto; min-width: 18px; padding: 1px 5px; border-radius: 99px; background: var(--sk-surf-2, #eaeef5); color: var(--sk-dim); font-size: 10px; font-weight: 800; text-align: center; }
    .ch { display: grid; gap: 1px; margin-left: 14px; padding-left: 9px; border-left: 2px dashed color-mix(in srgb, var(--sk-soft) 78%, transparent); overflow: hidden; }
    .ch.hid { display: none; }
    .foot { margin: 8px 4px 0; padding-top: 8px; border-top: 2px dashed var(--sk-soft); color: var(--sk-dim); font-size: 10.5px; font-weight: 700; }`;

  render() {
    return `<div class="box" role="tree" aria-label="Project files">
      <div class="hd">${icon('layers', 13)} Project</div>
      <div class="node" role="treeitem" aria-expanded="true" aria-level="1">
        <button class="row dir" type="button"><span class="tw">${icon('chevronDown', 12)}</span><span class="ic">${icon('folderOpen', 16)}</span><span class="nm">anime-vfx</span><span class="badge">3</span></button>
        <div class="ch" role="group">
          <button class="row file sel" type="button" data-name="core.js" aria-selected="true"><span class="tw"></span><span class="ic">${icon('code', 16)}</span><span class="nm">core.js</span></button>
          <div class="node" role="treeitem" aria-expanded="true" aria-level="2">
            <button class="row dir" type="button"><span class="tw">${icon('chevronDown', 12)}</span><span class="ic">${icon('folderOpen', 16)}</span><span class="nm">components</span><span class="badge">2</span></button>
            <div class="ch" role="group">
              <button class="row file" type="button" data-name="button.js"><span class="tw"></span><span class="ic">${icon('file', 16)}</span><span class="nm">button.js</span></button>
              <button class="row file" type="button" data-name="toggle.js"><span class="tw"></span><span class="ic">${icon('file', 16)}</span><span class="nm">toggle.js</span></button>
            </div>
          </div>
        </div>
      </div>
      <div class="foot">6 files · 42.8 KB</div>
    </div>`;
  }

  setup() {
    this.$$('.dir').forEach((d) => {
      d.addEventListener('click', () => {
        const node = d.parentElement;
        const ch = d.nextElementSibling;
        if (!ch) return;
        const open = ch.classList.toggle('hid') === false;
        node.classList.toggle('closed', !open);
        node.setAttribute('aria-expanded', String(open));
        const f = d.querySelector('.ic');
        if (f) f.innerHTML = icon(open ? 'folderOpen' : 'folder', 16);
        const c = at(d);
        ticks(c.x - c.w / 2 + 12, c.y, { n: 2, r: 4, len: 9, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
        sfx('kachi', c.x + 20, c.y - 18, { size: 60, rot: -0.06, life: 0.45, ...hollow() });
      });
    });
    this.$$('.file').forEach((f) => f.addEventListener('click', () => {
      this.$$('.file').forEach((x) => { x.classList.remove('sel'); x.removeAttribute('aria-selected'); });
      f.classList.add('sel'); f.setAttribute('aria-selected', 'true');
      const c = at(f);
      ticks(c.x + c.w / 2, c.y, { n: 2, r: 4, len: 9, dir: 0, fan: 0.4, life: 0.3 });
      this.emit('select', { file: f.dataset.name || f.querySelector('.nm')?.textContent || '' });
    }));
  }
}
fx.define('anime-tree', SakugaTree);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
