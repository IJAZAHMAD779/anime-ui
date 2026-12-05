// Sakuga Date: a date picker with a real calendar icon, a manga-ink popup that springs open with puffs, and a wedge/pon on pick.
(() => {
function component(fx) {
const { later, at, esc, icon, squashy, Spring, puff, ticks, sfx, hollow } = fx;

class SakugaDate extends fx.Base {
  static delegates = true;
  static formAssociated = true;
  static observedAttributes = ['value', 'disabled'];
  static css = `
    :host { width: var(--sk-date-width, 230px); }
    .wrap { position: relative; width: 100%; }
    .trig { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); color: var(--sk-ink); font-weight: 700; box-shadow: var(--sk-sh); cursor: pointer; will-change: transform; }
    .trig:disabled { opacity: .45; cursor: not-allowed; }
    .trig .sk-ico { flex: none; opacity: .72; }
    .trig:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 3px; }
    .pop { position: absolute; left: 0; top: calc(100% + 8px); width: min(264px, calc(100vw - 32px)); padding: 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 16px; background: var(--sk-card); box-shadow: var(--sk-sh); z-index: 60; display: none; transform-origin: top left; }
    .pop.vis { display: block; }
    .hd { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; font: italic 800 14.5px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .nav { width: 28px; height: 28px; border: 2px solid var(--sk-ink); border-radius: 8px; background: transparent; cursor: pointer; display: grid; place-items: center; padding: 0; }
    .nav .sk-ico { width: 15px; height: 15px; }
    .nav:hover { background: var(--sk-surf, #f4f6fa); }
    .dow, .days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 3px; text-align: center; }
    .dow span { font-size: 11px; font-weight: 800; color: var(--sk-dim); padding: 2px 0; }
    .d { height: 30px; border: 0; border-radius: 8px; background: transparent; font-weight: 700; font-size: 12.5px; cursor: pointer; color: var(--sk-ink); }
    .d:hover { background: var(--sk-surf, #f4f6fa); }
    .d.sel { background: var(--sk-acc); color: #fff; }
    .d.empty { visibility: hidden; pointer-events: none; }`;

  get value() { return this._val || ''; }
  set value(v) { this._val = String(v || ''); this.sync(); }

  render() {
    const now = new Date();
    this._val = this.getAttribute('value') || now.toISOString().slice(0, 10);
    const [y, m] = this._val.split('-').map(Number);
    this.viewY = y || now.getFullYear();
    this.viewM = (m || now.getMonth() + 1) - 1;
    const label = esc(this.getAttribute('label') || 'Date');
    return `<div class="wrap">
      <button class="trig" type="button" aria-label="${label}" aria-expanded="false">
        <span class="txt">${esc(this._val)}</span>
        ${icon('calendar', 18)}
      </button>
      <div class="pop" role="dialog" aria-label="Calendar">
        <div class="hd">
          <button class="nav prev" type="button" aria-label="Previous month">${icon('chevronLeft', 15)}</button>
          <span class="mtitle"></span>
          <button class="nav next" type="button" aria-label="Next month">${icon('chevronRight', 15)}</button>
        </div>
        <div class="dow"><span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span></div>
        <div class="days"></div>
      </div>
    </div>`;
  }

  setup() {
    this.trig = this.$('.trig'); this.txt = this.$('.txt'); this.pop = this.$('.pop');
    this.mtitle = this.$('.mtitle'); this.daysEl = this.$('.days');
    this.sq = squashy(this.trig, { low: 0.84, wide: 0.22 });
    this.sc = new Spring(0, 480, 17); this.open = false;
    this.drawCal(); this.sync();

    this.trig.addEventListener('click', () => this.setOpen(!this.open));
    this.$('.prev').addEventListener('click', () => { this.viewM--; if (this.viewM < 0) { this.viewM = 11; this.viewY--; } this.drawCal(); });
    this.$('.next').addEventListener('click', () => { this.viewM++; if (this.viewM > 11) { this.viewM = 0; this.viewY++; } this.drawCal(); });
    this._outside = (e) => { if (this.open && !e.composedPath().includes(this)) this.setOpen(false); };
    document.addEventListener('pointerdown', this._outside);
  }
  disconnectedCallback() { super.disconnectedCallback(); document.removeEventListener('pointerdown', this._outside); }

  drawCal() {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    this.mtitle.textContent = `${months[this.viewM]} ${this.viewY}`;
    const first = new Date(this.viewY, this.viewM, 1).getDay();
    const total = new Date(this.viewY, this.viewM + 1, 0).getDate();
    let html = '';
    for (let i = 0; i < first; i++) html += '<span class="d empty"></span>';
    for (let d = 1; d <= total; d++) {
      const iso = `${this.viewY}-${String(this.viewM + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      html += `<button class="d${iso === this._val ? ' sel' : ''}" type="button" data-iso="${iso}">${d}</button>`;
    }
    this.daysEl.innerHTML = html;
    this.daysEl.querySelectorAll('.d[data-iso]').forEach((b) => b.addEventListener('click', () => {
      this._val = b.dataset.iso;
      this.sync(); this.drawCal(); this.setOpen(false);
      this.sq.pop.x = 1.12;
      const c = at(this.trig);
      ticks(c.x + c.w / 2, c.y - 10, { n: 3, r: 4, len: 12, dir: -0.6, fan: 0.45, life: 0.35 });
      sfx('pon', c.x, c.y - 28, { size: 70, rot: -0.08, life: 0.55, ...hollow() });
      this.emit('change', { value: this._val });
    }));
  }

  setOpen(v) {
    if (this.open === v) return;
    this.open = v; this.trig.setAttribute('aria-expanded', String(v));
    if (v) {
      this.pop.classList.add('vis'); this.sc.x = 0.7; this.sc.to = 1;
      const c = at(this.trig);
      puff(c.x - 20, c.y + 18, { n: 3, size: 7, vx: -16, vy: 8, life: 0.45 });
      sfx('kachi', c.x + 20, c.y - 20, { size: 68, rot: 0.08, life: 0.5, ...hollow() });
    } else {
      this.sc.to = 0;
      later(140, () => { if (!this.open) this.pop.classList.remove('vis'); });
    }
  }

  sync() {
    if (this.txt) this.txt.textContent = this._val;
    this.internals?.setFormValue(this._val);
  }

  frame(dt) {
    this.sq.step(dt);
    if (this.pop.classList.contains('vis')) this.pop.style.transform = `scale(${Math.max(0.05, this.sc.step(dt)).toFixed(3)})`;
  }
}
fx.define('anime-date', SakugaDate);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
