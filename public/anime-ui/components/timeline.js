// Sakuga Timeline: a vertical event timeline where clicking a node pops a ring, ticks & .
(() => {
function component(fx) {
const { at, esc, ring, ticks, sfx, hollow } = fx;

class SakugaTimeline extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 340px; }
    .list { position: relative; padding-left: 22px; display: grid; gap: 12px; }
    .list::before { content: ""; position: absolute; left: 9px; top: 8px; bottom: 8px; width: 3px; border-radius: 9px; background: var(--sk-track, #d0d7e3); }
    .ev { position: relative; padding: 10px 14px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 13px; background: var(--sk-card); box-shadow: 4px 5px 0 var(--sk-soft); cursor: pointer; text-align: left; }
    .dot { position: absolute; left: -19px; top: 14px; width: 13px; height: 13px; border: 2.5px solid var(--sk-ink); border-radius: 99px; background: var(--sk-card); }
    .ev.act .dot { background: var(--sk-acc); }
    .ttl { font: italic 800 14px/1.2 "Avenir Next", "Nunito", system-ui, sans-serif; margin: 0 0 2px; }
    .tm { font-size: 12px; color: var(--sk-dim); font-weight: 600; }`;

  render() {
    this.events = [
      { title: 'Rough Keyframes', time: '00:04s · Frame 12' },
      { title: 'Impact Smear', time: '00:12s · Frame 28' },
      { title: 'Final Composite', time: '00:24s · Frame 43' },
    ];
    this.act = 1;
    return `<div class="list">${this.events.map((e, i) => `
      <button class="ev${i === this.act ? ' act' : ''}" type="button" data-i="${i}">
        <span class="dot" aria-hidden="true"></span>
        <div class="ttl">${esc(e.title)}</div>
        <div class="tm">${esc(e.time)}</div>
      </button>`).join('')}</div>`;
  }

  setup() {
    this.els = this.$$('.ev');
    this.els.forEach((b, i) => b.addEventListener('click', () => {
      this.act = i;
      this.els.forEach((x, j) => x.classList.toggle('act', j === i));
      const dot = b.querySelector('.dot');
      const c = at(dot);
      ring(c.x, c.y, { rx: 14, ry: 14, life: 0.4, w: 3 });
      ticks(c.x, c.y, { n: 3, r: 6, len: 10, dir: Math.PI, fan: 0.6, life: 0.35 });
      sfx('kachi', c.x + 28, c.y - 16, { size: 62, rot: -0.06, life: 0.48, ...hollow() });
      this.emit('select', this.events[i]);
    }));
  }
}
fx.define('anime-timeline', SakugaTimeline);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
