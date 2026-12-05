// Sakuga Textarea: a multi-line field that kicks up dust on every key, with a character counter that shakes with  near the limit.
(() => {
function component(fx) {
const { rnd, at, esc, Spring, puff, wob, sfx } = fx;

class SakugaTextarea extends fx.Base {
  static delegates = true;
  static formAssociated = true;
  static observedAttributes = ['disabled', 'placeholder', 'value', 'maxlength', 'rows'];
  static css = `
    :host { width: var(--sk-textarea-width, 340px); max-width: 100%; }
    .box { position: relative; }
    textarea { width: 100%; min-height: 92px; padding: 12px 14px 26px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); color: var(--sk-ink); font: 500 14.5px/1.45 inherit; box-shadow: var(--sk-sh); resize: vertical; will-change: transform; }
    textarea::placeholder { color: var(--sk-dim); }
    textarea:disabled { opacity: .45; cursor: not-allowed; }
    .meta { position: absolute; right: 12px; bottom: 9px; font-size: 11.5px; font-weight: 700; color: var(--sk-dim); pointer-events: none; }
    .meta.hot { color: var(--sk-acc); }`;

  get value() { return this.ta ? this.ta.value : (this.getAttribute('value') || ''); }
  set value(v) { if (this.ta) this.ta.value = v ?? ''; this.sync(); }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(v) { this.toggleAttribute('disabled', !!v); }

  render() {
    const label = esc(this.getAttribute('label') || 'Notes');
    const ph = esc(this.getAttribute('placeholder') || 'Write something...');
    const val = esc(this.getAttribute('value') || '');
    const max = this.getAttribute('maxlength');
    const rows = Number(this.getAttribute('rows')) || 3;
    return `<div class="box">
      <textarea rows="${rows}" aria-label="${label}" placeholder="${ph}"${max ? ` maxlength="${esc(max)}"` : ''}${this.disabled ? ' disabled' : ''}>${val}</textarea>
      <span class="meta" aria-hidden="true"></span>
    </div>`;
  }

  setup() {
    this.ta = this.$('textarea'); this.meta = this.$('.meta');
    this.sq = new Spring(1, 520, 16); this.shake = new Spring(0, 620, 14);
    this.warned = false;
    this.sync();

    this.ta.addEventListener('input', () => {
      this.sync();
      this.sq.x = 0.96;
      const c = at(this.ta, rnd(0.15, 0.85), 0.88);
      puff(c.x, c.y, { n: 3, size: rnd(5, 8), vx: rnd(-18, 18), vy: -14, life: 0.45, spread: 0.8 });
      const max = Number(this.getAttribute('maxlength')) || 0;
      if (max && this.ta.value.length >= max) {
        this.shake.v += 180;
        if (!this.warned) {
          this.warned = true;
          const top = at(this.ta, 0.5, 0);
          wob(top.x - 40, top.y + 12, { dir: -1, r: 8, life: 0.4 });
          sfx('gogo', top.x, top.y - 24, { size: 96, rot: -0.05, life: 0.8 });
        }
      } else { this.warned = false; }
      this.emit('input', { value: this.ta.value });
    });
    this.ta.addEventListener('change', () => this.emit('change', { value: this.ta.value }));
  }

  attributeChangedCallback(name) {
    if (!this.ta) return;
    if (name === 'disabled') this.ta.disabled = this.disabled;
    if (name === 'value') { this.ta.value = this.getAttribute('value') || ''; this.sync(); }
  }

  sync() {
    if (!this.ta) return;
    const max = Number(this.getAttribute('maxlength')) || 0;
    const len = this.ta.value.length;
    this.meta.textContent = max ? `${len}/${max}` : `${len} chars`;
    this.meta.classList.toggle('hot', max > 0 && len >= max * 0.9);
    this.internals?.setFormValue(this.ta.value);
  }

  frame(dt) {
    const y = this.sq.step(dt), x = this.shake.step(dt);
    const still = Math.abs(y - 1) < 0.001 && Math.abs(x) < 0.2;
    this.ta.style.transform = still ? '' : `translateX(${x.toFixed(1)}px) scale(${(1 + (1 - y) * 0.2).toFixed(4)}, ${y.toFixed(4)})`;
  }
}
fx.define('anime-textarea', SakugaTextarea);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
