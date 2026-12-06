// Sakuga Icon Button: a compact square action with a real line icon, a spring press,
// an impact ring, and optional toggle / notification states.
(() => {
function component(fx) {
const { esc, icon, squashy, at, ring, kira, ticks, sfx, hollow } = fx;

class SakugaIconButton extends fx.Base {
  static observedAttributes = ['icon', 'label', 'variant', 'size', 'badge', 'disabled', 'pressed', 'toggle'];
  static css = `
    :host { display: inline-block; vertical-align: middle; }
    .btn { --sz: 44px; position: relative; width: var(--sz); height: var(--sz); display: grid; place-items: center; padding: 0; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: calc(var(--sz) * .3); background: var(--sk-card); color: var(--sk-ink); box-shadow: var(--sk-sh); cursor: pointer; transition: background .16s ease, color .16s ease, box-shadow .16s ease, transform .16s ease; will-change: transform; }
    .btn .sk-ico { width: calc(var(--sz) * .4); height: calc(var(--sz) * .4); }
    .btn:hover { background: var(--sk-acc-soft); transform: translateY(-2px); box-shadow: 4px 9px 0 var(--sk-soft); }
    .btn:active { box-shadow: 2px 3px 0 var(--sk-soft); }
    .btn:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 3px; }
    .btn[data-variant="solid"] { background: var(--sk-acc); color: var(--sk-on-pri); }
    .btn[data-variant="solid"]:hover { background: var(--sk-acc); filter: brightness(1.04); }
    .btn[data-variant="soft"] { background: var(--sk-acc-soft); }
    .btn[data-variant="ghost"] { border-color: transparent; background: transparent; box-shadow: none; }
    .btn[data-variant="ghost"]:hover { border-color: var(--sk-btn-line); background: var(--sk-surf, #f4f6fa); box-shadow: 3px 5px 0 var(--sk-soft); }
    .btn[aria-pressed="true"] { background: var(--sk-acc); color: var(--sk-on-pri); box-shadow: 3px 5px 0 var(--sk-soft); }
    .btn:disabled { opacity: .45; cursor: not-allowed; transform: none; box-shadow: var(--sk-sh); }
    .badge { position: absolute; top: -7px; right: -7px; min-width: 18px; height: 18px; padding: 0 5px; display: grid; place-items: center; border: 2px solid var(--sk-ink); border-radius: 99px; background: var(--sk-acc); color: var(--sk-on-pri); font: 800 9.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; }
    .sr { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
  `;

  get disabled() { return this.hasAttribute('disabled'); }
  get toggle() { return this.hasAttribute('toggle'); }

  render() {
    const label = this.getAttribute('label') || 'Action';
    const variant = this.getAttribute('variant') || 'outline';
    const iconName = this.getAttribute('icon') || 'sparkles';
    const badge = this.getAttribute('badge');
    const pressed = this.hasAttribute('pressed');
    return `<button class="btn" part="button" type="button" data-variant="${esc(variant)}" aria-label="${esc(label)}"${this.toggle ? ` aria-pressed="${pressed}"` : ''}${this.disabled ? ' disabled' : ''}>${icon(iconName, 20)}${badge ? `<span class="badge" part="badge" aria-hidden="true">${esc(badge)}</span>` : ''}<span class="sr">${esc(label)}</span></button>`;
  }

  setup() {
    this.btn = this.$('.btn');
    this.sq = squashy(this.btn, { low: 0.8, wide: 0.24 });
    const sizes = { sm: 34, md: 44, lg: 54 };
    const size = sizes[this.getAttribute('size')] || sizes.md;
    this.btn.style.setProperty('--sz', `${size}px`);
    this.btn.addEventListener('click', () => this.press());
  }

  press() {
    if (this.disabled) return;
    this.sq.pop.x = 1.17;
    const c = at(this.btn);
    ring(c.x, c.y, { rx: c.w / 2 + 5, ry: c.h / 2 + 5, life: 0.38, w: 2.4 });
    ticks(c.x + c.w / 2, c.y - c.h / 2, { n: 2, r: 3.5, len: 8, dir: -0.8, fan: 0.5, life: 0.3 });
    kira(c.x - c.w / 2 + 8, c.y - c.h / 2 + 8, { r: 8, life: 0.55 });
    sfx('pon', c.x, c.y - c.h / 2 - 12, { size: 58, rot: -0.08, life: 0.45, ...hollow() });
    if (this.toggle) {
      const next = !this.hasAttribute('pressed');
      this.toggleAttribute('pressed', next);
      this.btn.setAttribute('aria-pressed', String(next));
      this.emit('change', { pressed: next });
    }
    this.emit('press', { label: this.getAttribute('label') || 'Action' });
  }

  attributeChangedCallback(name, _old, value) {
    if (!this.btn) return;
    if (name === 'disabled') this.btn.disabled = this.hasAttribute('disabled');
    else if (name === 'label') {
      const label = value || 'Action';
      this.btn.setAttribute('aria-label', label);
      const sr = this.btn.querySelector('.sr');
      if (sr) sr.textContent = label;
    } else if (name === 'variant') this.btn.dataset.variant = value || 'outline';
    else if (name === 'size') {
      const sizes = { sm: 34, md: 44, lg: 54 };
      this.btn.style.setProperty('--sz', `${sizes[value] || sizes.md}px`);
    } else if (name === 'badge') {
      let badge = this.btn.querySelector('.badge');
      if (value) {
        if (!badge) {
          badge = document.createElement('span');
          badge.className = 'badge';
          badge.setAttribute('part', 'badge');
          badge.setAttribute('aria-hidden', 'true');
          this.btn.insertBefore(badge, this.btn.querySelector('.sr'));
        }
        badge.textContent = value;
      } else badge?.remove();
    } else if (name === 'icon') {
      const glyph = this.btn.querySelector('.sk-ico');
      if (glyph) glyph.outerHTML = icon(value || 'sparkles', 20);
    } else if (name === 'toggle' || name === 'pressed') {
      if (this.toggle) this.btn.setAttribute('aria-pressed', String(this.hasAttribute('pressed')));
      else this.btn.removeAttribute('aria-pressed');
    }
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-icon-button', SakugaIconButton);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
