// Sakuga Combobox: a searchable autocomplete input that kicks up dust while typing and fires  on selection.
(() => {
function component(fx) {
const { rnd, later, at, esc, Spring, puff, lines, ticks, sfx } = fx;

class SakugaCombobox extends fx.Base {
  static delegates = true;
  static formAssociated = true;
  static fromChildren = true;
  static css = `
    :host { width: var(--sk-combobox-width, 240px); }
    .wrap { position: relative; width: 100%; }
    input { width: 100%; padding: 10px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); color: var(--sk-ink); font-weight: 700; box-shadow: var(--sk-sh); caret-color: var(--sk-acc); }
    input::placeholder { color: var(--sk-dim); font-weight: 500; }
    .menu { position: absolute; left: 0; right: 0; top: calc(100% + 8px); z-index: 55; padding: 6px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); max-height: 180px; overflow-y: auto; display: none; transform-origin: top center; }
    .menu.vis { display: block; }
    .opt { width: 100%; padding: 8px 10px; border: 0; border-radius: 9px; background: transparent; color: var(--sk-ink); font-weight: 600; text-align: left; cursor: pointer; display: block; }
    .opt:hover { background: var(--sk-surf, #f4f6fa); }
    .none { padding: 8px 10px; font-size: 13px; color: var(--sk-dim); }`;

  get value() { return this.inp ? this.inp.value : ''; }
  set value(v) { if (this.inp) this.inp.value = v ?? ''; this.internals?.setFormValue(this.value); }

  render() {
    this.items = [...this.querySelectorAll('option')].map((o) => o.textContent.trim());
    if (!this.items.length) this.items = ['Impact Frame', 'Smear Frame', 'Sakuga Cut', 'In-Between', 'Key Animation', 'Cel Shading'];
    const ph = esc(this.getAttribute('placeholder') || 'Search animation...');
    return `<div class="wrap">
      <input type="text" placeholder="${ph}" aria-autocomplete="list" aria-expanded="false">
      <div class="menu" role="listbox"></div>
    </div>`;
  }

  setup() {
    this.inp = this.$('input'); this.menu = this.$('.menu');
    this.ms = new Spring(0, 460, 17); this.open = false;

    const filter = () => {
      const q = this.inp.value.trim().toLowerCase();
      const hits = this.items.filter((x) => x.toLowerCase().includes(q));
      this.menu.innerHTML = hits.length
        ? hits.map((h) => `<button class="opt" type="button" role="option">${esc(h)}</button>`).join('')
        : '<div class="none">No matches</div>';
      this.menu.querySelectorAll('.opt').forEach((b) => b.addEventListener('click', () => {
        this.inp.value = b.textContent;
        this.internals?.setFormValue(this.inp.value);
        this.setOpen(false);
        const c = at(this.inp);
        ticks(c.x + c.w / 2, c.y, { n: 3, r: 5, len: 12, dir: -0.3, fan: 0.45, life: 0.38 });
        lines(c.x - c.w / 2, c.y, { n: 4, dir: Math.PI, len: 24, spread: 12, life: 0.25 });
        sfx('shu', c.x, c.y - 28, { size: 86, rot: -0.08, life: 0.65 });
        this.emit('change', { value: this.inp.value });
      }));
    };

    this.inp.addEventListener('focus', () => { filter(); this.setOpen(true); });
    this.inp.addEventListener('input', () => {
      filter(); this.setOpen(true);
      const c = at(this.inp, rnd(0.2, 0.8), 0.85);
      puff(c.x, c.y, { n: 2, size: 5.5, vx: rnd(-12, 12), vy: -10, life: 0.35 });
    });
    this._outside = (e) => { if (this.open && !e.composedPath().includes(this)) this.setOpen(false); };
    document.addEventListener('pointerdown', this._outside);
  }
  disconnectedCallback() { super.disconnectedCallback(); document.removeEventListener('pointerdown', this._outside); }

  setOpen(v) {
    if (this.open === v) return;
    this.open = v; this.inp.setAttribute('aria-expanded', String(v));
    if (v) { this.menu.classList.add('vis'); this.ms.x = 0.72; this.ms.to = 1; }
    else { this.ms.to = 0; later(140, () => { if (!this.open) this.menu.classList.remove('vis'); }); }
  }

  frame(dt) {
    if (this.menu.classList.contains('vis')) this.menu.style.transform = `scaleY(${Math.max(0.05, this.ms.step(dt)).toFixed(3)})`;
  }
}
fx.define('anime-combobox', SakugaCombobox);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
