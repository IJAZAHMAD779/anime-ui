// Sakuga Dock: a macOS-style magnification dock where icons scale smoothly on pointer proximity and launch with .
(() => {
function component(fx) {
const { at, esc, ticks, sfx, hollow } = fx;

class SakugaDock extends fx.Base {
  static css = `
    .dock { display: inline-flex; align-items: flex-end; gap: 10px; padding: 10px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 20px; background: var(--sk-card); box-shadow: var(--sk-sh); }
    .app { width: 42px; height: 42px; border: 2.5px solid var(--sk-ink); border-radius: 13px; background: var(--sk-surf, #f4f6fa); font-size: 20px; display: grid; place-items: center; cursor: pointer; transform-origin: bottom center; transition: transform .12s ease-out; padding: 0; }
    .app:hover { background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); }`;

  render() {
    this.apps = [
      { ico: '⚡', name: 'Effects' },
      { ico: '🎨', name: 'Palette' },
      { ico: '🎬', name: 'Timeline' },
      { ico: '📦', name: 'Export' },
      { ico: '✨', name: 'Magic' },
    ];
    return `<div class="dock" role="toolbar" aria-label="App dock">
      ${this.apps.map((a, i) => `<button class="app" type="button" data-i="${i}" aria-label="${esc(a.name)}" title="${esc(a.name)}">${a.ico}</button>`).join('')}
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
    this.btns.forEach((b, i) => b.addEventListener('click', () => {
      const c = at(b);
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
