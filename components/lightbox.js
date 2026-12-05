// Sakuga Lightbox: an artwork preview that springs into a full-screen, theme-aware framed lightbox.
(() => {
function component(fx) {
const { later, at, esc, icon, squashy, Spring, kira, puff } = fx;

class SakugaLightbox extends fx.Base {
  static observedAttributes = ['title', 'src'];
  static css = `
    .thumb { position: relative; width: 200px; height: 116px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: radial-gradient(circle at 76% 20%, var(--sk-acc) 0 22px, transparent 23px), linear-gradient(135deg, var(--sk-surf, #f4f6fa) 0%, var(--sk-acc-soft) 60%, color-mix(in srgb, var(--sk-soft) 55%, var(--sk-card)) 100%); box-shadow: var(--sk-sh); cursor: pointer; display: grid; place-items: center; overflow: hidden; will-change: transform; isolation: isolate; }
    .thumb img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 0%; z-index: -1; }
    .thumb .cap { position: absolute; left: 0; right: 0; bottom: 0; padding: 18px 10px 7px; text-align: left; font-size: 12.5px; color: #fff; text-shadow: 0 1px 2px rgba(0, 0, 0, .45); background: linear-gradient(transparent, color-mix(in srgb, var(--sk-ink) 78%, transparent)); }
    .cap { font: italic 800 15px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-ink); }
    .hint { font-size: 11.5px; color: var(--sk-dim); font-weight: 700; }
    .bd { position: fixed; inset: 0; background: color-mix(in srgb, var(--sk-ink) 62%, transparent); z-index: 940; display: none; place-items: center; padding: 20px; backdrop-filter: blur(2px); }
    .bd.vis { display: grid; }
    .frame { position: relative; width: min(560px, 100%); padding: clamp(16px, 4vw, 28px); border: 4px solid var(--sk-ink); border-radius: 22px; background: var(--sk-card); box-shadow: 10px 12px 0 var(--sk-acc); text-align: center; will-change: transform; }
    .x { position: absolute; right: 12px; top: 12px; width: 32px; height: 32px; border: 2px solid var(--sk-ink); border-radius: 10px; background: var(--sk-card); color: var(--sk-ink); cursor: pointer; display: grid; place-items: center; padding: 0; z-index: 2; }
    .x .sk-ico { width: 15px; height: 15px; }
    .x:hover { background: var(--sk-surf); }
    .x:focus-visible, .thumb:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 3px; }
    .art { position: relative; height: min(220px, 38vh); border: 2.5px solid var(--sk-ink); border-radius: 14px; background: radial-gradient(circle at 74% 24%, var(--sk-acc) 0 34px, transparent 35px), radial-gradient(circle at 74% 24%, transparent 0 47px, color-mix(in srgb, var(--sk-acc) 35%, transparent) 48px 50px, transparent 51px), linear-gradient(155deg, var(--sk-surf) 0%, var(--sk-acc-soft) 52%, color-mix(in srgb, var(--sk-soft) 62%, var(--sk-card)) 100%); display: grid; place-items: center; font: italic 900 clamp(20px, 5vw, 28px)/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-ink); margin-bottom: 12px; overflow: hidden; }
    .art img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; z-index: 1; }
    .art.has-img { background: color-mix(in srgb, var(--sk-ink) 8%, var(--sk-card)); }
    .art.has-img::after { display: none; }
    .art::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 36%; background: repeating-linear-gradient(-8deg, color-mix(in srgb, var(--sk-ink) 12%, transparent) 0 2px, transparent 2px 12px); opacity: .6; pointer-events: none; }`;

  render() {
    const title = esc(this.getAttribute('title') || 'Key Animation #01');
    const src = this.getAttribute('src');
    const thumb = src
      ? `<img src="${esc(src)}" alt=""><span class="cap">${title}</span>`
      : `<div><div class="cap">${title}</div><div class="hint">Click to expand</div></div>`;
    const art = src
      ? `<div class="art has-img"><img src="${esc(src)}" alt="${title}"></div>`
      : `<div class="art">${title}</div>`;
    return `<button class="thumb" type="button" aria-label="Open lightbox: ${title}">${thumb}</button>
    <div class="bd" role="dialog" aria-modal="true" aria-label="${title}">
      <div class="frame">
        <button class="x" type="button" aria-label="Close">${icon('close', 15)}</button>
        ${art}
        <div class="hint">Press Escape or click outside to close</div>
      </div>
    </div>`;
  }

  setup() {
    this.thumb = this.$('.thumb'); this.bd = this.$('.bd'); this.fr = this.$('.frame');
    this.sq = squashy(this.thumb, { low: 0.86, wide: 0.18 });
    this.sc = new Spring(0.7, 700, 30); this.open = false;

    this.thumb.addEventListener('click', () => this.setOpen(true));
    this.$('.x').addEventListener('click', () => this.setOpen(false));
    this.bd.addEventListener('click', (e) => { if (e.target === this.bd) this.setOpen(false); });
    this._key = (e) => { if (e.key === 'Escape' && this.open) this.setOpen(false); };
    document.addEventListener('keydown', this._key);
  }

  setOpen(v) {
    this.open = v;
    if (v) {
      this.fr.style.transform = 'scale(.65)';
      this.bd.classList.add('vis'); this.sc.x = 0.65; this.sc.to = 1;
      later(30, () => {
        if (!this.open) return;
        const c = at(this.fr);
        kira(c.x + c.w / 2 - 20, c.y - c.h / 2 + 20, { r: 12, life: 0.75 });
        kira(c.x - c.w / 2 + 20, c.y + c.h / 2 - 20, { r: 8, life: 0.6 });
        puff(c.x - c.w / 2 + 16, c.y + c.h / 2 - 10, { n: 3, size: 7, vx: -22, vy: 12, life: 0.55 });
        puff(c.x + c.w / 2 - 16, c.y + c.h / 2 - 10, { n: 3, size: 7, vx: 22, vy: 12, life: 0.55 });
      });
    } else {
      this.sc.to = 0.72;
      later(130, () => { if (!this.open) this.bd.classList.remove('vis'); });
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    document.removeEventListener('keydown', this._key);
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
