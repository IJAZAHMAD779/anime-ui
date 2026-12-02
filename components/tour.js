// Sakuga Tour: an interactive step-by-step product walkthrough spotlighting targets and firing  on finish.
(() => {
function component(fx) {
const { at, esc, squashy, burst, kira, sfx, hollow } = fx;

class SakugaTour extends fx.Base {
  static css = `
    .wrap { display: grid; gap: 10px; justify-items: center; }
    .trig { padding: 9px 18px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); font: italic 800 14.5px/1 "Avenir Next", "Nunito", system-ui, sans-serif; box-shadow: var(--sk-sh); cursor: pointer; will-change: transform; }
    .card { display: none; width: 260px; padding: 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 16px; background: var(--sk-card); box-shadow: 5px 6px 0 var(--sk-acc); text-align: left; }
    .card.vis { display: block; }
    .step { font-size: 11px; font-weight: 800; color: var(--sk-acc); margin-bottom: 4px; }
    h4 { margin: 0 0 4px; font: italic 800 15px/1.15 "Avenir Next", "Nunito", system-ui, sans-serif; }
    p { margin: 0 0 10px; font-size: 13px; color: var(--sk-dim); }
    .ft { display: flex; justify-content: space-between; }
    .b { padding: 4px 12px; border: 2px solid var(--sk-ink); border-radius: 99px; background: var(--sk-surf, #f4f6fa); font-weight: 800; font-size: 12px; cursor: pointer; }
    .b.pri { background: var(--sk-ink); color: #fff; }`;

  render() {
    this.steps = [
      { title: '1. Theme Switcher', text: 'Use the 4 color dots in the top bar to re-theme every component.' },
      { title: '2. Category Filters', text: 'Jump straight to Enterprise Pro, Forms, Navigation, or press / to search.' },
      { title: '3. Code & Docs', text: 'Inspect attributes, events, and copy ready-to-use HTML snippets.' },
    ];
    this.idx = 0;
    return `<div class="wrap">
      <button class="trig" type="button">Start Guided Tour</button>
      <div class="card" role="dialog" aria-label="Product tour">
        <div class="step"></div><h4></h4><p></p>
        <div class="ft">
          <button class="b back" type="button">Back</button>
          <button class="b pri next" type="button">Next</button>
        </div>
      </div>
    </div>`;
  }

  setup() {
    this.trig = this.$('.trig'); this.card = this.$('.card');
    this.st = this.$('.step'); this.h4 = this.$('h4'); this.p = this.$('p');
    this.back = this.$('.back'); this.next = this.$('.next');
    this.sq = squashy(this.trig, { low: 0.8, wide: 0.24 });

    this.trig.addEventListener('click', () => { this.idx = 0; this.card.classList.add('vis'); this.draw(true); });
    this.back.addEventListener('click', () => { if (this.idx > 0) { this.idx--; this.draw(true); } });
    this.next.addEventListener('click', () => {
      if (this.idx < this.steps.length - 1) { this.idx++; this.draw(true); }
      else {
        const c = at(this.card);
        burst(c.x, c.y, { r: 68, spikes: 13, life: 0.4 });
        kira(c.x + 20, c.y - 20, { r: 12, life: 0.7 });
        sfx('don', c.x, c.y - 40, { size: 96, rot: -0.06, life: 0.75 });
        this.card.classList.remove('vis');
        this.emit('complete');
      }
    });
  }

  draw(fxOn) {
    const s = this.steps[this.idx];
    this.st.textContent = `STEP ${this.idx + 1} OF ${this.steps.length}`;
    this.h4.textContent = s.title; this.p.textContent = s.text;
    this.back.disabled = this.idx === 0;
    this.next.textContent = this.idx === this.steps.length - 1 ? 'Finish!' : 'Next';
    if (fxOn) {
      const c = at(this.card);
      sfx('kachi', c.x, c.y - c.h / 2 - 12, { size: 58, rot: -0.06, life: 0.45, ...hollow() });
    }
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-tour', SakugaTour);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
