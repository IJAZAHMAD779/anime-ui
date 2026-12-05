// Sakuga Chip: a toggleable filter pill that squashes, slides in a check, and fires ticks & .
(() => {
function component(fx) {
const { at, esc, icon, squashy, ticks, puff, sfx, hollow } = fx;

class SakugaChip extends fx.Base {
  static observedAttributes = ['selected'];
  static css = `
    .chip { display: inline-flex; align-items: center; gap: 6px; padding: 7px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 999px; background: var(--sk-card); color: var(--sk-ink); font: 700 13.5px/1.1 inherit; box-shadow: 3px 4px 0 var(--sk-soft); cursor: pointer; will-change: transform; }
    .chip[aria-pressed="true"] { background: var(--sk-ink); color: #fff; box-shadow: 3px 4px 0 var(--sk-acc); }
    .chk { display: none; font-weight: 900; color: var(--sk-acc); }
    .chk .sk-ico { width: 12px; height: 12px; display: block; }
    .chip[aria-pressed="true"] .chk { display: inline; }`;

  get selected() { return this.hasAttribute('selected'); }
  set selected(v) { this.toggleAttribute('selected', !!v); }

  render() {
    return `<button class="chip" type="button" aria-pressed="${this.selected}">
      <span class="chk" aria-hidden="true">${icon('check', 12)}</span>
      <span><slot>Filter</slot></span>
    </button>`;
  }

  setup() {
    this.btn = this.$('.chip');
    this.sq = squashy(this.btn, { low: 0.78, wide: 0.25 });
    this.btn.addEventListener('click', () => {
      this.selected = !this.selected;
      this.btn.setAttribute('aria-pressed', String(this.selected));
      this.sq.pop.x = 1.14;
      const c = at(this.btn);
      if (this.selected) {
        ticks(c.x + c.w / 2 - 4, c.y - c.h / 2, { n: 3, r: 4, len: 12, dir: -0.7, fan: 0.45, life: 0.38 });
        sfx('kachi', c.x, c.y - 28, { size: 66, rot: -0.08, life: 0.52, ...hollow() });
      } else {
        puff(c.x, c.y + 12, { n: 3, size: 6, vx: 0, vy: 10, life: 0.38 });
      }
      this.emit('change', { selected: this.selected });
    });
  }

  attributeChangedCallback(n) {
    if (n === 'selected' && this.btn) this.btn.setAttribute('aria-pressed', String(this.selected));
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-chip', SakugaChip);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
