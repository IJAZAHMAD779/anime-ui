// Sakuga Sortable: a drag-and-drop / button reorderable list that swaps items with puffs & .
(() => {
function component(fx) {
const { at, esc, puff, sfx, dotted } = fx;

class SakugaSortable extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 300px; }
    .list { display: grid; gap: 7px; }
    .row { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 12px; background: var(--sk-card); box-shadow: 3px 4px 0 var(--sk-soft); font-weight: 700; font-size: 13px; cursor: grab; }
    .mv { border: 1.5px solid var(--sk-ink); border-radius: 7px; background: var(--sk-surf, #f4f6fa); font-weight: 800; font-size: 11px; padding: 2px 7px; cursor: pointer; }`;

  render() {
    this.items = ['1. Rough Layout', '2. Key Animation', '3. VFX Pass'];
    return `<div class="list" role="list"></div>`;
  }

  setup() {
    this.list = this.$('.list');
    this.draw();
  }

  draw() {
    this.list.innerHTML = this.items.map((t, i) => `<div class="row" role="listitem" draggable="true" data-i="${i}">
      <span>&#8942;&#8942; ${esc(t)}</span>
      <div style="display:flex;gap:4px">
        <button class="mv up" type="button" data-i="${i}" aria-label="Move up">&uarr;</button>
        <button class="mv dn" type="button" data-i="${i}" aria-label="Move down">&darr;</button>
      </div>
    </div>`).join('');

    const swap = (a, b) => {
      if (b < 0 || b >= this.items.length) return;
      [this.items[a], this.items[b]] = [this.items[b], this.items[a]];
      this.draw();
      const row = this.list.children[b];
      if (row) {
        const c = at(row);
        puff(c.x, c.y, { n: 3, size: 7, vx: 0, vy: 10, life: 0.42 });
        sfx('zuza', c.x, c.y - 22, { size: 70, rot: -0.06, life: 0.52, ...dotted() });
      }
      this.emit('reorder', { items: [...this.items] });
    };

    this.list.querySelectorAll('.up').forEach((b) => b.addEventListener('click', () => swap(Number(b.dataset.i), Number(b.dataset.i) - 1)));
    this.list.querySelectorAll('.dn').forEach((b) => b.addEventListener('click', () => swap(Number(b.dataset.i), Number(b.dataset.i) + 1)));
  }
}
fx.define('anime-sortable', SakugaSortable);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
