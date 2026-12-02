// Sakuga CardInput: a live 3D-flipping credit card preview paired with number/expiry/CVC inputs &  on flip.
(() => {
  function component(fx) {
    const { rnd, at, puff, sfx, hollow } = fx;

    class SakugaCardInput extends fx.Base {
      static css = `
    :host { display: block; width: 100%; max-width: 280px; min-width: 0; }
    .wrap { display: grid; gap: 10px; width: 100%; min-width: 0; }
    .scene { perspective: 700px; width: 100%; min-width: 0; }
    .card { position: relative; width: 100%; height: 118px; transform-style: preserve-3d; transition: transform .36s cubic-bezier(.34,1.3,.64,1); }
    .card.flip { transform: rotateY(180deg); }
    .face { position: absolute; inset: 0; backface-visibility: hidden; border: var(--sk-bw) solid var(--sk-btn-line); border-radius: 16px; background: linear-gradient(135deg, var(--sk-ink, #111418) 0%, var(--sk-ink, #111418) 100%); color: #fff; padding: 14px 16px; box-shadow: 5px 6px 0 var(--sk-soft); display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; }
    .back { transform: rotateY(180deg); background: #2a2666; }
    .num { font: 800 14px/1 ui-monospace, monospace; letter-spacing: .08em; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .row { display: flex; justify-content: space-between; font-size: 11.5px; font-weight: 700; color: var(--sk-track, #d0d7e3); }
    .inputs { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 6px; width: 100%; min-width: 0; }
    input { width: 100%; min-width: 0; box-sizing: border-box; padding: 7px 9px; border: 2px solid var(--sk-ink); border-radius: 10px; background: var(--sk-card); font: 700 12.5px/1.2 inherit; color: var(--sk-ink); }
    input.full { grid-column: span 2; }`;

      render() {
        return `<div class="wrap">
      <div class="scene"><div class="card">
        <div class="face front">
          <div style="font:italic 800 13px/1 'Avenir Next',sans-serif;color:var(--sk-acc, #ff5512)">ANIME PAY</div>
          <div class="num">4242 •••• •••• 4242</div>
          <div class="row"><span>FINK ARTIST</span><span class="exp-v">12/28</span></div>
        </div>
        <div class="face back">
          <div style="height:22px;background:var(--sk-ink, #111418);margin:0 -16px"></div>
          <div class="row"><span>CVC</span><span class="cvc-v" style="background:#fff;color:var(--sk-ink, #111418);padding:2px 8px;border-radius:6px">888</span></div>
        </div>
      </div></div>
      <div class="inputs">
        <input class="full num-i" placeholder="4242 4242 4242 4242" maxlength="19" aria-label="Card number">
        <input class="exp-i" placeholder="12/28" maxlength="5" aria-label="Expiry">
        <input class="cvc-i" placeholder="CVC" maxlength="3" aria-label="CVC">
      </div>
    </div>`;
      }

      setup() {
        this.card = this.$(".card");
        this.numV = this.$(".num");
        this.expV = this.$(".exp-v");
        this.cvcV = this.$(".cvc-v");
        const ni = this.$(".num-i"),
          ei = this.$(".exp-i"),
          ci = this.$(".cvc-i");

        ni.addEventListener("input", () => {
          this.numV.textContent = ni.value || "4242 •••• •••• 4242";
          const c = at(ni, rnd(0.2, 0.7), 0.8);
          puff(c.x, c.y, { n: 2, size: 5, vx: 0, vy: -8, life: 0.3 });
        });
        ei.addEventListener("input", () => {
          this.expV.textContent = ei.value || "12/28";
        });
        ci.addEventListener("focus", () => {
          this.card.classList.add("flip");
          const c = at(this.card);
          sfx("pon", c.x, c.y - 36, {
            size: 60,
            rot: -0.06,
            life: 0.48,
            ...hollow(),
          });
        });
        ci.addEventListener("blur", () => this.card.classList.remove("flip"));
        ci.addEventListener("input", () => {
          this.cvcV.textContent = ci.value || "888";
        });
      }
    }
    fx.define("anime-cardinput", SakugaCardInput);
  }
  if (window.SakugaFX) component(window.SakugaFX);
})();
