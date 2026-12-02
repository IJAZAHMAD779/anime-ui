// Sakuga File: a dropzone that lifts with speed lines on dragover, and lands a burst, puffs &  when a file is chosen.
(() => {
function component(fx) {
const { at, esc, squashy, burst, puff, lines, kira, sfx, dotted } = fx;

class SakugaFile extends fx.Base {
  static delegates = true;
  static formAssociated = true;
  static css = `
    :host { width: var(--sk-file-width, 100%); max-width: 340px; }
    .drop { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; padding: 20px 16px; border: var(--sk-bw) dashed var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); color: var(--sk-ink); box-shadow: var(--sk-sh); cursor: pointer; text-align: center; will-change: transform; }
    .drop.over { border-style: solid; border-color: var(--sk-acc); background: var(--sk-acc-soft, rgba(255, 85, 18, 0.1)); }
    .title { font: italic 800 15px/1.2 "Avenir Next", "Nunito", system-ui, sans-serif; }
    .sub { font-size: 12.5px; color: var(--sk-dim); }
    .chip { display: inline-flex; align-items: center; gap: 6px; padding: 4px 10px; border: 2px solid var(--sk-ink); border-radius: 999px; background: var(--sk-surf, #f4f6fa); font-size: 12.5px; font-weight: 700; margin-top: 4px; }
    input { display: none; }`;

  get files() { return this.inp ? this.inp.files : null; }

  render() {
    const accept = this.getAttribute('accept') || '';
    const label = esc(this.getAttribute('label') || 'Drop a file or click to browse');
    return `<div class="drop" tabindex="0" role="button" aria-label="${label}">
      <div class="title">${label}</div>
      <div class="sub">${accept ? `Accepts ${esc(accept)}` : 'Any file type'}</div>
      <div class="out"></div>
      <input type="file"${accept ? ` accept="${esc(accept)}"` : ''}>
    </div>`;
  }

  setup() {
    this.drop = this.$('.drop'); this.inp = this.$('input'); this.out = this.$('.out');
    this.sq = squashy(this.drop, { low: 0.88, wide: 0.2 });
    this.back = this.backLayer();

    this.drop.addEventListener('click', () => this.inp.click());
    this.drop.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.inp.click(); } });
    this.drop.addEventListener('dragover', (e) => {
      e.preventDefault();
      if (!this.drop.classList.contains('over')) {
        this.drop.classList.add('over');
        const c = at(this.drop);
        lines(c.x, c.y - c.h / 2 - 6, { n: 5, dir: -Math.PI / 2, len: 24, spread: 40, life: 0.25 });
      }
    });
    this.drop.addEventListener('dragleave', () => this.drop.classList.remove('over'));
    this.drop.addEventListener('drop', (e) => {
      e.preventDefault(); this.drop.classList.remove('over');
      if (e.dataTransfer?.files?.length) this.handleFiles(e.dataTransfer.files);
    });
    this.inp.addEventListener('change', () => { if (this.inp.files?.length) this.handleFiles(this.inp.files); });
  }

  handleFiles(files) {
    const f = files[0]; if (!f) return;
    const kb = Math.max(1, Math.round(f.size / 1024));
    this.out.innerHTML = `<span class="chip">${esc(f.name)} (${kb} KB)</span>`;
    this.sq.pop.x = 1.14;
    const c = at(this.drop);
    burst(c.x, c.y, { r: 74, spikes: 13, life: 0.42, layer: this.back });
    puff(c.x - c.w / 2 + 12, c.y + c.h / 2, { n: 4, size: 10, vx: -26, vy: 6, life: 0.65 });
    puff(c.x + c.w / 2 - 12, c.y + c.h / 2, { n: 4, size: 10, vx: 26, vy: 6, life: 0.65 });
    kira(c.x + c.w / 2 - 16, c.y - c.h / 2 + 12, { r: 12, life: 0.8 });
    sfx('zuza', c.x, c.y - c.h / 2 - 28, { size: 118, rot: -0.06, life: 0.8, ...dotted() });
    this.emit('change', { file: f, name: f.name, size: f.size });
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-file', SakugaFile);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
