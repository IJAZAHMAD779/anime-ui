// Sakuga Hotkey: a keyboard shortcut recorder; click to arm, press any key combo, and fire  when captured.
(() => {
function component(fx) {
const { at, squashy, burst, kira, sfx } = fx;

class SakugaHotkey extends fx.Base {
  static css = `
    .btn { display: inline-flex; align-items: center; gap: 10px; padding: 10px 16px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); color: var(--sk-ink); font-weight: 700; font-size: 13.5px; box-shadow: var(--sk-sh); cursor: pointer; will-change: transform; }
    .btn.rec { border-color: var(--sk-acc); background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); }
    .combo { padding: 3px 9px; border: 2px solid var(--sk-ink); border-radius: 8px; background: var(--sk-surf, #f4f6fa); font: italic 800 12.5px/1 "Avenir Next", "Nunito", system-ui, sans-serif; }`;

  render() {
    this.combo = 'Ctrl + Shift + S'; this.rec = false;
    return `<button class="btn" type="button"><span class="lbl">Shortcut</span><span class="combo">${this.combo}</span></button>`;
  }

  setup() {
    this.btn = this.$('.btn'); this.lbl = this.$('.lbl'); this.cm = this.$('.combo');
    this.sq = squashy(this.btn, { low: 0.8, wide: 0.24 });

    this.btn.addEventListener('click', () => {
      this.rec = !this.rec;
      this.btn.classList.toggle('rec', this.rec);
      this.lbl.textContent = this.rec ? 'Press keys...' : 'Shortcut';
    });

    this._kd = (e) => {
      if (!this.rec) return;
      e.preventDefault();
      if (['Control', 'Shift', 'Alt', 'Meta'].includes(e.key)) return;
      const parts = [];
      if (e.ctrlKey) parts.push('Ctrl');
      if (e.altKey) parts.push('Alt');
      if (e.shiftKey) parts.push('Shift');
      parts.push(e.key.length === 1 ? e.key.toUpperCase() : e.key);
      this.combo = parts.join(' + ');
      this.cm.textContent = this.combo;
      this.rec = false; this.btn.classList.remove('rec'); this.lbl.textContent = 'Shortcut';
      const c = at(this.btn);
      burst(c.x, c.y, { r: 62, spikes: 11, life: 0.36 });
      kira(c.x + 14, c.y - 12, { r: 10, life: 0.65 });
      sfx('don', c.x, c.y - 34, { size: 90, rot: -0.06, life: 0.7 });
      this.emit('change', { shortcut: this.combo });
    };
    document.addEventListener('keydown', this._kd);
  }
  disconnectedCallback() { super.disconnectedCallback(); document.removeEventListener('keydown', this._kd); }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-hotkey', SakugaHotkey);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
