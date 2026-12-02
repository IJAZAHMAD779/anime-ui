// Sakuga JSON: a collapsible JSON tree explorer with syntax coloring & ticks on toggle.
(() => {
function component(fx) {
const { at, ticks, sfx, hollow } = fx;

class SakugaJson extends fx.Base {
  static css = `
    :host { width: 100%; max-width: 340px; }
    .box { padding: 10px 12px; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); font: 600 12px/1.6 ui-monospace, SFMono-Regular, Menlo, monospace; }
    .k { color: var(--sk-ink); font-weight: 800; }
    .s { color: var(--sk-acc); }
    .n { color: var(--sk-ink, #111418); font-weight: 800; }
    .tog { border: 0; background: var(--sk-surf, #f4f6fa); border-radius: 5px; padding: 0 5px; cursor: pointer; font: inherit; font-weight: 800; color: var(--sk-ink); margin-right: 4px; }
    .sub { padding-left: 16px; border-left: 1.5px dashed var(--sk-track, #d0d7e3); margin-left: 6px; }
    .sub.hid { display: none; }`;

  render() {
    return `<div class="box" role="tree" aria-label="JSON explorer">
      <div><button class="tog" type="button">-</button><span class="k">sakuga</span>: {</div>
      <div class="sub">
        <div><span class="k">version</span>: <span class="n">2.0</span>,</div>
        <div><span class="k">components</span>: <span class="n">100</span>,</div>
        <div><button class="tog" type="button">-</button><span class="k">physics</span>: {</div>
        <div class="sub">
          <div><span class="k">stiffness</span>: <span class="n">420</span>,</div>
          <div><span class="k">mode</span>: <span class="s">"spring"</span></div>
        </div>
        <div>}</div>
      </div>
      <div>}</div>
    </div>`;
  }

  setup() {
    this.$$('.tog').forEach((b) => b.addEventListener('click', () => {
      const sub = b.parentElement.nextElementSibling;
      const open = sub.classList.toggle('hid') === false;
      b.textContent = open ? '-' : '+';
      const c = at(b);
      ticks(c.x, c.y - 10, { n: 2, r: 4, len: 8, dir: -Math.PI / 2, fan: 0.5, life: 0.28 });
      sfx('kachi', c.x + 24, c.y - 16, { size: 54, rot: -0.06, life: 0.42, ...hollow() });
    }));
  }
}
fx.define('anime-json', SakugaJson);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
