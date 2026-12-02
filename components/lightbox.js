// Sakuga Lightbox: an artwork/frame preview card that springs open into a full-screen manga-framed lightbox with 
(() => {
function component(fx) {
const { later, at, esc, squashy, Spring, burst, kira, sfx } = fx;

class SakugaLightbox extends fx.Base {
  static css = `
    .thumb { position: relative; width: 200px; height: 116px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: linear-gradient(135deg, var(--sk-surf, #f4f6fa) 0%, var(--sk-acc-soft, rgba(255, 85, 18, 0.14)) 100%); box-shadow: var(--sk-sh); cursor: pointer; display: grid; place-items: center; overflow: hidden; will-change: transform; }
    .cap { font: italic 800 15px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-ink); }
    .hint { font-size: 11.5px; color: var(--sk-dim); font-weight: 700; }
    .bd { position: fixed; inset: 0; background: rgba(29, 26, 74, .62); z-index: 940; display: none; place-items: center; padding: 20px; }
    .bd.vis { display: grid; }
    .frame { position: relative; width: min(560px, 100%); padding: 28px; border: 4px solid var(--sk-ink); border-radius: 22px; background: var(--sk-card); box-shadow: 10px 12px 0 var(--sk-acc); text-align: center; will-change: transform; }
    .x { position: absolute; right: 12px; top: 12px; width: 32px; height: 32px; border: 2px solid var(--sk-ink); border-radius: 10px; background: #fff; font-weight: 800; cursor: pointer; }
    .art { height: 220px; border: 2.5px solid var(--sk-ink); border-radius: 14px; background: linear-gradient(135deg, var(--sk-surf, #f4f6fa) 0%, var(--sk-acc-soft, rgba(255, 85, 18, 0.14)) 55%, #e9e6ff 100%); display: grid; place-items: center; font: italic 900 28px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-ink); margin-bottom: 12px; }`;

  render() {
    const title = esc(this.getAttribute('title') || 'Key Animation #01');
    return `<button class="thumb" type="button" aria-label="Open lightbox: ${title}">
      <div><div class="cap">${title}</div><div class="hint">Click to expand</div></div>
    </button>
    <div class="bd" role="dialog" aria-modal="true" aria-label="${title}">
      <div class="frame">
        <button class="x" type="button" aria-label="Close">&times;</button>
        <div class="art">${title}</div>
        <div class="hint">Press Escape or click outside to close</div>
      </div>
    </div>`;
  }

  setup() {
    this.thumb = this.$('.thumb'); this.bd = this.$('.bd'); this.fr = this.$('.frame');
    this.sq = squashy(this.thumb, { low: 0.86, wide: 0.18 });
    this.sc = new Spring(0.7, 460, 17); this.open = false;

    this.thumb.addEventListener('click', () => this.setOpen(true));
    this.$('.x').addEventListener('click', () => this.setOpen(false));
    this.bd.addEventListener('click', (e) => { if (e.target === this.bd) this.setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && this.open) this.setOpen(false); });
  }

  setOpen(v) {
    this.open = v;
    if (v) {
      this.bd.classList.add('vis'); this.sc.x = 0.65; this.sc.to = 1;
      later(30, () => {
        if (!this.open) return;
        const c = at(this.fr);
        burst(c.x, c.y, { r: 120, spikes: 15, life: 0.42 });
        kira(c.x + c.w / 2 - 20, c.y - c.h / 2 + 20, { r: 14, life: 0.8 });
        sfx('don', c.x, c.y - c.h / 2 - 20, { size: 126, rot: -0.06, life: 0.85 });
      });
    } else {
      this.sc.to = 0.72;
      later(130, () => { if (!this.open) this.bd.classList.remove('vis'); });
    }
  }

  frame(dt) {
    this.sq.step(dt);
    if (this.bd.classList.contains('vis')) this.fr.style.transform = `scale(${Math.max(0.1, this.sc.step(dt)).toFixed(3)})`;
  }
}
fx.define('anime-lightbox', SakugaLightbox);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
