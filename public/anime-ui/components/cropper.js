// Sakuga Cropper: a draggable crop box with eight resize handles, an optional aspect lock, a live output preview, and a slash on crop.
(() => {
function component(fx) {
const { clamp, at, esc, icon, squashy, slash, sfx, hollow } = fx;

class SakugaCropper extends fx.Base {
  static css = `
    :host { width: 100%; display: block; }
    .wrap { display: grid; gap: 9px; justify-items: center; }
    .stage { position: relative; width: min(290px, 100%); aspect-ratio: 29 / 17; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: radial-gradient(circle at 72% 28%, var(--sk-acc) 0 24px, transparent 25px), linear-gradient(135deg, var(--sk-surf, #f4f6fa) 0%, color-mix(in srgb, var(--sk-soft) 55%, var(--sk-card)) 55%, var(--sk-acc-soft) 100%); box-shadow: var(--sk-sh); overflow: hidden; user-select: none; touch-action: none; }
    .stage img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: center 0%; pointer-events: none; }
    .art { position: absolute; inset: 0; display: grid; place-items: center; font: italic 900 21px/1 "Avenir Next", "Nunito", system-ui, sans-serif; color: color-mix(in srgb, var(--sk-ink) 46%, transparent); pointer-events: none; }
    .box { position: absolute; left: 44px; top: 28px; width: 132px; height: 88px; border: 2.5px dashed var(--sk-acc); background: color-mix(in srgb, var(--sk-acc) 13%, transparent); cursor: move; box-shadow: 0 0 0 999px color-mix(in srgb, var(--sk-ink) 34%, transparent); touch-action: none; }
    .box:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }
    .hd { position: absolute; width: 11px; height: 11px; border: 2px solid var(--sk-ink); border-radius: 3px; background: var(--sk-card); }
    .hd[data-d=n], .hd[data-d=s] { left: 50%; margin-left: -5.5px; cursor: ns-resize; }
    .hd[data-d=w], .hd[data-d=e] { top: 50%; margin-top: -5.5px; cursor: ew-resize; }
    .hd[data-d=n] { top: -7px; } .hd[data-d=s] { bottom: -7px; }
    .hd[data-d=w] { left: -7px; } .hd[data-d=e] { right: -7px; }
    .hd[data-d=nw], .hd[data-d=ne], .hd[data-d=sw], .hd[data-d=se] { width: 13px; height: 13px; }
    .hd[data-d=nw] { left: -8px; top: -8px; cursor: nwse-resize; } .hd[data-d=ne] { right: -8px; top: -8px; cursor: nesw-resize; }
    .hd[data-d=sw] { left: -8px; bottom: -8px; cursor: nesw-resize; } .hd[data-d=se] { right: -8px; bottom: -8px; cursor: nwse-resize; }
    .bar { display: flex; flex-wrap: wrap; gap: 6px; justify-content: center; align-items: center; }
    .btn { display: inline-flex; align-items: center; gap: 5px; padding: 6px 10px; border: 2px solid var(--sk-ink); border-radius: 8px; background: var(--sk-card); color: var(--sk-ink); font: 800 10.5px/1 -apple-system, "Segoe UI", system-ui, sans-serif; cursor: pointer; box-shadow: 2px 2px 0 var(--sk-soft); }
    .btn .sk-ico { width: 12px; height: 12px; }
    .btn:hover { background: var(--sk-surf); }
    .btn:focus-visible { outline: 2.5px solid var(--sk-acc); outline-offset: 2px; }
    .btn.go { background: var(--sk-acc); border-color: var(--sk-acc); color: #fff; }
    .out { display: none; width: 100%; max-width: 290px; gap: 8px; align-items: center; padding: 7px; border: 2px dashed var(--sk-soft); border-radius: 10px; }
    .out.on { display: flex; }
    .pv { flex: none; width: 62px; height: 40px; border: 2px solid var(--sk-ink); border-radius: 6px; background: linear-gradient(135deg, var(--sk-surf), var(--sk-acc-soft)); background-size: cover; background-position: center; }
    .meta { min-width: 0; color: var(--sk-dim); font: 700 10px/1.35 -apple-system, "Segoe UI", system-ui, sans-serif; }
    .meta b { display: block; color: var(--sk-ink); font-size: 11px; }`;

  render() {
    this.cx = 44; this.cy = 28; this.cw = 132; this.ch = 88;
    this.ratio = this.cw / this.ch;
    const src = this.getAttribute('src');
    return `<div class="wrap">
      <div class="stage">
        ${src ? `<img src="${esc(src)}" alt="">` : '<div class="art">ANIME UI</div>'}
        <div class="box" tabindex="0" role="group" aria-label="Crop region. Drag to move, use arrow keys to nudge.">
          ${['nw','n','ne','e','se','s','sw','w'].map((d) => `<span class="hd" data-d="${d}"></span>`).join('')}
        </div>
      </div>
      <div class="bar">
        <button class="btn ratio" type="button">${icon('crop', 12)} Free</button>
        <button class="btn reset" type="button">${icon('reset', 12)} Reset</button>
        <button class="btn go crop" type="button">${icon('crop', 12)} Crop frame</button>
      </div>
      <div class="out" aria-live="polite"><span class="pv"></span><span class="meta"><b>Crop ready</b><span class="dims"></span></span></div>
    </div>`;
  }

  setup() {
    this.st = this.$('.stage'); this.box = this.$('.box'); this.btn = this.$('.crop'); this.ratioBtn = this.$('.ratio');
    this.out = this.$('.out'); this.pv = this.$('.pv'); this.dims = this.$('.dims');
    const src = this.getAttribute('src');
    if (src) this.pv.style.backgroundImage = `url("${src}")`;
    this.sq = squashy(this.btn, { low: 0.78, wide: 0.24 });
    let drag = null;

    const paint = () => {
      this.box.style.left = `${this.cx}px`; this.box.style.top = `${this.cy}px`;
      this.box.style.width = `${this.cw}px`; this.box.style.height = `${this.ch}px`;
    };
    const start = (e) => {
      const hd = e.target.closest('.hd');
      const mode = hd ? hd.dataset.d : e.target === this.box ? 'move' : null;
      if (!mode) return;
      e.preventDefault();
      const r = this.st.getBoundingClientRect();
      drag = { mode, sx: e.clientX, sy: e.clientY, x: this.cx, y: this.cy, w: this.cw, h: this.ch, sw: r.width, sh: r.height, ratio: this.cw / this.ch };
      this.st.setPointerCapture(e.pointerId);
      if (mode === 'move') this.box.focus({ preventScroll: true });
    };
    this.st.addEventListener('pointerdown', start);
    this.st.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy, sw = drag.sw, sh = drag.sh;
      let { x, y, w, h } = drag;
      const minW = 34, minH = 24, pad = 4;
      if (drag.mode === 'move') {
        x = clamp(drag.x + dx, pad, sw - w - pad);
        y = clamp(drag.y + dy, pad, sh - h - pad);
      } else {
        if (drag.mode.includes('e')) w = clamp(drag.w + dx, minW, sw - x - pad);
        if (drag.mode.includes('s')) h = clamp(drag.h + dy, minH, sh - y - pad);
        if (drag.mode.includes('w')) {
          w = clamp(drag.w - dx, minW, drag.x + drag.w - pad);
          x = drag.x + drag.w - w;
        }
        if (drag.mode.includes('n')) {
          h = clamp(drag.h - dy, minH, drag.y + drag.h - pad);
          y = drag.y + drag.h - h;
        }
        if (this.lock) {
          if (drag.mode === 'e' || drag.mode === 'w') h = clamp(w / drag.ratio, minH, sh - y - pad), w = h * drag.ratio;
          else if (drag.mode === 'n' || drag.mode === 's') w = clamp(h * drag.ratio, minW, sw - x - pad), h = w / drag.ratio;
          else { h = w / drag.ratio; if (y + h > sh - pad) { h = sh - pad - y; w = h * drag.ratio; } }
          if (drag.mode.includes('w')) x = drag.x + drag.w - w;
          if (drag.mode.includes('n')) y = drag.y + drag.h - h;
        }
      }
      this.cx = Math.round(x); this.cy = Math.round(y); this.cw = Math.round(w); this.ch = Math.round(h);
      paint();
    });
    const end = () => { drag = null; };
    this.st.addEventListener('pointerup', end);
    this.st.addEventListener('pointercancel', end);

    this.box.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 10 : 2;
      let dx = 0, dy = 0;
      if (e.key === 'ArrowLeft') dx = -step;
      else if (e.key === 'ArrowRight') dx = step;
      else if (e.key === 'ArrowUp') dy = -step;
      else if (e.key === 'ArrowDown') dy = step;
      else return;
      e.preventDefault();
      const r = this.st.getBoundingClientRect();
      this.cx = Math.round(clamp(this.cx + dx, 4, r.width - this.cw - 4));
      this.cy = Math.round(clamp(this.cy + dy, 4, r.height - this.ch - 4));
      paint();
    });

    this.ratioBtn.addEventListener('click', () => {
      this.lock = !this.lock;
      this.ratioBtn.innerHTML = `${icon('crop', 12)} ${this.lock ? '4:3' : 'Free'}`;
      if (this.lock) {
        this.ch = Math.round(this.cw / 1.3333);
        const r = this.st.getBoundingClientRect();
        if (this.cy + this.ch > r.height - 4) this.ch = r.height - this.cy - 4;
        this.cw = Math.round(this.ch * 1.3333);
      }
      paint();
    });
    this.$('.reset').addEventListener('click', () => {
      const r = this.st.getBoundingClientRect();
      this.cw = Math.round(r.width * .46); this.ch = Math.round(this.cw / (this.lock ? 1.3333 : 1.5));
      this.cx = Math.round((r.width - this.cw) / 2); this.cy = Math.round((r.height - this.ch) / 2);
      this.out.classList.remove('on');
      paint();
    });

    this.btn.addEventListener('click', () => {
      const c = at(this.box), r = this.st.getBoundingClientRect();
      slash(c.x, c.y, { len: 90, ang: -0.55, life: 0.35, thick: 9 });
      sfx('pon', c.x, c.y - 36, { size: 68, rot: -0.08, life: 0.55, ...hollow() });
      const data = {
        x: this.cx, y: this.cy, w: this.cw, h: this.ch,
        percentX: +(this.cx / r.width).toFixed(3), percentY: +(this.cy / r.height).toFixed(3),
        percentW: +(this.cw / r.width).toFixed(3), percentH: +(this.ch / r.height).toFixed(3),
      };
      this.dims.textContent = `${this.cw} × ${this.ch} px · ${Math.round(data.percentW * 100)}% wide`;
      this.pv.style.backgroundSize = `${Math.round(100 / data.percentW)}% ${Math.round(100 / data.percentH)}%`;
      this.pv.style.backgroundPosition = `${Math.round(data.percentX * 100)}% ${Math.round(data.percentY * 100)}%`;
      this.out.classList.add('on');
      this.emit('crop', data);
    });
    paint();
  }

  frame(dt) { this.sq.step(dt); }
}
fx.define('anime-cropper', SakugaCropper);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
