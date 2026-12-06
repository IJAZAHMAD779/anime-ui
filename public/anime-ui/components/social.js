// Sakuga Social Buttons: a stack of provider sign-in buttons with real brand marks,
// brand-tinted hover states, and a spring press.
(() => {
function component(fx) {
const { esc, at, squashy, ring, ticks, kira, sfx, hollow } = fx;

const BRANDS = {
  google: { name: 'Google', color: '#4285f4', icon: '<svg viewBox="0 0 24 24"><path fill="#4285f4" d="M23.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47a5.54 5.54 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.55-5.17 3.55-8.87Z"/><path fill="#34a853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.88-3c-1.07.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.29v3.13A12 12 0 0 0 12 24Z"/><path fill="#fbbc05" d="M5.27 14.28a7.2 7.2 0 0 1 0-4.56V6.59H1.29a12 12 0 0 0 0 10.82l3.98-3.13Z"/><path fill="#ea4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.29 6.59l3.98 3.13C6.22 6.86 8.87 4.75 12 4.75Z"/></svg>' },
  github: { name: 'GitHub', color: '#24292f', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 8.36 22.9c.58.1.79-.25.79-.56v-2.17c-3.22.7-3.9-1.37-3.9-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.28 5.67.41.36.78 1.06.78 2.14v3.18c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>' },
  apple: { name: 'Apple', color: '#111418', icon: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.37 1.43c0 1.14-.45 2.2-1.17 3.02-.78.88-2.06 1.55-3.16 1.46-.13-1.1.42-2.24 1.12-3.02.78-.87 2.12-1.52 3.21-1.46Zm4.57 15.67c-.53 1.22-.78 1.77-1.46 2.85-.95 1.5-2.3 3.37-3.96 3.38-1.48.02-1.86-.96-3.87-.95-2.01.01-2.43.98-3.91.96-1.66-.02-2.93-1.7-3.88-3.2C1.6 16.8.44 12.5 2.17 9.42c1.15-2.05 2.97-3.25 4.68-3.25 1.74 0 2.83 1 4.27 1 1.4 0 2.25-1 4.27-1 1.53 0 3.15.83 4.3 2.27-3.78 2.07-3.16 7.45.25 8.66Z"/></svg>' },
};

class SakugaSocial extends fx.Base {
  static observedAttributes = ['disabled'];
  static css = `
    :host { display: block; width: 100%; max-width: 330px; vertical-align: middle; }
    .list { display: grid; gap: 8px; }
    .provider { position: relative; display: flex; align-items: center; gap: 11px; width: 100%; min-height: 47px; padding: 8px 14px 8px 10px; border: 2px solid var(--sk-btn-line); border-radius: 13px; background: var(--sk-card); color: var(--sk-ink); text-align: left; cursor: pointer; box-shadow: 3px 4px 0 var(--sk-soft); transition: transform .16s ease, background .16s ease, box-shadow .16s ease; will-change: transform; }
    .provider:hover { transform: translateY(-1px); background: color-mix(in srgb, var(--brand) 8%, var(--sk-card)); box-shadow: 4px 7px 0 var(--brand); }
    .provider:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }
    .provider:disabled { opacity: .45; cursor: not-allowed; transform: none; box-shadow: 3px 4px 0 var(--sk-soft); }
    .mark { display: grid; place-items: center; flex: none; width: 30px; height: 30px; border-radius: 9px; background: #fff; color: #111418; border: 1.5px solid color-mix(in srgb, var(--sk-ink) 14%, transparent); }
    .mark svg { width: 17px; height: 17px; }
    .txt { min-width: 0; line-height: 1.1; }
    .top { display: block; font: 600 8.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .11em; text-transform: uppercase; color: var(--sk-dim); }
    .name { display: block; margin-top: 3px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; color: var(--sk-ink); font: 750 13.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; }
    .arrow { margin-left: auto; flex: none; color: var(--sk-dim); opacity: .8; transition: color .16s ease, transform .16s ease; }
    .provider:hover .arrow { color: var(--sk-acc); transform: translateX(2px); }
    .arrow svg { width: 13px; height: 13px; }
    .initial .provider { animation: social-in .45s cubic-bezier(.2,1.5,.5,1) both; }
    .initial .provider:nth-child(2) { animation-delay: .07s; }
    .initial .provider:nth-child(3) { animation-delay: .14s; }
    @keyframes social-in { from { opacity: 0; transform: translateY(10px) scale(.97); } to { opacity: 1; transform: none; } }
    :host([disabled]) .list { opacity: .48; pointer-events: none; filter: grayscale(.35); }
    @media (prefers-reduced-motion: reduce) { .provider { transition: none; } .initial .provider { animation: none; } }
  `;

  render() {
    const requested = (this.getAttribute('providers') || 'google,github,apple').split(',').map((p) => p.trim().toLowerCase()).filter(Boolean);
    const list = requested.filter((id) => BRANDS[id]).map((id) => ({ id, ...BRANDS[id] }));
    if (!list.length) list.push({ id: 'google', ...BRANDS.google });
    const items = list.map(({ id, name, color, icon }) => `<button class="provider" part="button" type="button" data-provider="${id}" style="--brand:${color}" aria-label="Continue with ${esc(name)}"${this.hasAttribute('disabled') ? ' disabled' : ''}><span class="mark" aria-hidden="true">${icon}</span><span class="txt"><span class="top">Continue with</span><span class="name">${esc(name)}</span></span><span class="arrow" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h13M13 6l6 6-6 6"/></svg></span></button>`).join('');
    return `<div class="list" part="group">${items}</div>`;
  }

  setup() {
    this.list = this.$('.list');
    this.providers = this.$$('.provider');
    this.sq = this.providers.map((el) => squashy(el, { low: 0.86, wide: 0.18 }));
    requestAnimationFrame(() => this.list?.classList.add('initial'));
    this.providers.forEach((el, i) => {
      el.addEventListener('click', () => {
        if (this.hasAttribute('disabled')) return;
        this.sq[i].pop.x = 1.07;
        const c = at(el);
        ring(c.x, c.y, { rx: c.w / 2 + 3, ry: c.h / 2 + 3, life: 0.36, w: 2.2 });
        ticks(c.x + c.w / 2 - 14, c.y - c.h / 2, { n: 2, r: 3, len: 7, dir: -0.8, fan: 0.5, life: 0.28 });
        kira(c.x - c.w / 2 + 18, c.y + 4, { r: 7, life: 0.48 });
        sfx('pon', c.x, c.y - c.h / 2 - 10, { size: 54, rot: -0.08, life: 0.42, ...hollow() });
        this.emit('social', { provider: el.dataset.provider, name: el.querySelector('.name')?.textContent || '' });
      });
    });
  }

  attributeChangedCallback(name) {
    if (name !== 'disabled' || !this.providers) return;
    const off = this.hasAttribute('disabled');
    this.providers.forEach((el) => { el.disabled = off; });
  }

  frame(dt) { this.sq?.forEach((s) => s.step(dt)); }
}
fx.define('anime-social', SakugaSocial);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
