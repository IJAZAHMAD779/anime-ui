// Sakuga Reactions: an interactive emoji reaction bar where clicking launches kira glints, ticks & .
(() => {
function component(fx) {
const { at, squashy, kira, ticks, sfx, hollow } = fx;

class SakugaReactions extends fx.Base {
  static css = `
    .bar { display: inline-flex; gap: 6px; padding: 6px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 99px; background: var(--sk-card); box-shadow: var(--sk-sh); }
    .rx { display: inline-flex; align-items: center; gap: 4px; padding: 5px 10px; border: 2px solid transparent; border-radius: 99px; background: var(--sk-surf, #f4f6fa); font-weight: 800; font-size: 13px; cursor: pointer; will-change: transform; }
    .rx.on { border-color: var(--sk-acc); background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); }`;

  render() {
    this.items = [{ e: '🔥', n: 12, on: false }, { e: '⚡', n: 8, on: true }, { e: '✨', n: 5, on: false }];
    return `<div class="bar">${this.items.map((r, i) => `<button class="rx${r.on ? ' on' : ''}" type="button" data-i="${i}">${r.e} <span>${r.n}</span></button>`).join('')}</div>`;
  }

  setup() {
    this.btns = this.$$('.rx');
    this.sqs = this.btns.map((b) => squashy(b, { low: 0.74, wide: 0.25 }));
    this.btns.forEach((b, i) => b.addEventListener('click', () => {
      const it = this.items[i];
      it.on = !it.on; it.n += it.on ? 1 : -1;
      b.classList.toggle('on', it.on);
      b.querySelector('span').textContent = it.n;
      const c = at(b);
      if (it.on) {
        kira(c.x, c.y - 16, { r: 10, life: 0.65 });
        ticks(c.x, c.y - 14, { n: 3, r: 4, len: 9, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
        sfx('pon', c.x, c.y - 28, { size: 56, rot: -0.06, life: 0.45, ...hollow() });
      }
      this.emit('change', { emoji: it.e, count: it.n, active: it.on });
    }));
  }

  frame(dt) { this.sqs.forEach((s) => s.step(dt)); }
}
fx.define('anime-reactions', SakugaReactions);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
