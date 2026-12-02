// Sakuga Mention: an input where typing @ or / pops an inline autocomplete menu with .
(() => {
function component(fx) {
const { rnd, at, esc, puff, sfx, hollow } = fx;

class SakugaMention extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 280px; }
    .wrap { position: relative; }
    input { width: 100%; padding: 10px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); color: var(--sk-ink); font-weight: 700; box-shadow: var(--sk-sh); }
    .menu { position: absolute; left: 0; right: 0; top: calc(100% + 6px); border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 12px; background: var(--sk-card); box-shadow: var(--sk-sh); padding: 4px; display: none; z-index: 60; }
    .menu.vis { display: block; }
    .it { width: 100%; padding: 7px 10px; border: 0; border-radius: 8px; background: transparent; text-align: left; font-weight: 700; font-size: 13px; cursor: pointer; color: var(--sk-ink); display: block; }
    .it:hover { background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); color: var(--sk-acc); }`;

  render() {
    this.users = ['@nakamura', '@yoshinari', '@imaishi', '@shinkai'];
    return `<div class="wrap">
      <input type="text" placeholder="Type @ to mention..." aria-label="Mention input">
      <div class="menu" role="listbox">${this.users.map((u) => `<button class="it" type="button">${esc(u)}</button>`).join('')}</div>
    </div>`;
  }

  setup() {
    this.inp = this.$('input'); this.menu = this.$('.menu');
    this.inp.addEventListener('input', () => {
      const c = at(this.inp, rnd(0.2, 0.7), 0.85);
      puff(c.x, c.y, { n: 2, size: 5, vx: 0, vy: -8, life: 0.3 });
      const show = /(?:^|\s)@\w*$/.test(this.inp.value);
      this.menu.classList.toggle('vis', show);
    });
    this.$$('.it').forEach((b) => b.addEventListener('click', () => {
      this.inp.value = this.inp.value.replace(/@\w*$/, b.textContent + ' ');
      this.menu.classList.remove('vis'); this.inp.focus();
      const c = at(this.inp);
      sfx('kachi', c.x, c.y - 26, { size: 58, rot: -0.06, life: 0.45, ...hollow() });
      this.emit('mention', { user: b.textContent });
    }));
  }
}
fx.define('anime-mention', SakugaMention);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
