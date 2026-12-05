// Sakuga DateRange: a start-to-end date range picker with a real calendar icon, span highlight, puffs on open and a pon on lock.
(() => {
function component(fx) {
const { later, at, esc, icon, squashy, Spring, puff, ticks, sfx, hollow } = fx;

class SakugaDateRange extends fx.Base {
  static formAssociated = true;
  static css = `
    :host { width: var(--sk-daterange-width, 270px); }
    .wrap { position: relative; width: 100%; }
    .trig .sk-ico { flex: none; opacity: .72; }
    .trig:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 3px; }
    .trig { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); color: var(--sk-ink); font-weight: 700; font-size: 13px; box-shadow: var(--sk-sh); cursor: pointer; will-change: transform; }
    .pop { position: absolute; left: 0; top: calc(100% + 8px); width: min(268px, calc(100vw - 32px)); padding: 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 16px; background: var(--sk-card); box-shadow: var(--sk-sh); z-index: 65; display: none; transform-origin: top left; }
    .pop.vis { display: block; }
    .hd { font: italic 800 13.5px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; margin-bottom: 8px; display: flex; justify-content: space-between; }
    .days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 3px; }
    .d { height: 28px; border: 0; border-radius: 7px; background: transparent; font-weight: 700; font-size: 12px; cursor: pointer; color: var(--sk-ink); }
    .d:hover { background: var(--sk-surf, #f4f6fa); }
    .d.in { background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); }
    .d.edge { background: var(--sk-acc); color: #fff; }`;

  get value() { return [this.start, this.end]; }

  render() {
    this.start = 8; this.end = 15; this.pickPhase = 0;
    return `<div class="wrap">
      <button class="trig" type="button" aria-expanded="false">
        <span class="txt">Dec 08 &rarr; Dec 15</span>
        ${icon('calendar', 18)}
      </button>
      <div class="pop" role="dialog" aria-label="Date range">
        <div class="hd"><span>December 2026</span><span class="hint" style="color:var(--sk-dim);font-weight:600">Pick start</span></div>
        <div class="days"></div>
      </div>
    </div>`;
  }

  setup() {
    this.trig = this.$('.trig'); this.txt = this.$('.txt'); this.pop = this.$('.pop');
    this.daysEl = this.$('.days'); this.hint = this.$('.hint');
    this.sq = squashy(this.trig, { low: 0.84, wide: 0.22 });
    this.sc = new Spring(0, 480, 17); this.open = false;
    this.drawDays(); this.sync();

    this.trig.addEventListener('click', () => this.setOpen(!this.open));
    this._outside = (e) => { if (this.open && !e.composedPath().includes(this)) this.setOpen(false); };
    document.addEventListener('pointerdown', this._outside);
  }
  disconnectedCallback() { super.disconnectedCallback(); document.removeEventListener('pointerdown', this._outside); }

  drawDays() {
    this.daysEl.innerHTML = Array.from({ length: 28 }, (_, i) => {
      const d = i + 1;
      const edge = d === this.start || d === this.end;
      const inn = this.end && d > this.start && d < this.end;
      return `<button class="d${edge ? ' edge' : inn ? ' in' : ''}" type="button" data-d="${d}">${d}</button>`;
    }).join('');

    this.daysEl.querySelectorAll('.d').forEach((b) => b.addEventListener('click', () => {
      const d = Number(b.dataset.d);
      if (this.pickPhase === 0) {
        this.start = d; this.end = null; this.pickPhase = 1;
        this.hint.textContent = 'Pick end';
      } else {
        if (d < this.start) { this.end = this.start; this.start = d; }
        else this.end = d;
        this.pickPhase = 0; this.hint.textContent = 'Locked!';
        this.sync(); this.setOpen(false);
        const c = at(this.trig);
        ticks(c.x + c.w / 2, c.y, { n: 3, r: 4, len: 12, dir: -0.5, fan: 0.45, life: 0.35 });
        sfx('pon', c.x, c.y - 28, { size: 70, rot: -0.06, life: 0.55, ...hollow() });
        this.emit('change', { start: `2026-12-${String(this.start).padStart(2, '0')}`, end: `2026-12-${String(this.end).padStart(2, '0')}` });
      }
      this.drawDays();
    }));
  }

  setOpen(v) {
    if (this.open === v) return;
    this.open = v; this.trig.setAttribute('aria-expanded', String(v));
    if (v) {
      this.pop.classList.add('vis'); this.sc.x = 0.7; this.sc.to = 1;
      const c = at(this.trig);
      puff(c.x - 20, c.y + 16, { n: 3, size: 7, vx: -16, vy: 8, life: 0.45 });
    } else {
      this.sc.to = 0;
      later(140, () => { if (!this.open) this.pop.classList.remove('vis'); });
    }
  }

  sync() {
    if (this.end) {
      const s = String(this.start).padStart(2, '0'), e = String(this.end).padStart(2, '0');
      this.txt.textContent = `Dec ${s} → Dec ${e}`;
      this.internals?.setFormValue(`2026-12-${s}..2026-12-${e}`);
    }
  }

  frame(dt) {
    this.sq.step(dt);
    if (this.pop.classList.contains('vis')) this.pop.style.transform = `scale(${Math.max(0.05, this.sc.step(dt)).toFixed(3)})`;
  }
}
fx.define('anime-daterange', SakugaDateRange);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
