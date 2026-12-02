// Anime Terminal: an interactive CLI widget matching the Anime UI paper-and-ink theme.
(() => {
function component(fx) {
const { rnd, at, esc, puff, burst, sfx } = fx;

class AnimeTerminal extends fx.Base {
  static css = `
    :host { display: block; width: 100%; max-width: 100%; min-width: 0; }
    .term { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); color: var(--sk-ink); box-shadow: var(--sk-sh); overflow: hidden; font: 600 12.5px/1.5 "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace; }
    .hd { display: flex; align-items: center; justify-content: space-between; padding: 7px 12px; background: var(--sk-surf, #f4f6fa); border-bottom: 2px solid var(--sk-ink); font-size: 11.5px; font-weight: 700; color: var(--sk-dim); }
    .log { padding: 10px 12px 4px; max-height: 110px; overflow-y: auto; color: var(--sk-dim); }
    .cmd { display: flex; align-items: center; gap: 6px; padding: 6px 12px 10px; }
    .pr { color: var(--sk-acc); font-weight: 800; }
    input { flex: 1; border: 0; outline: 0; background: transparent; color: var(--sk-ink); font: inherit; caret-color: var(--sk-acc); }`;

  render() {
    return `<div class="term">
      <div class="hd"><span>anime-cli</span><span>v2.0</span></div>
      <div class="log"><div>Type <b>help</b>, <b>impact</b>, or <b>clear</b> + Enter</div></div>
      <div class="cmd"><span class="pr">$</span><input type="text" placeholder="impact" aria-label="Terminal command"></div>
    </div>`;
  }

  setup() {
    this.log = this.$('.log'); this.inp = this.$('input');
    this.inp.addEventListener('input', () => {
      const c = at(this.inp, rnd(0.1, 0.5), 0.7);
      puff(c.x, c.y, { n: 2, size: 5, vx: 0, vy: -10, life: 0.3 });
    });
    this.inp.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      const v = this.inp.value.trim().toLowerCase() || 'impact';
      this.inp.value = '';
      if (v === 'clear') { this.log.innerHTML = ''; return; }
      let out = `Unknown command: ${esc(v)} (try help)`;
      if (v === 'help') out = 'Commands: help, impact, build, clear';
      else if (v === 'impact') {
        out = 'Impact frame fired — 100 components ready';
        const c = at(this.$('.term'));
        burst(c.x, c.y, { r: 72, spikes: 13, life: 0.4 });
        sfx('don', c.x, c.y - c.h / 2 - 14, { size: 96, rot: -0.08, life: 0.75 });
      } else if (v === 'build') out = 'Built 100 Web Components (0 errors)';
      this.log.innerHTML += `<div><span class="pr">$</span> ${esc(v)}</div><div style="color:var(--sk-ink)">${out}</div>`;
      this.log.scrollTop = this.log.scrollHeight;
      this.emit('command', { command: v });
    });
  }
}
fx.define('anime-terminal', AnimeTerminal);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
