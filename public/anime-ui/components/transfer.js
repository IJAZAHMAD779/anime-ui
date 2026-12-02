// Sakuga Transfer: a dual-list shuttle control; moving items across lists fires speed lines & 
(() => {
function component(fx) {
const { at, esc, squashy, lines, puff, sfx } = fx;

class SakugaTransfer extends fx.Base {
  static css = `
    :host { width: 100%; }
    .wrap { display: grid; grid-template-columns: 1fr auto 1fr; gap: 10px; align-items: center; }
    .pane { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    .hd { padding: 7px 10px; background: var(--sk-surf, #f4f6fa); border-bottom: 1.5px solid var(--sk-track, #d0d7e3); font: italic 800 12.5px/1 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .list { height: 120px; overflow-y: auto; padding: 4px; }
    .it { width: 100%; padding: 6px 8px; border: 0; border-radius: 8px; background: transparent; text-align: left; font-size: 12.5px; font-weight: 700; cursor: pointer; color: var(--sk-ink); display: block; }
    .it:hover { background: var(--sk-surf, #f4f6fa); }
    .it.sel { background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); color: var(--sk-acc); }
    .mid { display: grid; gap: 8px; }
    .mv { width: 36px; height: 34px; border: 2.5px solid var(--sk-ink); border-radius: 10px; background: var(--sk-card); font-weight: 900; cursor: pointer; box-shadow: 2px 3px 0 var(--sk-soft); will-change: transform; }
    @media (max-width: 520px) { .wrap { grid-template-columns: 1fr; } .mid { grid-auto-flow: column; justify-content: center; } }`;

  render() {
    this.left = ['Burst', 'Smear', 'Shards', 'Cumulus'];
    this.right = ['Speed Lines', 'Kira Glint'];
    this.selL = new Set(['Burst']); this.selR = new Set();
    return `<div class="wrap">
      <div class="pane"><div class="hd">Available</div><div class="list L"></div></div>
      <div class="mid">
        <button class="mv toR" type="button" aria-label="Move right">&rarr;</button>
        <button class="mv toL" type="button" aria-label="Move left">&larr;</button>
      </div>
      <div class="pane"><div class="hd">Selected</div><div class="list R"></div></div>
    </div>`;
  }

  setup() {
    this.elL = this.$('.L'); this.elR = this.$('.R');
    this.toR = this.$('.toR'); this.toL = this.$('.toL');
    this.sqR = squashy(this.toR, { low: 0.76, wide: 0.25 });
    this.sqL = squashy(this.toL, { low: 0.76, wide: 0.25 });
    this.draw();

    this.toR.addEventListener('click', () => this.move(this.left, this.right, this.selL, 1, this.toR));
    this.toL.addEventListener('click', () => this.move(this.right, this.left, this.selR, -1, this.toL));
  }

  move(src, dst, sel, dir, btn) {
    if (!sel.size) return;
    for (const item of [...sel]) {
      const idx = src.indexOf(item);
      if (idx >= 0) { src.splice(idx, 1); dst.push(item); }
    }
    sel.clear();
    this.draw();
    const c = at(btn);
    lines(c.x, c.y, { n: 5, dir: dir > 0 ? Math.PI : 0, len: 32, spread: 16, life: 0.25 });
    puff(c.x + dir * 24, c.y, { n: 3, size: 7, vx: dir * 20, vy: -8, life: 0.45 });
    sfx('shu', c.x, c.y - 28, { size: 78, rot: -0.06, life: 0.58 });
    this.emit('change', { left: [...this.left], right: [...this.right] });
  }

  draw() {
    const paint = (el, arr, sel) => {
      el.innerHTML = arr.map((x) => `<button class="it${sel.has(x) ? ' sel' : ''}" type="button">${esc(x)}</button>`).join('');
      el.querySelectorAll('.it').forEach((b) => b.addEventListener('click', () => {
        const v = b.textContent;
        if (sel.has(v)) sel.delete(v); else sel.add(v);
        b.classList.toggle('sel', sel.has(v));
      }));
    };
    paint(this.elL, this.left, this.selL);
    paint(this.elR, this.right, this.selR);
  }

  frame(dt) { this.sqR.step(dt); this.sqL.step(dt); }
}
fx.define('anime-transfer', SakugaTransfer);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
