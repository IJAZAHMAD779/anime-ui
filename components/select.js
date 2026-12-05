// Sakuga Select: a dropdown whose trigger squashes, menu springs open with puffs and , and picking an option lands with wedges and .
(() => {
function component(fx) {
const { later, at, esc, squashy, Spring, puff, ticks, lines, sfx, hollow } = fx;

class SakugaSelect extends fx.Base {
  static delegates = true;
  static formAssociated = true;
  static fromChildren = true;
  static observedAttributes = ['disabled', 'placeholder', 'value'];
  static css = `
    :host { width: var(--sk-select-width, 230px); }
    .wrap { position: relative; width: 100%; }
    .trig { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 11px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); color: var(--sk-ink); font-weight: 700; box-shadow: var(--sk-sh); cursor: pointer; text-align: left; will-change: transform; }
    .trig:disabled { opacity: .45; cursor: not-allowed; }
    .val.empty { color: var(--sk-dim); font-weight: 500; }
    .chev { width: 14px; height: 14px; flex: none; fill: none; stroke: var(--sk-ink); stroke-width: 3; stroke-linecap: round; stroke-linejoin: round; transition: transform .18s cubic-bezier(.34,1.56,.64,1); }
    .wrap.open .chev { transform: rotate(180deg); }
    .menu { position: fixed; left: 0; top: 0; z-index: 1000; padding: 6px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); transform-origin: top center; display: none; max-height: min(280px, 46vh); overflow-y: auto; overscroll-behavior: contain; }
    .menu.vis { display: block; }
    .opt { width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 8px 10px; border: 0; border-radius: 10px; background: transparent; color: var(--sk-ink); font-weight: 600; cursor: pointer; text-align: left; }
    .opt:hover, .opt.hi { background: var(--sk-surf, #f4f6fa); }
    .opt[aria-selected="true"] { background: var(--sk-soft); font-weight: 800; }
    .dot { width: 8px; height: 8px; border-radius: 99px; background: var(--sk-acc); opacity: 0; }
    .opt[aria-selected="true"] .dot { opacity: 1; }`;

  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(v) { this.toggleAttribute('disabled', !!v); }
  get value() { return this._val ?? ''; }
  set value(v) { this._val = String(v ?? ''); this.sync(); }

  render() {
    this.items = [...this.querySelectorAll('option')].map((o) => ({
      value: o.hasAttribute('value') ? o.getAttribute('value') : o.textContent.trim(),
      label: o.textContent.trim(),
      selected: o.hasAttribute('selected'),
    }));
    const init = this.getAttribute('value') ?? this.items.find((i) => i.selected)?.value ?? '';
    this._val = init;
    const label = esc(this.getAttribute('label') || 'Select');
    const ph = esc(this.getAttribute('placeholder') || 'Choose an option');
    return `<div class="wrap">
      <button class="trig" type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="${label}"${this.disabled ? ' disabled' : ''}>
        <span class="val empty">${ph}</span>
        <svg class="chev" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6"/></svg>
      </button>
      <div class="menu" role="listbox" aria-label="${label}">
        ${this.items.map((it, i) => `<button class="opt" type="button" role="option" data-i="${i}" data-v="${esc(it.value)}" aria-selected="false"><span>${esc(it.label)}</span><span class="dot"></span></button>`).join('')}
      </div>
    </div>`;
  }

  setup() {
    this.w = this.$('.wrap'); this.trig = this.$('.trig'); this.valEl = this.$('.val'); this.menu = this.$('.menu');
    this.opts = this.$$('.opt');
    this.sq = squashy(this.trig, { low: 0.84, wide: 0.25 });
    this.ms = new Spring(0, 440, 18);
    this.open = false; this.hi = 0;
    this.sync();

    this.trig.addEventListener('click', () => this.toggle());
    this.opts.forEach((btn, i) => btn.addEventListener('click', () => this.pick(i, true)));
    this.trig.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); if (!this.open) this.setOpen(true); else this.move(e.key === 'ArrowDown' ? 1 : -1); }
      else if (e.key === 'Escape' && this.open) { e.preventDefault(); this.setOpen(false); }
      else if (e.key === 'Enter' && this.open) { e.preventDefault(); this.pick(this.hi, true); }
    });
    this._outside = (e) => { if (this.open && !e.composedPath().includes(this)) this.setOpen(false); };
    this._place = () => { if (this.open) this.place(); };
    document.addEventListener('pointerdown', this._outside);
    addEventListener('resize', this._place);
    addEventListener('scroll', this._place, true);
  }
  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('pointerdown', this._outside);
    removeEventListener('resize', this._place);
    removeEventListener('scroll', this._place, true);
  }

  attributeChangedCallback(name) {
    if (name === 'disabled' && this.trig) this.trig.disabled = this.disabled;
    if (name === 'value' && this.ready) { this._val = this.getAttribute('value') ?? ''; this.sync(); }
  }

  sync() {
    const ph = this.getAttribute('placeholder') || 'Choose an option';
    const match = this.items?.find((i) => i.value === this._val);
    if (this.valEl) {
      this.valEl.textContent = match ? match.label : ph;
      this.valEl.classList.toggle('empty', !match);
    }
    this.opts?.forEach((o, i) => o.setAttribute('aria-selected', String(this.items[i].value === this._val)));
    this.internals?.setFormValue(this._val);
  }

  move(d) {
    if (!this.opts.length) return;
    this.hi = (this.hi + d + this.opts.length) % this.opts.length;
    this.opts.forEach((o, i) => o.classList.toggle('hi', i === this.hi));
  }

  toggle() { this.setOpen(!this.open); }
  place() {
    if (!this.trig || !this.menu) return;
    const r = this.trig.getBoundingClientRect();
    this.menu.style.left = '0px'; this.menu.style.top = '0px';
    this.menu.style.width = `${Math.max(120, r.width)}px`;
    const h = Math.min(this.menu.scrollHeight, innerHeight * .46);
    const up = innerHeight - r.bottom < h + 14 && r.top > innerHeight - r.bottom;
    this.menu.classList.toggle('up', up);
    this.menu.style.top = `${up ? Math.max(8, r.top - h - 8) : Math.min(innerHeight - h - 8, r.bottom + 8)}px`;
    this.menu.style.left = `${Math.max(8, Math.min(innerWidth - r.width - 8, r.left))}px`;
    this.menu.style.transformOrigin = up ? 'bottom center' : 'top center';
  }
  setOpen(v) {
    if (this.disabled || this.open === v) return;
    this.open = v;
    this.w.classList.toggle('open', v);
    this.trig.setAttribute('aria-expanded', String(v));
    if (v) {
      this.menu.classList.add('vis');
      this.place();
      this.ms.x = 0.72; this.ms.to = 1;
      const c = at(this.trig);
      puff(c.x - c.w / 2 + 10, c.y + c.h / 2 + 6, { n: 3, size: 8, vx: -18, vy: 8, life: 0.55 });
      puff(c.x + c.w / 2 - 10, c.y + c.h / 2 + 6, { n: 3, size: 8, vx: 18, vy: 8, life: 0.55 });
      sfx('kachi', c.x + c.w / 2 - 12, c.y - c.h / 2 - 18, { size: 78, rot: 0.1, life: 0.65, ...hollow() });
    } else {
      this.ms.to = 0;
      later(160, () => { if (!this.open) this.menu.classList.remove('vis'); });
    }
  }

  pick(i, fxOn) {
    const it = this.items[i]; if (!it) return;
    this._val = it.value; this.hi = i;
    this.sync(); this.setOpen(false);
    this.emit('change', { value: it.value, label: it.label, index: i });
    if (fxOn) {
      this.sq.s.x = 0.82; this.sq.pop.x = 1.08;
      const c = at(this.trig);
      ticks(c.x + c.w / 2 - 8, c.y, { n: 3, r: 8, len: 14, dir: -0.35, fan: 0.45, life: 0.42 });
      lines(c.x - c.w / 2, c.y, { n: 4, dir: Math.PI, len: 28, spread: 14, life: 0.28 });
      sfx('shu', c.x, c.y - c.h / 2 - 26, { size: 94, rot: -0.08, life: 0.7 });
    }
  }

  frame(dt) {
    this.sq.step(dt);
    const m = this.ms.step(dt);
    if (this.menu.classList.contains('vis')) {
      const sc = Math.max(0.05, m);
      this.menu.style.transform = `scaleY(${sc}) scaleX(${1 + (1 - sc) * 0.08})`;
    }
  }
}
fx.define('anime-select', SakugaSelect);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
