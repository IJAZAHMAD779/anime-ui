// Sakuga Copy: a copy-to-clipboard button that inverts for one impact frame, fires kira glints & , and shows "Copied!".
(() => {
function component(fx) {
const { later, at, esc, squashy, kira, ticks, sfx, hollow } = fx;

class SakugaCopy extends fx.Base {
  static css = `
    .btn { display: inline-flex; align-items: center; gap: 8px; padding: 9px 15px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); color: var(--sk-ink); font: 700 13.5px/1.1 inherit; box-shadow: var(--sk-sh); cursor: pointer; will-change: transform; }
    .btn.inv { background: var(--sk-ink); color: #fff; box-shadow: none; }
    .code { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace; font-size: 12.5px; }`;

  render() {
    const val = this.getAttribute('value') || 'npm i anime-vfx';
    const label = this.getAttribute('label') || val;
    return `<button class="btn" type="button"><span class="code">${esc(label)}</span><span class="st">Copy</span></button>`;
  }

  setup() {
    this.btn = this.$('.btn'); this.st = this.$('.st');
    this.sq = squashy(this.btn, { low: 0.78, wide: 0.25 });
    this.btn.addEventListener('click', async () => {
      const text = this.getAttribute('value') || this.textContent.trim();
      try { await navigator.clipboard.writeText(text); } catch {}
      this.btn.classList.add('inv');
      this.sq.pop.x = 1.15;
      this.st.textContent = 'Copied!';
      const c = at(this.btn);
      kira(c.x + c.w / 2 - 10, c.y - c.h / 2 + 4, { r: 12, life: 0.75 });
      ticks(c.x - c.w / 2, c.y, { n: 3, r: 4, len: 12, dir: Math.PI, fan: 0.45, life: 0.35 });
      sfx('pon', c.x, c.y - 30, { size: 70, rot: -0.06, life: 0.55, ...hollow() });
      later(150, () => this.btn.classList.remove('inv'));
      later(1600, () => { this.st.textContent = 'Copy'; });
      this.emit('copy', { value: text });
    });
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-copy', SakugaCopy);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
