// Sakuga Flipcard: a 3D Y-axis spring flip card with front/back faces, slash &  on flip.
(() => {
function component(fx) {
const { at, esc, slash, sfx } = fx;

class SakugaFlipcard extends fx.Base {
  static css = `
    .scene { perspective: 700px; }
    .card { position: relative; width: 210px; height: 120px; transform-style: preserve-3d; transition: transform .38s cubic-bezier(.34,1.35,.64,1); cursor: pointer; background: none; border: 0; padding: 0; }
    .card.flip { transform: rotateY(180deg); }
    .face { position: absolute; inset: 0; backface-visibility: hidden; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 16px; background: var(--sk-card); box-shadow: var(--sk-sh); display: grid; place-items: center; padding: 14px; text-align: center; }
    .back { transform: rotateY(180deg); background: var(--sk-acc-soft, rgba(255, 85, 18, 0.14)); }
    h4 { margin: 0 0 3px; font: italic 800 16px/1.1 "Avenir Next", "Nunito", system-ui, sans-serif; }
    p { margin: 0; font-size: 12px; color: var(--sk-dim); }`;

  render() {
    const front = esc(this.getAttribute('front') || 'Question: What is Sakuga?');
    const back = esc(this.getAttribute('back') || 'High-craft key animation!');
    return `<div class="scene"><button class="card" type="button" aria-label="Flip flashcard">
      <div class="face"><div><h4>${front}</h4><p>Click to flip</p></div></div>
      <div class="face back"><div><h4>${back}</h4><p>Click to flip back</p></div></div>
    </button></div>`;
  }

  setup() {
    this.card = this.$('.card'); this.flipped = false;
    this.card.addEventListener('click', () => {
      this.flipped = !this.flipped;
      this.card.classList.toggle('flip', this.flipped);
      const c = at(this.card);
      slash(c.x, c.y, { len: 70, ang: -0.4, life: 0.32, thick: 8 });
      sfx('shu', c.x, c.y - 36, { size: 70, rot: -0.06, life: 0.52 });
      this.emit('flip', { flipped: this.flipped });
    });
  }
}
fx.define('anime-flipcard', SakugaFlipcard);
}
if (window.SakugaFX) component(window.SakugaFX);
})();
