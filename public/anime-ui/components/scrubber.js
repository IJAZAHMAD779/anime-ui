// Sakuga Scrubber: a 24fps animation frame scrubber timeline with keyframe diamonds &  on scrub.
(() => {
function component(fx) {
const { clamp, at, lines, sfx } = fx;

class SakugaScrubber extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { padding: 10px 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .hd { display: flex; justify-content: space-between; font-size: 12px; font-weight: 800; margin-bottom: 8px; }
    .fnum { color: var(--sk-acc); font-family: ui-monospace, monospace; }
    .track { position: relative; height: 32px; border: 2px solid var(--sk-ink); border-radius: 10px; background: repeating-linear-gradient(90deg, var(--sk-surf, #f4f6fa) 0 12px, var(--sk-surf-2, #eaeef5) 12px 13px); cursor: ew-resize; touch-action: none; }
    .kf { position: absolute; top: 50%; width: 10px; height: 10px; background: var(--sk-pri); border: 1.5px solid var(--sk-ink); transform: translate(-50%, -50%) rotate(45deg); pointer-events: none; }
    .head { position: absolute; top: -4px; bottom: -4px; width: 4px; background: var(--sk-acc); border-radius: 9px; transform: translateX(-50%); pointer-events: none; }`;

  render() {
    this.frameIdx = 12; this.total = 48;
    return `<div class="box">
      <div class="hd"><span>24fps Timeline</span><span class="fnum">Frame 12 / 48</span></div>
      <div class="track" role="slider" aria-label="Frame scrubber" aria-valuemin="1" aria-valuemax="48" aria-valuenow="12" tabindex="0">
        <span class="kf" style="left:15%"></span><span class="kf" style="left:50%"></span><span class="kf" style="left:82%"></span>
        <span class="head" style="left:25%"></span>
      </div>
    </div>`;
  }

  setup() {
    this.tr = this.$('.track'); this.hd = this.$('.head'); this.fn = this.$('.fnum');
    let drag = false;
    const set = (e) => {
      const r = this.tr.getBoundingClientRect();
      const pct = clamp((e.clientX - r.left) / r.width, 0, 1);
      this.frameIdx = Math.max(1, Math.round(pct * this.total));
      this.hd.style.left = `${(pct * 100).toFixed(1)}%`;
      this.fn.textContent = `Frame ${this.frameIdx} / ${this.total}`;
    };
    this.tr.addEventListener('pointerdown', (e) => { drag = true; set(e); this.tr.setPointerCapture(e.pointerId); });
    this.tr.addEventListener('pointermove', (e) => { if (drag) set(e); });
    this.tr.addEventListener('pointerup', () => {
      if (!drag) return;
      drag = false;
      const c = at(this.hd);
      lines(c.x, c.y, { n: 3, dir: -Math.PI / 2, len: 18, spread: 8, life: 0.22 });
      sfx('shu', c.x, c.y - 26, { size: 60, rot: -0.06, life: 0.45 });
      this.emit('scrub', { frame: this.frameIdx });
    });
  }
}
fx.define('anime-scrubber', SakugaScrubber);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
