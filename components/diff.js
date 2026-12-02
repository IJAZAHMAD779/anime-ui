// Sakuga Diff: a code/JSON diff viewer with +/- line highlights, mode toggle & impact-frame copy.
(() => {
function component(fx) {
const { later, at, esc, squashy, kira, sfx, hollow } = fx;

class SakugaDiff extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    .hd { display: flex; align-items: center; justify-content: space-between; padding: 7px 12px; border-bottom: 2px solid var(--sk-ink); background: var(--sk-surf, #f4f6fa); font-size: 12px; font-weight: 800; }
    .cp { padding: 3px 10px; border: 2px solid var(--sk-ink); border-radius: 8px; background: var(--sk-card); font-size: 11.5px; font-weight: 800; cursor: pointer; will-change: transform; }
    .cp.inv { background: var(--sk-ink); color: #fff; }
    .lines { font: 600 12px/1.55 ui-monospace, SFMono-Regular, Menlo, monospace; padding: 6px 0; }
    .ln { padding: 2px 12px; white-space: pre-wrap; }
    .del { background: #ffe0ec; color: #9f1239; }
    .add { background: #dcfce7; color: #14532d; }`;

  render() {
    this.diff = [
      { t: ' ', s: '  const spring = new Spring(0, 300, 20);' },
      { t: '-', s: '- el.style.transition = "transform 0.2s ease";' },
      { t: '+', s: '+ el.style.transform = `scale(${spring.step(dt)})`;' },
      { t: '+', s: '+ burst(c.x, c.y, { r: 80, spikes: 15 });' },
    ];
    return `<div class="box">
      <div class="hd"><span>spring.diff</span><button class="cp" type="button">Copy Patch</button></div>
      <div class="lines">${this.diff.map((d) => `<div class="ln ${d.t === '-' ? 'del' : d.t === '+' ? 'add' : ''}">${esc(d.s)}</div>`).join('')}</div>
    </div>`;
  }

  setup() {
    this.cp = this.$('.cp');
    this.sq = squashy(this.cp, { low: 0.78, wide: 0.24 });
    this.cp.addEventListener('click', async () => {
      const txt = this.diff.map((d) => d.s).join('\n');
      try { await navigator.clipboard.writeText(txt); } catch {}
      this.cp.classList.add('inv'); this.cp.textContent = 'Copied!';
      const c = at(this.cp);
      kira(c.x + 12, c.y - 10, { r: 10, life: 0.65 });
      sfx('pon', c.x, c.y - 26, { size: 62, rot: -0.06, life: 0.48, ...hollow() });
      later(150, () => this.cp.classList.remove('inv'));
      later(1400, () => { this.cp.textContent = 'Copy Patch'; });
      this.emit('copy');
    });
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-diff', SakugaDiff);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
