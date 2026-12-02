// Sakuga Command: a Cmd+K command palette that springs open, filters live, and fires a burst +  on execute.
(() => {
function component(fx) {
const { later, at, esc, squashy, Spring, burst, puff, sfx } = fx;

class SakugaCommand extends fx.Base {
  static css = `
    .trig { display: inline-flex; align-items: center; gap: 10px; padding: 9px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); color: var(--sk-ink); font-weight: 700; font-size: 13.5px; box-shadow: var(--sk-sh); cursor: pointer; will-change: transform; }
    .kbd { padding: 2px 7px; border: 1.5px solid var(--sk-ink); border-radius: 6px; background: var(--sk-surf, #f4f6fa); font-size: 11px; font-weight: 800; }
    .bd { position: fixed; inset: 0; background: rgba(29, 26, 74, .32); z-index: 930; display: none; place-items: start center; padding: 12vh 16px 16px; }
    .bd.vis { display: grid; }
    .pal { width: min(440px, 100%); border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 18px; background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; will-change: transform; }
    .inp { width: 100%; padding: 14px 16px; border: 0; border-bottom: 1.5px solid var(--sk-track, #d0d7e3); outline: 0; font: 600 15px/1.3 inherit; background: transparent; color: var(--sk-ink); }
    .list { max-height: 220px; overflow-y: auto; padding: 6px; }
    .cmd { width: 100%; display: flex; align-items: center; justify-content: space-between; padding: 9px 12px; border: 0; border-radius: 10px; background: transparent; color: var(--sk-ink); font-weight: 700; font-size: 13.5px; cursor: pointer; text-align: left; }
    .cmd:hover { background: var(--sk-surf, #f4f6fa); }`;

  render() {
    this.cmds = ['New Keyframe', 'Export Sprite Sheet', 'Toggle Reduced Motion', 'Switch Theme: Manga', 'Run Impact Test'];
    return `<button class="trig" type="button"><span>Command Palette</span><span class="kbd">⌘K</span></button>
      <div class="bd">
        <div class="pal" role="dialog" aria-modal="true" aria-label="Command palette">
          <input class="inp" type="text" placeholder="Type a command...">
          <div class="list"></div>
        </div>
      </div>`;
  }

  setup() {
    this.trig = this.$('.trig'); this.bd = this.$('.bd'); this.pal = this.$('.pal');
    this.inp = this.$('.inp'); this.list = this.$('.list');
    this.sq = squashy(this.trig, { low: 0.82, wide: 0.22 });
    this.sc = new Spring(0.7, 480, 17); this.open = false;

    const draw = () => {
      const q = this.inp.value.trim().toLowerCase();
      const hits = this.cmds.filter((c) => c.toLowerCase().includes(q));
      this.list.innerHTML = hits.map((h) => `<button class="cmd" type="button">${esc(h)}</button>`).join('') || '<div style="padding:10px 12px;color:var(--sk-dim);font-size:13px">No commands found</div>';
      this.list.querySelectorAll('.cmd').forEach((b) => b.addEventListener('click', () => {
        const c = at(this.pal);
        burst(c.x, c.y, { r: 74, spikes: 13, life: 0.38 });
        sfx('don', c.x, c.y - c.h / 2 - 20, { size: 108, rot: -0.06, life: 0.7 });
        this.setOpen(false);
        this.emit('run', { command: b.textContent });
      }));
    };

    this.trig.addEventListener('click', () => { draw(); this.setOpen(true); });
    this.inp.addEventListener('input', draw);
    this.bd.addEventListener('click', (e) => { if (e.target === this.bd) this.setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); draw(); this.setOpen(!this.open); }
      else if (e.key === 'Escape' && this.open) this.setOpen(false);
    });
  }

  setOpen(v) {
    this.open = v;
    if (v) {
      this.bd.classList.add('vis'); this.sc.x = 0.72; this.sc.to = 1;
      setTimeout(() => this.inp.focus(), 20);
      const c = at(this.pal);
      puff(c.x - 60, c.y, { n: 3, size: 8, vx: -20, vy: -8, life: 0.45 });
      puff(c.x + 60, c.y, { n: 3, size: 8, vx: 20, vy: -8, life: 0.45 });
    } else {
      this.sc.to = 0.72;
      later(130, () => { if (!this.open) this.bd.classList.remove('vis'); });
    }
  }

  frame(dt) {
    this.sq.step(dt);
    if (this.bd.classList.contains('vis')) this.pal.style.transform = `scale(${Math.max(0.1, this.sc.step(dt)).toFixed(3)})`;
  }
}
fx.define('anime-command', SakugaCommand);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
