// Sakuga Audio: a compact audio player with a real <audio> engine, a waveform seek bar, a spring-squash play button,
// mute + volume, playback rate, elapsed / duration readouts, and honest loading, error, and empty states.
//
// One file, no dependencies. Load it with a script tag and point src at any audio URL:
//
//   <anime-audio src="/audio/take.wav" title="Spring take 04"></anime-audio>
//
// Read el.currentTime / el.duration / el.paused, or call el.play(), el.pause(), el.toggle(), el.seek(seconds).
// Events: play, pause, timeupdate, seek, ended, error.
(() => {
function component(fx) {
const { Spring, at, esc, lines, ticks, kira } = fx;

const fmt = (s) => {
  if (!Number.isFinite(s) || s < 0) return '0:00';
  const total = Math.floor(s + 0.0001);
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const sec = String(total % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${sec}` : `${m}:${sec}`;
};

class SakugaAudio extends fx.Base {
  static delegates = true;
  static observedAttributes = ['src', 'title', 'disabled', 'loop', 'volume', 'muted'];
  static css = `
    :host { display: block; width: 100%; max-width: 430px; }
    .ap { --pct: 0%; display: flex; align-items: center; gap: 10px; padding: 10px 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); transition: border-color .18s ease; }
    .ap[data-state="error"] { border-color: #e5484d; }
    .play { flex: none; width: 44px; height: 44px; display: grid; place-items: center; border: 2.5px solid var(--sk-btn-line); border-radius: 50%; background: var(--sk-pri); color: var(--sk-on-pri); cursor: pointer; box-shadow: 3px 3px 0 var(--sk-soft); will-change: transform; }
    .play:active:not(:disabled) { transform: translate(2px, 2px); box-shadow: 1px 1px 0 var(--sk-soft); }
    .play:disabled { opacity: .45; cursor: not-allowed; }
    .play svg { width: 20px; height: 20px; overflow: visible; }
    .play .tri { fill: currentColor; }
    .play .bars { fill: none; stroke: currentColor; stroke-width: 3.2; stroke-linecap: round; }
    /* <svg> is a foreign element, so the HTML hidden attribute does not hide it for us. */
    .play .tri[hidden], .play .bars[hidden] { display: none !important; }
    .mid { flex: 1 1 auto; min-width: 0; display: grid; gap: 3px; }
    .titlerow { display: flex; align-items: center; gap: 6px; min-width: 0; }
    .title { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font: italic 800 13px/1.25 "Avenir Next", "Nunito", system-ui, sans-serif; color: var(--sk-ink); }
    .title.empty { font-style: normal; font-weight: 700; color: var(--sk-dim); }
    .trackarea { position: relative; height: 27px; }
    .wave { position: absolute; inset: 0; display: flex; align-items: center; gap: 2px; color: var(--sk-soft); pointer-events: none; }
    .wave i { flex: 1 1 0; min-width: 1.5px; height: var(--h); border-radius: 2px; background: currentColor; opacity: .8; }
    .wave.fill { color: var(--sk-acc); clip-path: inset(0 calc(100% - var(--pct)) 0 0); }
    .wave.fill i { opacity: 1; }
    .seek { position: absolute; inset: 0; -webkit-appearance: none; appearance: none; width: 100%; height: 100%; margin: 0; padding: 0; background: transparent; cursor: pointer; opacity: 0; }
    .seek:disabled { cursor: not-allowed; opacity: .5; }
    .trackarea:focus-within { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; border-radius: 5px; }
    .trackarea::after { content: ""; position: absolute; top: 50%; left: var(--pct); width: 9px; height: 9px; margin: -4.5px 0 0 -4.5px; border: 2px solid var(--sk-btn-line); border-radius: 50%; background: var(--sk-card); pointer-events: none; box-shadow: 1px 1px 0 var(--sk-soft); }
    .trackarea.playing::after { background: var(--sk-acc); }
    .seek::-webkit-slider-runnable-track { height: 100%; background: transparent; }
    .seek::-moz-range-track { height: 100%; background: transparent; }
    .seek::-webkit-slider-thumb { -webkit-appearance: none; width: 22px; height: 22px; background: transparent; border: 0; }
    .seek::-moz-range-thumb { width: 22px; height: 22px; background: transparent; border: 0; }
    .times { display: flex; align-items: baseline; justify-content: space-between; gap: 8px; font: 700 10.5px/1 ui-monospace, "SF Mono", Menlo, monospace; color: var(--sk-dim); letter-spacing: .02em; }
    .times .dur { text-align: right; }
    .rate { flex: none; padding: 2px 5px; border: 1.5px solid var(--sk-btn-line); border-radius: 5px; background: var(--sk-surf); color: var(--sk-dim); font: 800 9px/1 -apple-system, "Segoe UI", system-ui, sans-serif; cursor: pointer; font-variant-numeric: tabular-nums; }
    .rate:hover { color: var(--sk-ink); border-color: var(--sk-acc); }
    .rate:focus-visible { outline: 2px solid var(--sk-acc); outline-offset: 1px; }
    .ap[data-state="error"] .times { color: #e5484d; }
    .mute { flex: none; width: 32px; height: 32px; display: grid; place-items: center; border: 0; border-radius: 9px; background: transparent; color: var(--sk-dim); cursor: pointer; }
    .mute:hover:not(:disabled) { background: var(--sk-surf); color: var(--sk-ink); }
    .mute:disabled { opacity: .4; cursor: not-allowed; }
    .mute svg { width: 17px; height: 17px; fill: none; stroke: currentColor; stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; }
    .mute .slash { display: none; }
    .mute[aria-pressed="true"] .slash { display: block; }
    .vol { flex: none; width: 48px; height: 22px; accent-color: var(--sk-acc); cursor: pointer; }
    .vol:focus-visible { outline: 2px solid var(--sk-acc); outline-offset: 2px; border-radius: 4px; }
    .status { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
    @media (max-width: 460px) { .vol { display: none; } }
    @media (max-width: 360px) { .ap { gap: 7px; padding: 9px 10px; } .play { width: 40px; height: 40px; } .mute { width: 30px; } .rate { display: none; } }
    @media (prefers-reduced-motion: reduce) { .ap, .play { transition: none; } }`;

  get src() { return this.getAttribute('src') || ''; }
  set src(v) { if (v) this.setAttribute('src', v); else this.removeAttribute('src'); }
  get disabled() { return this.hasAttribute('disabled'); }
  set disabled(v) { this.toggleAttribute('disabled', !!v); }
  get currentTime() { return this.audio?.currentTime || 0; }
  set currentTime(v) { if (this.audio) this.seek(v); }
  get duration() { return Number.isFinite(this.audio?.duration) ? this.audio.duration : (this._dur || 0); }
  get paused() { return this.audio ? this.audio.paused : true; }
  get volume() { return this.audio ? this.audio.volume : 1; }
  set volume(v) { if (this.audio) this.audio.volume = Math.min(1, Math.max(0, Number(v) || 0)); }

  render() {
    const title = (this.getAttribute('title') || '').trim();
    const bars = Array.from({ length: 40 }, (_, i) => {
      const h = 5 + Math.round(Math.abs(Math.sin(i * .72)) * 11 + Math.abs(Math.sin(i * .23 + 1)) * 6);
      return `<i style="--h:${Math.min(23, h)}px"></i>`;
    }).join('');
    return `<div class="ap" data-state="loading" role="group" aria-label="${esc(title ? `Audio player: ${title}` : 'Audio player')}">
      <button class="play" type="button" aria-label="Play"${this.disabled ? ' disabled' : ''}>
        <svg class="tri" viewBox="0 0 20 20" aria-hidden="true"><path d="M7 4.4l9.2 5.6L7 15.6z"/></svg>
        <svg class="bars" viewBox="0 0 20 20" aria-hidden="true" hidden><path d="M7 4.5v11M13 4.5v11"/></svg>
      </button>
      <div class="mid">
        <div class="titlerow"><span class="title${title ? '' : ' empty'}">${esc(title || 'Audio')}</span><button class="rate" type="button" aria-label="Playback speed">1×</button></div>
        <div class="trackarea"><span class="wave" aria-hidden="true">${bars}</span><span class="wave fill" aria-hidden="true">${bars}</span><input class="seek" type="range" min="0" max="1000" value="0" step="1" aria-label="Seek" disabled></div>
        <div class="times"><span class="cur">0:00</span><span class="dur">--:--</span></div>
      </div>
      <input class="vol" type="range" min="0" max="1" step="0.01" value="1" aria-label="Volume">
      <button class="mute" type="button" aria-label="Mute" aria-pressed="false"${this.disabled ? ' disabled' : ''}>
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 7.5h3l4-3.5v12l-4-3.5H4z"/><path d="M14 7.5a3.5 3.5 0 010 5"/><path class="slash" d="M13 4l5 12"/></svg>
      </button>
      <span class="status" role="status" aria-live="polite"></span>
      <audio preload="metadata"></audio>
    </div>`;
  }

  setup() {
    this.ap = this.$('.ap');
    this.audio = this.$('audio');
    this.playBtn = this.$('.play');
    this.seekEl = this.$('.seek');
    this.curEl = this.$('.cur');
    this.durEl = this.$('.dur');
    this.muteBtn = this.$('.mute');
    this.statusEl = this.$('.status');
    this.titleEl = this.$('.title');
    this.trackEl = this.$('.trackarea'); this.volEl = this.$('.vol'); this.rateBtn = this.$('.rate');
    this.rates = [1, 1.25, 1.5, 2]; this._rate = 0;
    this.sp = new Spring(1, 520, 15);
    this._dur = 0;
    this.scrubbing = false;

    this.playBtn.addEventListener('click', () => this.toggle());
    this.muteBtn.addEventListener('click', () => this.toggleMute());
    this.volEl.addEventListener('input', () => {
      this.audio.volume = Number(this.volEl.value);
      if (this.audio.volume > 0) this.audio.muted = false;
      this.paintMute();
    });
    this.rateBtn.addEventListener('click', () => {
      this._rate = (this._rate + 1) % this.rates.length;
      const r = this.rates[this._rate];
      this.audio.playbackRate = r;
      this.rateBtn.textContent = `${r}×`;
      this.announce(`Playback speed ${r} times`);
      this.emit('ratechange', { rate: r });
    });
    this.audio.addEventListener('volumechange', () => { this.volEl.value = String(this.audio.volume); this.paintMute(); });
    this.seekEl.addEventListener('input', () => this.onSeekInput());
    this.seekEl.addEventListener('pointerdown', () => { this.scrubbing = true; });
    this.seekEl.addEventListener('pointerup', () => { this.scrubbing = false; });
    this.seekEl.addEventListener('pointercancel', () => { this.scrubbing = false; });

    this.audio.addEventListener('loadedmetadata', () => this.onMeta());
    this.audio.addEventListener('durationchange', () => this.onMeta());
    this.audio.addEventListener('canplay', () => this.onMeta());
    this.audio.addEventListener('play', () => { this.paint(); this.announce('Playing'); this.emit('play', this.info()); });
    this.audio.addEventListener('pause', () => { this.paint(); this.announce('Paused'); this.emit('pause', this.info()); });
    this.audio.addEventListener('timeupdate', () => this.onTime());
    this.audio.addEventListener('ended', () => {
      this.paint();
      this.announce('Playback finished');
      this.emit('ended', this.info());
      if (!fx.calm) { const c = at(this.playBtn); kira(c.x + 10, c.y - 12, { r: 8, life: 0.5 }); }
    });
    this.audio.addEventListener('error', () => this.onError());

    this.ap.style.setProperty('--pct', '0%');
    this.applySrc();
    this.paint();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.pause();
  }

  attributeChangedCallback(name, _old, v) {
    if (!this.audio) return;
    if (name === 'src') this.applySrc();
    else if (name === 'title') {
      const title = (v || '').trim();
      this.titleEl.textContent = title || 'Audio';
      this.titleEl.classList.toggle('empty', !title);
      this.ap.setAttribute('aria-label', title ? `Audio player: ${title}` : 'Audio player');
    } else if (name === 'disabled') {
      this.playBtn.disabled = this.disabled || !this.src || this.ap.dataset.state === 'error';
      this.muteBtn.disabled = this.disabled;
      this.seekEl.disabled = this.disabled || !this._dur || this.ap.dataset.state === 'error';
      if (this.disabled) this.pause();
    } else if (name === 'loop') this.audio.loop = this.hasAttribute('loop');
    else if (name === 'volume') this.volume = v;
    else if (name === 'muted') {
      this.audio.muted = this.hasAttribute('muted');
      this.paintMute();
    }
  }

  applySrc() {
    const src = this.src;
    this.audio.loop = this.hasAttribute('loop');
    this.audio.volume = Math.min(1, Math.max(0, Number(this.getAttribute('volume') ?? 1)));
    this.audio.muted = this.hasAttribute('muted');
    if (!src) {
      this.audio.removeAttribute('src');
      this.audio.load();
      this.ap.dataset.state = 'empty';
      this.titleEl.classList.add('empty');
      this.durEl.textContent = 'no source';
      this.seekEl.disabled = true;
      this.playBtn.disabled = true;
      this.announce('No audio source');
      return;
    }
    if (this.audio.getAttribute('src') !== src) this.audio.src = src;
    this.ap.dataset.state = 'loading';
    this.durEl.textContent = '--:--';
    this.seekEl.disabled = true;
    this.playBtn.disabled = this.disabled;
    this.announce('Loading audio');
    this.audio.load();
    this.paint();
  }

  onMeta() {
    if (!this.audio || !this.src) return;
    const d = this.audio.duration;
    if (!Number.isFinite(d)) return;
    this._dur = d;
    this.durEl.textContent = fmt(d);
    this.ap.dataset.state = 'ready';
    this.seekEl.disabled = this.disabled || d <= 0;
    this.playBtn.disabled = this.disabled;
    this.paint();
  }

  onTime() {
    if (!this.audio) return;
    const d = this.duration;
    const t = this.audio.currentTime;
    this.curEl.textContent = fmt(t);
    if (!this.scrubbing && d > 0) {
      const pct = Math.min(100, Math.max(0, (t / d) * 100));
      this.seekEl.value = String(Math.round(pct * 10));
      this.ap.style.setProperty('--pct', `${pct.toFixed(2)}%`);
    }
    this.seekEl.setAttribute('aria-valuetext', `${fmt(t)} of ${d ? fmt(d) : 'unknown length'}`);
    this.emit('timeupdate', { currentTime: t, duration: d });
  }

  onSeekInput() {
    if (!this.audio || !this._dur) return;
    const pct = Number(this.seekEl.value) / 1000;
    this.ap.style.setProperty('--pct', `${(pct * 100).toFixed(2)}%`);
    this.audio.currentTime = pct * this._dur;
    this.curEl.textContent = fmt(this.audio.currentTime);
    this.seekEl.setAttribute('aria-valuetext', `${fmt(this.audio.currentTime)} of ${fmt(this._dur)}`);
    this.emit('seek', { currentTime: this.audio.currentTime, duration: this._dur });
  }

  onError() {
    if (!this.src) return;
    this.ap.dataset.state = 'error';
    this.durEl.textContent = 'unavailable';
    this.seekEl.disabled = true;
    this.playBtn.disabled = true;
    this.announce('Audio unavailable');
    this.emit('error', { src: this.src, message: 'Audio failed to load' });
  }

  paint() {
    if (!this.audio) return;
    const playing = !this.audio.paused && !this.audio.ended;
    const current = this.ap.dataset.state;
    if (current !== 'error' && current !== 'empty') {
      this.ap.dataset.state = playing ? 'playing' : (this._dur ? 'ready' : 'loading');
    }
    this.playBtn.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    // SVGElement has no .hidden property (that is HTMLElement-only), so toggle the attribute itself.
    this.playBtn.querySelector('.tri').toggleAttribute('hidden', playing);
    this.playBtn.querySelector('.bars').toggleAttribute('hidden', !playing);
    this.playBtn.querySelector('.tri').setAttribute('aria-hidden', String(playing));
    this.playBtn.querySelector('.bars').setAttribute('aria-hidden', String(!playing));
    this.trackEl.classList.toggle('playing', playing);
    this.paintMute();
    if (playing) this.sp.x = 1.18;
    fx.wake?.(500);
  }

  paintMute() {
    if (!this.audio) return;
    const muted = this.audio.muted || this.audio.volume === 0;
    this.muteBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
    this.muteBtn.setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
  }

  toggle() {
    if (this.disabled || !this.src || this.ap.dataset.state === 'error') return;
    if (this.audio.paused) {
      const p = this.audio.play();
      p?.catch?.(() => this.onError());
    } else {
      this.pause();
      if (!fx.calm) {
        const c = at(this.playBtn);
        ticks(c.x, c.y, { n: 3, r: 7, len: 11, dir: 0, fan: 0.5, life: 0.3 });
      }
    }
  }

  play() {
    if (this.disabled || !this.src) return Promise.resolve();
    const p = this.audio.play();
    if (!fx.calm) {
      const c = at(this.playBtn);
      lines(c.x - 26, c.y, { n: 4, dir: Math.PI, len: 22, spread: 10, life: 0.24 });
    }
    return p;
  }

  pause() {
    if (this.audio && !this.audio.paused) this.audio.pause();
  }

  seek(seconds) {
    if (!this.audio || !this._dur) return;
    this.audio.currentTime = Math.min(this._dur, Math.max(0, Number(seconds) || 0));
    this.onTime();
  }

  toggleMute() {
    if (this.disabled || !this.audio) return;
    this.audio.muted = !this.audio.muted;
    this.paintMute();
    if (!fx.calm) {
      const c = at(this.muteBtn);
      ticks(c.x, c.y, { n: 2, r: 5, len: 9, dir: 0, fan: 0.5, life: 0.26 });
    }
  }

  info() {
    return { src: this.src, currentTime: this.currentTime, duration: this.duration };
  }

  announce(text) {
    if (this.statusEl) this.statusEl.textContent = text;
  }

  frame(dt) {
    if (!this.playBtn || fx.calm) return;
    const s = this.sp.step(dt);
    if (Math.abs(s - 1) < 0.002) {
      if (this.playBtn.style.transform) this.playBtn.style.transform = '';
      this.sp.x = 1;
      return;
    }
    this.playBtn.style.transform = `scale(${s.toFixed(3)})`;
    fx.wake?.(300);
  }
}
fx.define('anime-audio', SakugaAudio);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
