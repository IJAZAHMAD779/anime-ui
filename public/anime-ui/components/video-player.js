// Sakuga Video Player: a cinematic 16:9 stage with a painted poster, custom transport,
// seek rail, mute, fullscreen, and keyboard seeking. Plays a real `src` if supplied,
// otherwise it runs a looping preview timeline.
(() => {
function component(fx) {
const { esc, icon, clamp, at, squashy, ring, ticks, kira, sfx, hollow } = fx;

const fmt = (s) => {
  s = Math.max(0, Math.round(s));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
};

const POSTER = `
<svg class="poster" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
    <linearGradient id="vp-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17102f"/><stop offset=".46" stop-color="#673c7e"/><stop offset=".74" stop-color="#d96a64"/><stop offset="1" stop-color="#ffb066"/></linearGradient>
    <linearGradient id="vp-sun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff5bd"/><stop offset=".55" stop-color="#ffd36e"/><stop offset="1" stop-color="#ff8d55"/></linearGradient>
    <linearGradient id="vp-far" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b265f"/><stop offset="1" stop-color="#221638"/></linearGradient>
    <linearGradient id="vp-near" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#151126"/><stop offset="1" stop-color="#090813"/></linearGradient>
  </defs>
  <rect width="640" height="360" fill="url(#vp-sky)"/>
  <g fill="#fff7d6" opacity=".7"><circle cx="92" cy="50" r="1.4"/><circle cx="146" cy="82" r="1"/><circle cx="548" cy="42" r="1.2"/><circle cx="590" cy="96" r=".9"/><circle cx="422" cy="28" r="1.1"/><circle cx="250" cy="44" r=".8"/></g>
  <circle cx="450" cy="164" r="88" fill="#ffb066" opacity=".15"/>
  <circle cx="450" cy="164" r="62" fill="url(#vp-sun)"/>
  <path d="M0 224c76-38 122-17 180-24 60-7 92-32 154-22 68 11 106 42 168 31 55-10 93-31 138-18v61H0Z" fill="#a15070" opacity=".64"/>
  <path d="M0 262c86-26 131 7 202-6 87-16 154-37 232-17 73 19 127 21 206-3v124H0Z" fill="url(#vp-far)"/>
  <path d="M0 311c70-13 109-3 178 7 72 10 136-9 210-6 92 4 154 19 252-7v55H0Z" fill="url(#vp-near)"/>
  <g stroke="#ffd9a8" stroke-linecap="round" opacity=".5"><path d="M78 144h80" stroke-width="4"/><path d="M102 159h42" stroke-width="2"/><path d="M500 118h58" stroke-width="2"/><path d="M476 132h34" stroke-width="1.5"/></g>
  <g fill="none" stroke="#24153e" stroke-width="2.4" stroke-linecap="round" opacity=".8"><path d="M302 103q8-8 16 0M322 97q7-7 14 0"/></g>
  <g fill="#ffb066" opacity=".8"><circle cx="112" cy="281" r="2"/><circle cx="586" cy="253" r="1.5"/><circle cx="486" cy="298" r="2.5"/></g>
</svg>`;

class SakugaVideoPlayer extends fx.Base {
  static css = `
    :host { display: block; width: 100%; max-width: 620px; vertical-align: middle; }
    .stage { position: relative; container-type: inline-size; isolation: isolate; overflow: hidden; width: 100%; aspect-ratio: 16 / 9; border: var(--sk-bw) solid var(--sk-ink); border-radius: var(--sk-r); background: #0b0817; box-shadow: var(--sk-sh); color: #fff; outline: none; }
    .stage:focus-visible { outline: 3px solid var(--sk-acc); outline-offset: 3px; }
    .poster, .media { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
    .poster { transform: scale(1.03); transition: transform 9s linear; }
    .stage.playing .poster { transform: scale(1.09) translateY(-3px); }
    .media { display: none; object-fit: contain; background: #08070f; }
    .stage.has-src .media { display: block; }
    .shade { position: absolute; inset: 0; z-index: 1; background: linear-gradient(180deg, rgba(8,6,18,.42), transparent 28%, transparent 56%, rgba(8,6,18,.86)); pointer-events: none; }
    .grain { position: absolute; inset: 0; z-index: 1; opacity: .16; pointer-events: none; background-image: radial-gradient(#fff .7px, transparent .7px); background-size: 7px 7px; mix-blend-mode: overlay; }
    .top { position: absolute; z-index: 2; top: 13px; left: 14px; right: 14px; display: flex; align-items: flex-start; gap: 8px; }
    .eyebrow { display: inline-flex; align-items: center; gap: 6px; padding: 4px 8px; border: 1px solid rgba(255,255,255,.34); border-radius: 99px; background: rgba(10,8,20,.32); backdrop-filter: blur(5px); font: 750 8.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .14em; text-transform: uppercase; }
    .eyebrow i { width: 5px; height: 5px; border-radius: 50%; background: var(--sk-acc); box-shadow: 0 0 0 2px rgba(255,255,255,.32); }
    .ep { margin-left: auto; padding: 4px 7px; border: 1px solid rgba(255,255,255,.3); border-radius: 6px; background: rgba(10,8,20,.3); font: 750 9px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .1em; }
    .title { position: absolute; z-index: 2; left: 16px; bottom: 64px; max-width: 72%; text-shadow: 0 2px 12px rgba(0,0,0,.42); }
    .name { margin: 0; font: italic 900 25px/1 "Avenir Next", "Nunito", system-ui, sans-serif; letter-spacing: -.02em; }
    .sub { margin-top: 5px; font-size: 11px; color: rgba(255,255,255,.7); }
    .big { position: absolute; z-index: 3; left: 50%; top: 50%; display: flex; flex-direction: column; align-items: center; gap: 7px; padding: 0; border: 0; background: none; color: #fff; translate: -50% -57%; cursor: pointer; transition: opacity .25s ease, transform .25s ease; will-change: transform; }
    .disc { display: grid; place-items: center; width: 62px; height: 62px; border: 2px solid rgba(255,255,255,.8); border-radius: 50%; background: rgba(10,8,22,.34); backdrop-filter: blur(8px); box-shadow: 0 5px 0 rgba(8,6,18,.3); transition: background .18s ease, box-shadow .18s ease; }
    .big:hover .disc { background: var(--sk-acc); border-color: var(--sk-ink); box-shadow: 0 6px 0 rgba(8,6,18,.38); }
    .big:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 5px; border-radius: 18px; }
    .disc svg { width: 24px; height: 24px; fill: currentColor; }
    .hint { padding: 3px 7px; border-radius: 99px; background: rgba(8,6,18,.5); font: 700 8.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; letter-spacing: .1em; text-transform: uppercase; }
    .stage.playing .big { opacity: 0; transform: scale(.82); pointer-events: none; }
    .controls { position: absolute; z-index: 3; left: 0; right: 0; bottom: 0; display: flex; align-items: center; gap: 7px; padding: 9px 12px 10px; }
    .ctrl { display: grid; place-items: center; flex: none; width: 27px; height: 27px; padding: 0; border: 0; border-radius: 7px; background: transparent; color: rgba(255,255,255,.86); cursor: pointer; }
    .ctrl:hover { background: rgba(255,255,255,.15); color: #fff; }
    .ctrl:focus-visible { outline: 2px solid var(--sk-acc); outline-offset: 1px; }
    .ctrl svg { width: 15px; height: 15px; }
    .time { flex: none; min-width: 65px; font: 650 9.5px/1 "SF Mono", ui-monospace, monospace; color: rgba(255,255,255,.76); letter-spacing: .01em; }
    .time b { color: #fff; font-weight: 750; }
    .rail { position: relative; flex: 1; height: 22px; display: flex; align-items: center; cursor: pointer; touch-action: none; }
    .rail:focus-visible { outline: none; }
    .track { position: relative; width: 100%; height: 4px; overflow: visible; border-radius: 99px; background: rgba(255,255,255,.28); }
    .fill { position: absolute; inset: 0 auto 0 0; width: 0; border-radius: inherit; background: var(--sk-acc); box-shadow: 0 0 8px color-mix(in srgb, var(--sk-acc) 55%, transparent); }
    .thumb { position: absolute; top: 50%; left: 0; width: 10px; height: 10px; border: 2px solid #fff; border-radius: 50%; background: var(--sk-acc); translate: -50% -50%; transition: transform .15s ease; }
    .rail:hover .thumb, .rail.dragging .thumb { transform: scale(1.35); }
    .rail:focus-visible .track { box-shadow: 0 0 0 2px var(--sk-acc); }
    .stage::after { content: ""; position: absolute; z-index: 2; inset: 0; pointer-events: none; box-shadow: inset 0 0 0 1px rgba(255,255,255,.07); border-radius: inherit; }
    @container (max-width: 470px) {
      .name { font-size: 19px; }
      .title { bottom: auto; top: 43px; max-width: 64%; }
      .sub { display: none; }
      .big { translate: -50% -50%; }
      .hint { display: none; }
      .disc { width: 50px; height: 50px; }
      .disc svg { width: 20px; height: 20px; }
      .time { display: none; }
      .controls { gap: 3px; padding-inline: 7px; }
    }
    @container (max-width: 330px) { .name { font-size: 16px; } .title { top: 38px; } .disc { width: 42px; height: 42px; } }
    @container (max-width: 280px) {
      .title { display: none; }
    }
    @media (prefers-reduced-motion: reduce) { .poster, .big, .disc, .fill, .thumb { transition: none !important; } .grain { display: none; } }
  `;

  render() {
    const title = this.getAttribute('title') || 'Spring Loop';
    const sub = this.getAttribute('description') || 'A study in light and motion';
    const ep = this.getAttribute('episode') || 'CUT 04';
    const src = this.getAttribute('src');
    const poster = this.getAttribute('poster');
    const muted = this.hasAttribute('muted');
    return `<section class="stage${src ? ' has-src' : ''}" part="stage" tabindex="0" role="group" aria-label="${esc(title)} video player">
      ${POSTER}
      ${src ? `<video class="media" preload="metadata" playsinline${muted ? ' muted' : ''}${this.hasAttribute('loop') ? ' loop' : ''}${poster ? ` poster="${esc(poster)}"` : ''} src="${esc(src)}"></video>` : ''}
      <div class="shade" aria-hidden="true"></div><div class="grain" aria-hidden="true"></div>
      <div class="top"><span class="eyebrow"><i></i>Now showing</span><span class="ep">${esc(ep)}</span></div>
      <div class="title"><h3 class="name">${esc(title)}</h3><p class="sub">${esc(sub)}</p></div>
      <button class="big" type="button" aria-label="Play ${esc(title)}"><span class="disc">${icon('play', 24)}</span><span class="hint">Play cut</span></button>
      <div class="controls">
        <button class="ctrl" data-act="play" type="button" aria-label="Play" aria-pressed="false">${icon('play', 15)}</button>
        <span class="time" aria-live="off"><b>0:00</b> / 1:36</span>
        <div class="rail" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0" aria-valuemax="96" aria-valuenow="0" aria-valuetext="0:00 of 1:36"><div class="track"><div class="fill"></div><div class="thumb"></div></div></div>
        <button class="ctrl" data-act="mute" type="button" aria-label="${muted ? 'Unmute' : 'Mute'}" aria-pressed="${muted}">${icon(muted ? 'mute' : 'volume', 15)}</button>
        <button class="ctrl" data-act="full" type="button" aria-label="Fullscreen">${icon('expand', 15)}</button>
      </div>
    </section>`;
  }

  setup() {
    this.stage = this.$('.stage');
    this.video = this.$('.media');
    this.big = this.$('.big');
    this.playBtn = this.$('[data-act=play]');
    this.muteBtn = this.$('[data-act=mute]');
    this.fullBtn = this.$('[data-act=full]');
    this.rail = this.$('.rail');
    this.fill = this.$('.fill');
    this.thumb = this.$('.thumb');
    this.timeEl = this.$('.time');
    this.nameEl = this.$('.name');
    this.duration = Math.max(1, +this.getAttribute('duration') || 96);
    this.time = clamp(+this.getAttribute('current') || 0, 0, this.duration);
    this.playing = false;
    this.muted = this.hasAttribute('muted');
    this.src = this.getAttribute('src');
    this.sq = squashy(this.big, { low: 0.82, wide: 0.18 });
    this._lastEmit = -1;

    this.big.addEventListener('click', () => this.toggle());
    this.playBtn.addEventListener('click', () => this.toggle());
    this.muteBtn.addEventListener('click', () => this.mute());
    this.fullBtn.addEventListener('click', () => this.fullscreen());
    this.stage.addEventListener('click', (e) => {
      if (e.target.closest('button, .rail')) return;
      this.toggle();
    });
    this.stage.addEventListener('keydown', (e) => this.key(e));
    this.rail.addEventListener('keydown', (e) => this.railKey(e));
    this.rail.addEventListener('pointerdown', (e) => this.seekStart(e));
    this.setTime(this.time, false);

    if (this.video) {
      this.video.addEventListener('loadedmetadata', () => {
        if (Number.isFinite(this.video.duration)) {
          this.duration = this.video.duration;
          this.rail.setAttribute('aria-valuemax', String(Math.round(this.duration)));
          this.setTime(this.video.currentTime || this.time, false);
        }
      });
      this.video.addEventListener('play', () => { this.playing = true; this.paintState(); });
      this.video.addEventListener('pause', () => { this.playing = false; this.paintState(); });
      this.video.addEventListener('timeupdate', () => { if (this.playing) this.setTime(this.video.currentTime, false); });
      this.video.addEventListener('ended', () => { this.playing = false; this.paintState(); this.emit('ended', {}); });
      this.video.addEventListener('error', () => { this.video.style.display = 'none'; this.stage.classList.remove('has-src'); });
    }
    if (this.hasAttribute('autoplay')) requestAnimationFrame(() => this.play(true));
  }

  paintState() {
    this.stage.classList.toggle('playing', this.playing);
    this.big.disabled = this.playing;
    this.big.setAttribute('aria-label', `${this.playing ? 'Pause' : 'Play'} ${this.nameEl.textContent}`);
    this.playBtn.innerHTML = this.playing ? icon('pause', 15) : icon('play', 15);
    this.playBtn.setAttribute('aria-label', this.playing ? 'Pause' : 'Play');
    this.playBtn.setAttribute('aria-pressed', String(this.playing));
    this.muteBtn.innerHTML = this.muted ? icon('mute', 15) : icon('volume', 15);
    this.muteBtn.setAttribute('aria-label', this.muted ? 'Unmute' : 'Mute');
    this.muteBtn.setAttribute('aria-pressed', String(this.muted));
    this.fill.style.width = `${(this.time / this.duration) * 100}%`;
    this.thumb.style.left = `${(this.time / this.duration) * 100}%`;
    this.rail.setAttribute('aria-valuemax', String(Math.round(this.duration)));
    this.rail.setAttribute('aria-valuenow', String(Math.round(this.time)));
    this.rail.setAttribute('aria-valuetext', `${fmt(this.time)} of ${fmt(this.duration)}`);
    this.timeEl.innerHTML = `<b>${fmt(this.time)}</b> / ${fmt(this.duration)}`;
  }

  setTime(t, emit = true) {
    this.time = clamp(t, 0, this.duration);
    this.paintState();
    if (emit && Math.abs(this.time - this._lastEmit) >= 0.25) {
      this._lastEmit = this.time;
      this.emit('timeupdate', { time: this.time, duration: this.duration });
    }
  }

  play(silent = false) {
    if (this.playing) return;
    if (this.video && this.src) {
      const p = this.video.play();
      if (p && p.catch) p.catch(() => { this.playing = false; this.paintState(); });
    } else {
      this.playing = true;
      this.paintState();
    }
    if (!silent) {
      const c = at(this.big);
      ring(c.x, c.y, { rx: 34, ry: 34, life: 0.42, w: 2.6 });
      kira(c.x + 38, c.y - 26, { r: 10, life: 0.6 });
      sfx('pon', c.x, c.y - 42, { size: 66, rot: -0.08, life: 0.46, ...hollow() });
    }
    this.emit('play', { time: this.time });
  }

  pause() {
    if (!this.playing) return;
    if (this.video && this.src) this.video.pause();
    this.playing = false;
    this.paintState();
    this.emit('pause', { time: this.time });
  }

  toggle() { this.playing ? this.pause() : this.play(); }

  mute() {
    this.muted = !this.muted;
    if (this.video) this.video.muted = this.muted;
    this.paintState();
    const c = at(this.muteBtn);
    kira(c.x, c.y - 10, { r: 7, life: 0.42 });
    this.emit(this.muted ? 'mute' : 'unmute', {});
  }

  seekStart(e) {
    e.preventDefault();
    this.rail.classList.add('dragging');
    this.rail.focus();
    const move = (ev) => {
      const r = this.rail.getBoundingClientRect();
      const pct = clamp((ev.clientX - r.left) / r.width, 0, 1);
      this.seek(pct * this.duration);
    };
    move(e);
    const up = () => {
      this.rail.classList.remove('dragging');
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  }

  seek(t) {
    if (this.video && this.src && this.video.readyState > 0) this.video.currentTime = t;
    this.setTime(t);
    this.emit('seek', { time: this.time });
  }

  railKey(e) {
    const keys = { ArrowLeft: -5, ArrowRight: 5, PageDown: -10, PageUp: 10 };
    if (keys[e.key]) { e.preventDefault(); e.stopPropagation(); this.seek(this.time + keys[e.key]); }
    if (e.key === 'Home') { e.preventDefault(); this.seek(0); }
    if (e.key === 'End') { e.preventDefault(); this.seek(this.duration); }
  }

  key(e) {
    if (e.target.closest('button, .rail')) return;
    if (e.key === ' ' || e.key === 'k' || e.key === 'K') { e.preventDefault(); this.toggle(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); this.seek(this.time - 5); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); this.seek(this.time + 5); }
    else if (e.key === 'm' || e.key === 'M') { this.mute(); }
    else if (e.key === 'f' || e.key === 'F') { this.fullscreen(); }
  }

  fullscreen() {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (this.stage.requestFullscreen) this.stage.requestFullscreen();
      this.emit('fullscreen', {});
    } catch (err) { /* fullscreen may be blocked in an iframe */ }
  }

  frame(dt) {
    this.sq?.step(dt);
    if (!this.playing || (this.video && this.src)) return;
    fx.wake?.(420);
    this.time += dt;
    if (this.time >= this.duration) {
      if (this.hasAttribute('loop')) this.time = 0;
      else {
        this.time = this.duration;
        this.playing = false;
        this.paintState();
        this.emit('ended', {});
        return;
      }
    }
    this.setTime(this.time);
  }
}
fx.define('anime-video-player', SakugaVideoPlayer);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
