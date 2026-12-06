// Sakuga App Store Buttons: paired iOS / Android download badges with real brand marks,
// a sheen sweep on hover, and a spring press on tap.
(() => {
function component(fx) {
const { esc, at, squashy, ring, ticks, kira, sfx, hollow } = fx;

const APPLE = '<path fill="currentColor" d="M16.37 1.43c0 1.14-.45 2.2-1.17 3.02-.78.88-2.06 1.55-3.16 1.46-.13-1.1.42-2.24 1.12-3.02.78-.87 2.12-1.52 3.21-1.46Zm4.57 15.67c-.53 1.22-.78 1.77-1.46 2.85-.95 1.5-2.3 3.37-3.96 3.38-1.48.02-1.86-.96-3.87-.95-2.01.01-2.43.98-3.91.96-1.66-.02-2.93-1.7-3.88-3.2C1.6 16.8.44 12.5 2.17 9.42c1.15-2.05 2.97-3.25 4.68-3.25 1.74 0 2.83 1 4.27 1 1.4 0 2.25-1 4.27-1 1.53 0 3.15.83 4.3 2.27-3.78 2.07-3.16 7.45.25 8.66Z"/>';
const PLAY = '<path fill="#00d7fe" d="M3.7 2.3 14.1 12 3.7 21.7c-.4-.2-.7-.7-.7-1.2V3.5c0-.5.3-1 .7-1.2Z"/><path fill="#00e676" d="M3.7 21.7c.4.2.8.2 1.2 0L17.2 15 14.1 12 3.7 21.7Z"/><path fill="#ff3a44" d="M3.7 2.3c.4-.2.8-.2 1.2 0L17.2 9 14.1 12 3.7 2.3Z"/><path fill="#ffd400" d="m14.1 12 3.1 3 3-1.9c.8-.5.8-1.7 0-2.2l-3-1.9-3.1 3Z"/>';

class SakugaAppStore extends fx.Base {
  static observedAttributes = ['disabled'];
  static css = `
    :host { display: block; width: 100%; max-width: 540px; vertical-align: middle; }
    .group { display: flex; flex-wrap: wrap; gap: 10px; container-type: inline-size; }
    .store { position: relative; flex: 1 1 184px; min-width: 0; min-height: 62px; display: flex; align-items: center; gap: 10px; padding: 9px 15px; overflow: hidden; border: 2.5px solid var(--sk-ink); border-radius: 14px; background: #111418; color: #fff; text-decoration: none; cursor: pointer; box-shadow: 4px 5px 0 var(--sk-soft); transition: transform .18s cubic-bezier(.3,1.6,.5,1), box-shadow .18s ease; will-change: transform; }
    .store:hover { transform: translateY(-2px); box-shadow: 5px 9px 0 var(--sk-acc); }
    .store:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 3px; }
    .store::after { content: ""; position: absolute; top: -50%; bottom: -50%; left: -45%; width: 30%; background: linear-gradient(90deg, transparent, rgba(255,255,255,.22), transparent); transform: rotate(18deg); transition: left .55s ease; }
    .store:hover::after { left: 125%; }
    .ic { display: grid; place-items: center; flex: none; width: 28px; height: 28px; }
    .ic svg { width: 26px; height: 26px; }
    .txt { flex: 1; min-width: 0; text-align: left; line-height: 1.05; }
    .top { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: 500 9px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .08em; text-transform: uppercase; color: rgba(255,255,255,.66); }
    .name { display: block; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; margin-top: 3px; font: 800 16px/1.05 "Avenir Next", "Nunito", system-ui, sans-serif; letter-spacing: -.01em; }
    .go { margin-left: auto; flex: none; opacity: .42; }
    .go svg { width: 14px; height: 14px; }
    @container (max-width: 430px) {
      .store { gap: 7px; padding: 8px 10px; }
      .ic { width: 22px; height: 22px; }
      .ic svg { width: 21px; height: 21px; }
      .top { font-size: 7.5px; letter-spacing: .04em; }
      .name { font-size: 13.5px; }
      .go { display: none; }
    }
    @container (max-width: 330px) { .group { flex-direction: column; } .store { flex: 1 1 auto; width: 100%; } .top { font-size: 8px; } .name { font-size: 15px; } }
    :host([disabled]) .group { opacity: .48; pointer-events: none; filter: grayscale(.4); }
    @media (prefers-reduced-motion: reduce) { .store { transition: none; } .store::after { display: none; } }
  `;

  render() {
    const ios = this.getAttribute('ios-href');
    const android = this.getAttribute('android-href');
    const make = (platform, href, label, top, name, glyph) => {
      const disabled = this.hasAttribute('disabled');
      const attrs = href ? ` href="${esc(href)}"${disabled ? ' aria-disabled="true" tabindex="-1"' : ''}` : ` type="button"${disabled ? ' disabled' : ''}`;
      const tag = href ? 'a' : 'button';
      return `<${tag} class="store" part="${platform}" data-platform="${platform}" aria-label="${label}"${attrs}>${glyph}<span class="txt"><span class="top">${top}</span><span class="name">${name}</span></span><span class="go" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span></${tag}>`;
    };
    return `<div class="group" part="group">${make('ios', ios, 'Download on the App Store', 'Download on the', 'App Store', `<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24">${APPLE}</svg></span>`)}${make('android', android, 'Get it on Google Play', 'Get it on', 'Google Play', `<span class="ic" aria-hidden="true"><svg viewBox="0 0 24 24">${PLAY}</svg></span>`)}</div>`;
  }

  setup() {
    this.stores = this.$$('.store');
    this.sq = this.stores.map((el) => squashy(el, { low: 0.82, wide: 0.22 }));
    this.stores.forEach((el, i) => {
      el.addEventListener('click', (e) => {
        if (this.hasAttribute('disabled')) { e.preventDefault(); return; }
        this.sq[i].pop.x = 1.12;
        const c = at(el);
        ring(c.x, c.y, { rx: c.w / 2 + 4, ry: c.h / 2 + 4, life: 0.38, w: 2.3 });
        ticks(c.x + c.w / 2 - 8, c.y - c.h / 2 - 2, { n: 2, r: 3.4, len: 8, dir: -0.8, fan: 0.5, life: 0.3 });
        kira(c.x - c.w / 2 + 16, c.y - c.h / 2 + 10, { r: 8, life: 0.5 });
        sfx('pon', c.x, c.y - c.h / 2 - 10, { size: 62, rot: -0.08, life: 0.45, ...hollow() });
        this.emit('download', { platform: el.dataset.platform });
      });
    });
  }

  attributeChangedCallback(name) {
    if (name !== 'disabled' || !this.stores) return;
    const off = this.hasAttribute('disabled');
    this.stores.forEach((el) => {
      if (el.tagName === 'BUTTON') el.disabled = off;
      else {
        el.setAttribute('aria-disabled', String(off));
        if (off) el.setAttribute('tabindex', '-1');
        else el.removeAttribute('tabindex');
      }
    });
  }

  frame(dt) { this.sq?.forEach((s) => s.step(dt)); }
}
fx.define('anime-app-store', SakugaAppStore);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
