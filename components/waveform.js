// Sakuga Waveform: an interactive audio waveform scrubber with Play/Pause, animated bars &  on scrub.
(() => {
function component(fx) {
const { at, squashy, lines, sfx } = fx;

class SakugaWaveform extends fx.Base {
  static css = `
    .box { display: flex; align-items: center; gap: 12px; padding: 10px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); }
    .play { width: 36px; height: 36px; border: 2.5px solid var(--sk-ink); border-radius: 99px; background: var(--sk-acc); color: #fff; font-weight: 900; cursor: pointer; flex: none; will-change: transform; }
    .bars { display: flex; align-items: center; gap: 3px; height: 40px; cursor: pointer; }
    .b { width: 5px; border-radius: 9px; background: var(--sk-track, #d0d7e3); transition: background .12s, height .12s; }
    .b.on { background: var(--sk-ink); }
    .tm { font-size: 12px; font-weight: 800; color: var(--sk-dim); min-width: 34px; text-align: right; }`;

  render() {
    this.heights = [14, 24, 34, 20, 38, 28, 16, 32, 36, 22, 28, 18, 30, 22, 14, 26];
    this.pos = 5; this.playing = false;
    return `<div class="box">
      <button class="play" type="button" aria-label="Play/Pause">&#9654;</button>
      <div class="bars">${this.heights.map((h, i) => `<span class="b${i <= this.pos ? ' on' : ''}" data-i="${i}" style="height:${h}px"></span>`).join('')}</div>
      <span class="tm">0:12</span>
    </div>`;
  }

  setup() {
    this.play = this.$('.play'); this.bars = this.$$('.b'); this.tm = this.$('.tm');
    this.sq = squashy(this.play, { low: 0.76, wide: 0.25 });

    this.play.addEventListener('click', () => {
      this.playing = !this.playing;
      this.play.innerHTML = this.playing ? '&#10074;&#10074;' : '&#9654;';
      if (this.playing) {
        this._iv = setInterval(() => {
          this.pos = (this.pos + 1) % this.bars.length;
          this.sync();
        }, 240);
      } else clearInterval(this._iv);
      this.emit('toggle', { playing: this.playing });
    });

    this.bars.forEach((b, i) => b.addEventListener('click', () => {
      this.pos = i; this.sync();
      const c = at(b);
      lines(c.x, c.y, { n: 3, dir: -Math.PI / 2, len: 18, spread: 8, life: 0.22 });
      sfx('shu', c.x, c.y - 26, { size: 60, rot: -0.06, life: 0.45 });
      this.emit('scrub', { index: i });
    }));
  }
  disconnectedCallback() { super.disconnectedCallback(); clearInterval(this._iv); }

  sync() {
    this.bars.forEach((b, i) => b.classList.toggle('on', i <= this.pos));
    this.tm.textContent = `0:${String(this.pos * 2 + 2).padStart(2, '0')}`;
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-waveform', SakugaWaveform);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
