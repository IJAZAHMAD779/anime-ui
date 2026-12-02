// Sakuga Editor: a rich-text WYSIWYG toolbar + editable surface where formatting triggers slashes & ticks.
(() => {
function component(fx) {
const { at, squashy, slash, ticks, sfx, hollow } = fx;

class SakugaEditor extends fx.Base {
  static css = `
    :host { width: 100%; }
    .box { border: var(--sk-bw) solid var(--sk-btn-line); border-radius: var(--sk-r); background: var(--sk-card); box-shadow: var(--sk-sh); overflow: hidden; }
    .tb { display: flex; flex-wrap: wrap; gap: 4px; padding: 7px 10px; border-bottom: 2px solid var(--sk-ink); background: var(--sk-surf, #f4f6fa); }
    .cmd { min-width: 30px; height: 28px; padding: 0 8px; border: 1.5px solid var(--sk-ink); border-radius: 8px; background: var(--sk-card); font-weight: 800; font-size: 12px; cursor: pointer; will-change: transform; }
    .cmd:hover { background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); }
    .surf { min-height: 92px; padding: 12px 14px; font-size: 14px; line-height: 1.5; outline: none; color: var(--sk-ink); }
    .surf blockquote { margin: 6px 0; padding-left: 10px; border-left: 3px solid var(--sk-acc); color: var(--sk-dim); }`;

  render() {
    return `<div class="box">
      <div class="tb" role="toolbar" aria-label="Formatting">
        <button class="cmd" type="button" data-c="bold"><b>B</b></button>
        <button class="cmd" type="button" data-c="italic"><i>I</i></button>
        <button class="cmd" type="button" data-c="underline"><u>U</u></button>
        <button class="cmd" type="button" data-c="insertUnorderedList">&bull; List</button>
        <button class="cmd" type="button" data-c="formatBlock" data-v="blockquote">&ldquo; Quote</button>
      </div>
      <div class="surf" contenteditable="true" aria-label="Rich text editor">Select text and click <b>B</b>, <i>I</i>, or <u>U</u> to style it with Anime UI.</div>
    </div>`;
  }

  setup() {
    this.surf = this.$('.surf');
    this.cmds = this.$$('.cmd');
    this.sqs = this.cmds.map((b) => squashy(b, { low: 0.76, wide: 0.22 }));

    this.cmds.forEach((b) => b.addEventListener('click', () => {
      this.surf.focus();
      try { document.execCommand(b.dataset.c, false, b.dataset.v || null); } catch {}
      const c = at(b);
      slash(c.x, c.y, { len: 34, ang: -0.5, life: 0.28, thick: 6 });
      ticks(c.x, c.y - 14, { n: 2, r: 4, len: 9, dir: -Math.PI / 2, fan: 0.5, life: 0.3 });
      sfx('kachi', c.x, c.y - 26, { size: 58, rot: -0.06, life: 0.45, ...hollow() });
      this.emit('change', { html: this.surf.innerHTML });
    }));
    this.surf.addEventListener('input', () => this.emit('change', { html: this.surf.innerHTML }));
  }

  frame(dt) { this.sqs.forEach((s) => s.step(dt)); }
}
fx.define('anime-editor', SakugaEditor);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
