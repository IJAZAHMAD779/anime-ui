// Sakuga Badge: a status/notification counter pill that pops on a spring with ticks &  when updated.
(() => {
function component(fx) {
const { at, esc, squashy, Spring, ticks, kira, sfx, hollow } = fx;

class SakugaBadge extends fx.Base {
  static observedAttributes = ['count', 'tone'];
  static css = `
    .wrap { display: inline-flex; align-items: center; gap: 10px; }
    .pill { display: inline-flex; align-items: center; gap: 6px; padding: 5px 12px; border: 2.5px solid var(--sk-ink); border-radius: 999px; background: var(--sk-card); font: italic 800 13.5px/1 "Avenir Next", "Nunito", system-ui, sans-serif; box-shadow: 3px 4px 0 var(--sk-soft); cursor: pointer; will-change: transform; }
    .cnt { display: inline-grid; place-items: center; min-width: 22px; height: 22px; padding: 0 6px; border-radius: 999px; background: var(--sk-acc); color: #fff; font: 800 12px/1 inherit; will-change: transform; }`;

  get count() { return this._cnt; }
  set count(v) { this._cnt = Math.max(0, Number(v) || 0); this.sync(); }

  render() {
    this._cnt = Math.max(0, Number(this.getAttribute('count')) || 3);
    const label = esc(this.getAttribute('label') || 'Notifications');
    return `<div class="wrap">
      <button class="pill" type="button"><span>${label}</span><span class="cnt">${this._cnt}</span></button>
    </div>`;
  }

  setup() {
    this.pill = this.$('.pill'); this.cnt = this.$('.cnt');
    this.sq = squashy(this.pill, { low: 0.8, wide: 0.25 });
    this.pop = new Spring(1, 520, 14);
    this.pill.addEventListener('click', () => this.bump());
  }

  bump(by = 1) {
    this._cnt += by;
    this.sync();
    this.pop.x = 1.45;
    const c = at(this.cnt);
    ticks(c.x, c.y - 14, { n: 3, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.55, life: 0.35 });
    kira(c.x + 12, c.y - 10, { r: 9, life: 0.6 });
    sfx('pon', c.x, c.y - 28, { size: 62, rot: -0.08, life: 0.5, ...hollow() });
    this.emit('change', { count: this._cnt });
  }

  sync() { if (this.cnt) this.cnt.textContent = this._cnt; }

  frame(dt) {
    this.sq.step(dt);
    const p = this.pop.step(dt);
    this.cnt.style.transform = Math.abs(p - 1) < 0.002 ? '' : `scale(${p.toFixed(3)})`;
  }
}
fx.define('anime-badge', SakugaBadge);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
