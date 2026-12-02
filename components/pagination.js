// Sakuga Pagination: page bar where the active pill springs to the picked page, landing with dust & .
(() => {
function component(fx) {
const { at, esc, squashy, Spring, puff, ticks, sfx, hollow } = fx;

class SakugaPagination extends fx.Base {
  static observedAttributes = ['total', 'current'];
  static css = `
    .bar { display: inline-flex; align-items: center; gap: 4px; padding: 5px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .pg { min-width: 34px; height: 34px; padding: 0 8px; border: 0; border-radius: 10px; background: transparent; color: var(--sk-ink); font-weight: 800; font-size: 13.5px; cursor: pointer; display: grid; place-items: center; will-change: transform; }
    .pg:hover:not(:disabled) { background: var(--sk-surf, #f4f6fa); }
    .pg[aria-current="page"] { background: var(--sk-acc); color: #fff; }
    .pg:disabled { opacity: .35; cursor: not-allowed; }`;

  get total() { return Math.max(1, Number(this.getAttribute('total')) || 5); }
  get current() { return this._cur; }
  set current(v) { this._cur = Math.min(this.total, Math.max(1, Number(v) || 1)); this.sync(); }

  render() {
    this._cur = Math.min(this.total, Math.max(1, Number(this.getAttribute('current')) || 1));
    const pages = Array.from({ length: this.total }, (_, i) => i + 1);
    return `<nav class="bar" aria-label="Pagination">
      <button class="pg prev" type="button" aria-label="Previous page">&lsaquo;</button>
      ${pages.map((p) => `<button class="pg num" type="button" data-p="${p}">${p}</button>`).join('')}
      <button class="pg next" type="button" aria-label="Next page">&rsaquo;</button>
    </nav>`;
  }

  setup() {
    this.prev = this.$('.prev'); this.next = this.$('.next'); this.nums = this.$$('.num');
    this.sqs = this.$$('.pg').map((b) => squashy(b, { low: 0.76, wide: 0.25 }));
    this.pop = new Spring(1, 500, 14);
    this.sync();

    this.prev.addEventListener('click', () => this.go(this._cur - 1, true));
    this.next.addEventListener('click', () => this.go(this._cur + 1, true));
    this.nums.forEach((b) => b.addEventListener('click', () => this.go(Number(b.dataset.p), true)));
  }

  go(p, fxOn) {
    const next = Math.min(this.total, Math.max(1, p));
    if (next === this._cur) return;
    this._cur = next;
    this.sync();
    if (fxOn) {
      this.pop.x = 1.28;
      const active = this.nums[next - 1];
      if (active) {
        const c = at(active);
        puff(c.x, c.y + 16, { n: 3, size: 6.5, vx: 0, vy: 10, life: 0.42 });
        ticks(c.x, c.y - 16, { n: 3, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.32 });
        sfx('pon', c.x, c.y - 30, { size: 66, rot: -0.06, life: 0.52, ...hollow() });
      }
      this.emit('change', { page: this._cur });
    }
  }

  sync() {
    if (!this.nums) return;
    this.nums.forEach((b) => {
      const p = Number(b.dataset.p);
      if (p === this._cur) b.setAttribute('aria-current', 'page');
      else b.removeAttribute('aria-current');
    });
    this.prev.disabled = this._cur <= 1;
    this.next.disabled = this._cur >= this.total;
  }

  frame(dt) {
    this.sqs.forEach((s) => s.step(dt));
    const p = this.pop.step(dt);
    const active = this.nums[this._cur - 1];
    if (active && Math.abs(p - 1) > 0.002) active.style.transform = `scale(${p.toFixed(3)})`;
  }
}
fx.define('anime-pagination', SakugaPagination);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
