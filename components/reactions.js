// Sakuga Reactions: a reaction bar with real line icons, active pills, and kira/ticks on every tap.
(() => {
function component(fx) {
const { at, icon, squashy, kira, ticks, sfx, hollow } = fx;

class SakugaReactions extends fx.Base {
  static css = `
    .bar { display: inline-flex; gap: 4px; padding: 5px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 99px; background: var(--sk-card); box-shadow: var(--sk-sh); }
    .rx { display: inline-flex; align-items: center; gap: 5px; padding: 6px 10px; border: 2px solid transparent; border-radius: 99px; background: transparent; color: var(--sk-ink); font: 800 13px/1 -apple-system, BlinkMacSystemFont, "Inter", "Segoe UI", system-ui, sans-serif; cursor: pointer; will-change: transform; transition: background .15s ease, border-color .15s ease; }
    .rx .sk-ico { width: 16px; height: 16px; color: var(--sk-dim); transition: color .15s ease, transform .18s cubic-bezier(.34,1.56,.64,1); }
    .rx:hover { background: var(--sk-surf, #f4f6fa); }
    .rx:hover .sk-ico { color: var(--sk-ink); transform: translateY(-1px) rotate(-6deg); }
    .rx:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }
    .rx.on { border-color: var(--sk-acc); background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); }
    .rx.on .sk-ico { color: var(--sk-acc); }
    .rx .ct { min-width: 12px; color: var(--sk-dim); font-variant-numeric: tabular-nums; }
    .rx.on .ct { color: var(--sk-ink); }
    @media (max-width: 340px) { .rx { padding: 6px 8px; } .rx .sk-ico { width: 15px; height: 15px; } }`;

  render() {
    this.items = [
      { key: 'flame', label: 'Fire', n: 12, on: false },
      { key: 'bolt', label: 'Hype', n: 8, on: true },
      { key: 'heart', label: 'Love', n: 5, on: false },
    ];
    return `<div class="bar" role="group" aria-label="Reactions">${this.items.map((r, i) => `<button class="rx${r.on ? ' on' : ''}" type="button" data-i="${i}" aria-label="${r.label}" aria-pressed="${r.on}">${icon(r.key, 16)}<span class="ct">${r.n}</span></button>`).join('')}</div>`;
  }

  setup() {
    this.btns = this.$$('.rx');
    this.sqs = this.btns.map((b) => squashy(b, { low: 0.74, wide: 0.25 }));
    this.btns.forEach((b, i) => b.addEventListener('click', () => {
      const it = this.items[i];
      it.on = !it.on; it.n = Math.max(0, it.n + (it.on ? 1 : -1));
      b.classList.toggle('on', it.on);
      b.setAttribute('aria-pressed', String(it.on));
      b.querySelector('.ct').textContent = it.n;
      const c = at(b);
      if (it.on) {
        kira(c.x, c.y - 16, { r: 10, life: 0.65 });
        ticks(c.x, c.y - 14, { n: 3, r: 4, len: 9, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
        sfx('pon', c.x, c.y - 28, { size: 56, rot: -0.06, life: 0.45, ...hollow() });
      }
      this.emit('change', { emoji: it.key, reaction: it.key, count: it.n, active: it.on });
    }));
  }

  frame(dt) { this.sqs.forEach((s) => s.step(dt)); }
}
fx.define('anime-reactions', SakugaReactions);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
