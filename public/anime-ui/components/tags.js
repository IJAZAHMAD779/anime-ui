// Sakuga Tags: a tag/chip input where pressing Enter launches a new pill with a spring, puff & , and removing pops shards.
(() => {
function component(fx) {
const { at, esc, puff, shards, ticks, sfx, hollow } = fx;

class SakugaTags extends fx.Base {
  static delegates = true;
  static formAssociated = true;
  static observedAttributes = ['placeholder'];
  static css = `
    :host { width: var(--sk-tags-width, 100%); max-width: 340px; }
    .box { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding: 8px 10px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); cursor: text; }
    .tag { display: inline-flex; align-items: center; gap: 5px; padding: 4px 10px; border: 2px solid var(--sk-ink); border-radius: 999px; background: var(--sk-surf, #f4f6fa); font-size: 13px; font-weight: 700; animation: pop .24s cubic-bezier(.34,1.56,.64,1); }
    @keyframes pop { from { transform: scale(.65); } to { transform: scale(1); } }
    .rm { width: 16px; height: 16px; border: 0; border-radius: 99px; background: var(--sk-ink); color: #fff; font-size: 11px; line-height: 1; cursor: pointer; display: grid; place-items: center; padding: 0; }
    .rm:hover { background: var(--sk-acc); }
    input { flex: 1; min-width: 90px; border: 0; outline: 0; background: transparent; color: var(--sk-ink); font: 500 14px/1.4 inherit; padding: 4px 2px; }
    input::placeholder { color: var(--sk-dim); }`;

  get value() { return [...this._tags]; }
  set value(arr) { this._tags = Array.isArray(arr) ? arr.map(String) : []; this.renderTags(); }

  render() {
    const init = (this.getAttribute('value') || '').split(',').map((s) => s.trim()).filter(Boolean);
    this._tags = init;
    const ph = esc(this.getAttribute('placeholder') || 'Add tag & press Enter');
    return `<div class="box"><div class="list" style="display:contents"></div><input type="text" placeholder="${ph}" aria-label="Add tag"></div>`;
  }

  setup() {
    this.box = this.$('.box'); this.list = this.$('.list'); this.inp = this.$('input');
    this.renderTags();
    this.box.addEventListener('click', (e) => { if (e.target === this.box) this.inp.focus(); });
    this.inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ',') {
        e.preventDefault();
        const t = this.inp.value.trim().replace(/,$/, '');
        if (t && !this._tags.includes(t)) {
          this._tags.push(t);
          this.inp.value = '';
          this.renderTags();
          const last = this.list.lastElementChild;
          if (last) {
            const c = at(last);
            puff(c.x, c.y + 12, { n: 3, size: 7, vx: 0, vy: 12, life: 0.45 });
            ticks(c.x, c.y - 16, { n: 2, r: 4, len: 10, dir: -Math.PI / 2, fan: 0.5, life: 0.35 });
            sfx('pon', c.x, c.y - 26, { size: 68, rot: -0.08, life: 0.55, ...hollow() });
          }
          this.emit('change', { value: this.value });
        }
      } else if (e.key === 'Backspace' && !this.inp.value && this._tags.length) {
        this.removeAt(this._tags.length - 1);
      }
    });
  }

  removeAt(idx) {
    const el = this.list.children[idx];
    if (el) {
      const c = at(el);
      shards(c.x, c.y, { n: 5, speed: 130, size: 4.5, life: 0.55, arc: 4 });
    }
    this._tags.splice(idx, 1);
    this.renderTags();
    this.emit('change', { value: this.value });
  }

  renderTags() {
    if (!this.list) return;
    this.list.innerHTML = this._tags.map((t, i) => `<span class="tag">${esc(t)}<button class="rm" type="button" data-i="${i}" aria-label="Remove ${esc(t)}">&times;</button></span>`).join('');
    this.list.querySelectorAll('.rm').forEach((b) => b.addEventListener('click', () => this.removeAt(Number(b.dataset.i))));
    this.internals?.setFormValue(this._tags.join(','));
  }
}
fx.define('anime-tags', SakugaTags);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
