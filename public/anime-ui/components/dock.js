// Sakuga Dock: a macOS-style magnification dock with real line icons, hover labels, and a pon on launch.
(() => {
function component(fx) {
const { at, esc, icon, ticks, sfx, hollow } = fx;

class SakugaDock extends fx.Base {
  static css = `
    .dock { display: inline-flex; align-items: flex-end; gap: 9px; padding: 11px 14px 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 20px; background: var(--sk-card); box-shadow: var(--sk-sh); }
    .app { position: relative; width: 42px; height: 42px; border: 2.5px solid var(--sk-ink); border-radius: 13px; background: var(--sk-surf, #f4f6fa); color: var(--sk-ink); display: grid; place-items: center; cursor: pointer; transform-origin: bottom center; transition: transform .13s ease-out, background .15s ease; padding: 0; }
    .app .sk-ico { width: 21px; height: 21px; }
    .app:nth-child(2) { background: var(--sk-acc-soft); }
    .app:nth-child(3) { background: color-mix(in srgb, var(--sk-acc) 10%, var(--sk-card)); }
    .app:nth-child(5) { background: color-mix(in srgb, var(--sk-soft) 34%, var(--sk-card)); }
    .app:hover, .app:focus-visible { background: var(--sk-acc-soft); }
    .app:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 3px; }
    .app::after { content: attr(data-name); position: absolute; left: 50%; bottom: calc(100% + 14px); padding: 4px 8px; border: 2px solid var(--sk-ink); border-radius: 7px; background: var(--sk-card); color: var(--sk-ink); font: 800 10.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; white-space: nowrap; opacity: 0; transform: translate(-50%, 4px) scale(.9); pointer-events: none; transition: opacity .14s ease, transform .16s cubic-bezier(.34,1.56,.64,1); box-shadow: 2px 2px 0 var(--sk-soft); }
    .app::before { content: ""; position: absolute; left: 50%; bottom: -7px; width: 4px; height: 4px; margin-left: -2px; border-radius: 50%; background: var(--sk-ink); opacity: 0; transition: opacity .15s ease; }
    .app:hover::after, .app:focus-visible::after { opacity: 1; transform: translate(-50%, 0) scale(1); }
    .app:hover::before, .app:focus-visible::before { opacity: .45; }
    .app.pop { animation: dock-pop .34s cubic-bezier(.34,1.56,.64,1); }
    @keyframes dock-pop { 0% { transform: scale(1); } 38% { transform: translateY(-5px) scale(1.14); } 100% { transform: scale(1); } }
    @media (max-width: 380px) { .dock { gap: 7px; padding: 9px 10px 10px; } .app { width: 38px; height: 38px; border-radius: 11px; } .app .sk-ico { width: 18px; height: 18px; } }`;

  render() {
    this.apps = [
      { ico: 'bolt', name: 'Effects' },
      { ico: 'palette', name: 'Palette' },
      { ico: 'layers', name: 'Timeline' },
      { ico: 'download', name: 'Export' },
      { ico: 'sparkles', name: 'Magic' },
    ];
    return `<div class="dock" role="toolbar" aria-label="App dock">
      ${this.apps.map((a, i) => `<button class="app" type="button" data-i="${i}" data-name="${esc(a.name)}" aria-label="${esc(a.name)}" title="${esc(a.name)}">${icon(a.ico, 21)}</button>`).join('')}
    </div>`;
  }

  setup() {
    this.dock = this.$('.dock'); this.btns = this.$$('.app');
    this.dock.addEventListener('pointermove', (e) => {
      this.btns.forEach((b) => {
        const r = b.getBoundingClientRect();
        const dist = Math.abs(e.clientX - (r.left + r.width / 2));
        const sc = 1 + Math.max(0, 1 - dist / 95) * 0.48;
        b.style.transform = `scale(${sc.toFixed(2)}) translateY(${(-(sc - 1) * 14).toFixed(1)}px)`;
      });
    });
    this.dock.addEventListener('pointerleave', () => {
      this.btns.forEach((b) => { b.style.transform = ''; });
    });
    this.dock.addEventListener('keydown', (e) => {
      const i = this.btns.indexOf(document.activeElement);
      if (i < 0) return;
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        this.btns[(i + (e.key === 'ArrowRight' ? 1 : -1) + this.btns.length) % this.btns.length].focus();
      }
    });
    this.btns.forEach((b, i) => b.addEventListener('click', () => {
      const c = at(b);
      b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop');
      ticks(c.x, c.y - 24, { n: 3, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.35 });
      sfx('pon', c.x, c.y - 42, { size: 62, rot: -0.06, life: 0.5, ...hollow() });
      this.emit('launch', this.apps[i]);
    }));
  }
}
fx.define('anime-dock', SakugaDock);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
