// Sakuga Kanban: multi-lane drag-and-drop workflow board; dragging tilts the card, dropping lands with dust puffs & .
(() => {
function component(fx) {
const { at, esc, puff, ticks, sfx, dotted } = fx;

class SakugaKanban extends fx.Base {
  static css = `
    :host { width: 100%; }
    .board { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
    .col { padding: 10px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-surf, #f4f6fa); min-height: 170px; display: flex; flex-direction: column; gap: 8px; }
    .col.over { background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); border-color: var(--sk-acc); }
    .chd { display: flex; align-items: center; justify-content: space-between; font: italic 800 13px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-ink); }
    .cnt { padding: 1px 7px; border-radius: 99px; background: var(--sk-card); border: 1.5px solid var(--sk-ink); font-size: 11px; }
    .card { padding: 9px 10px; border: 2px solid var(--sk-ink); border-radius: 11px; background: var(--sk-card); box-shadow: 3px 4px 0 var(--sk-soft); font-size: 12.5px; font-weight: 700; cursor: grab; user-select: none; }
    .card:active { cursor: grabbing; transform: rotate(-2deg) scale(1.03); }
    .tag { display: inline-block; margin-top: 4px; padding: 1px 6px; border-radius: 6px; background: var(--sk-surf, #f4f6fa); font-size: 10.5px; color: var(--sk-dim); }
    @media (max-width: 640px) { .board { grid-template-columns: 1fr; } }`;

  render() {
    this.cols = [
      { id: 'todo', title: 'Roughs', cards: [{ id: '1', text: 'Draw impact keyframe', tag: 'Cut 04' }, { id: '2', text: 'Trace SFX paths', tag: 'Art' }] },
      { id: 'prog', title: 'In-Between', cards: [{ id: '3', text: 'Spring smear timing', tag: 'Physics' }] },
      { id: 'done', title: 'Composite', cards: [{ id: '4', text: '2D canvas layer', tag: 'Shipped' }] },
    ];
    return `<div class="board" role="region" aria-label="Kanban board"></div>`;
  }

  setup() {
    this.board = this.$('.board');
    this.dragId = null; this.fromCol = null;
    this.draw();
  }

  draw() {
    this.board.innerHTML = this.cols.map((c) => `
      <div class="col" data-col="${c.id}">
        <div class="chd"><span>${esc(c.title)}</span><span class="cnt">${c.cards.length}</span></div>
        ${c.cards.map((k) => `<div class="card" draggable="true" data-id="${k.id}" data-col="${c.id}">
          <div>${esc(k.text)}</div><span class="tag">${esc(k.tag)}</span>
        </div>`).join('')}
      </div>`).join('');

    this.board.querySelectorAll('.card').forEach((el) => {
      el.addEventListener('dragstart', () => { this.dragId = el.dataset.id; this.fromCol = el.dataset.col; });
      el.addEventListener('click', () => {
        // Click-to-advance fallback for touch/quick testing
        const ci = this.cols.findIndex((c) => c.id === el.dataset.col);
        const next = this.cols[(ci + 1) % this.cols.length];
        this.moveCard(el.dataset.id, el.dataset.col, next.id);
      });
    });

    this.board.querySelectorAll('.col').forEach((colEl) => {
      colEl.addEventListener('dragover', (e) => { e.preventDefault(); colEl.classList.add('over'); });
      colEl.addEventListener('dragleave', () => colEl.classList.remove('over'));
      colEl.addEventListener('drop', (e) => {
        e.preventDefault(); colEl.classList.remove('over');
        if (this.dragId && this.fromCol) this.moveCard(this.dragId, this.fromCol, colEl.dataset.col);
        this.dragId = null; this.fromCol = null;
      });
    });
  }

  moveCard(id, fromId, toId) {
    if (fromId === toId) return;
    const from = this.cols.find((c) => c.id === fromId);
    const to = this.cols.find((c) => c.id === toId);
    const idx = from?.cards.findIndex((c) => c.id === id) ?? -1;
    if (idx < 0 || !to) return;
    const [card] = from.cards.splice(idx, 1);
    to.cards.push(card);
    this.draw();
    const targetEl = this.board.querySelector(`.card[data-id="${id}"]`);
    if (targetEl) {
      const c = at(targetEl);
      puff(c.x - 18, c.y + 12, { n: 3, size: 7, vx: -16, vy: 8, life: 0.45 });
      puff(c.x + 18, c.y + 12, { n: 3, size: 7, vx: 16, vy: 8, life: 0.45 });
      ticks(c.x, c.y - 16, { n: 3, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.35 });
      sfx('zuza', c.x, c.y - 26, { size: 78, rot: -0.06, life: 0.58, ...dotted() });
    }
    this.emit('move', { id, from: fromId, to: toId, text: card.text });
  }
}
fx.define('anime-kanban', SakugaKanban);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
