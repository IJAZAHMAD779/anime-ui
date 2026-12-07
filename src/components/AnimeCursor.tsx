"use client";

import { useEffect, useRef } from "react";

type ParticleKind = "petal" | "spark" | "dot";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  ttl: number;
  size: number;
  rot: number;
  spin: number;
  alpha: number;
  color: string;
  kind: ParticleKind;
};

type Ring = {
  x: number;
  y: number;
  life: number;
  ttl: number;
  reach: number;
};

const TAU = Math.PI * 2;
const rand = (min: number, max: number) => min + Math.random() * (max - min);
const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];

function drawSpark(ctx: CanvasRenderingContext2D, radius: number) {
  const waist = radius * 0.27;
  ctx.beginPath();
  ctx.moveTo(0, -radius);
  ctx.quadraticCurveTo(waist, -waist, radius, 0);
  ctx.quadraticCurveTo(waist, waist, 0, radius);
  ctx.quadraticCurveTo(-waist, waist, -radius, 0);
  ctx.quadraticCurveTo(-waist, -waist, 0, -radius);
  ctx.closePath();
  ctx.fill();
}

function drawPetal(ctx: CanvasRenderingContext2D, radius: number) {
  ctx.beginPath();
  ctx.moveTo(0, -radius);
  ctx.bezierCurveTo(radius * 0.92, -radius * 0.55, radius * 0.7, radius * 0.7, 0, radius);
  ctx.bezierCurveTo(-radius * 0.7, radius * 0.7, -radius * 0.92, -radius * 0.55, 0, -radius);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(17, 20, 24, 0.24)";
  ctx.lineWidth = 0.6;
  ctx.stroke();
}

export function AnimeCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const auraRef = useRef<HTMLSpanElement | null>(null);

  // Swap the native arrow for the anime ink cursor on precise pointers only.
  useEffect(() => {
    const root = document.documentElement;
    const fine = window.matchMedia("(pointer: fine)");
    const sync = () => root.classList.toggle("anime-cursor", fine.matches);

    sync();
    fine.addEventListener?.("change", sync);

    return () => {
      fine.removeEventListener?.("change", sync);
      root.classList.remove("anime-cursor");
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const aura = auraRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const root = document.documentElement;
    const fine = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!fine.matches || reduce.matches) return;

    let width = 0;
    let height = 0;
    let raf = 0;
    let lastFrame = 0;
    let particles: Particle[] = [];
    let rings: Ring[] = [];

    const pointer = {
      x: -240,
      y: -240,
      inside: false,
      lastMove: 0,
      lastSpawn: 0,
      hovered: null as Element | null,
    };

    let accent =
      getComputedStyle(root).getPropertyValue("--acc").trim() || "#ff5512";
    let dark = root.classList.contains("dark");
    let palette = getPalette();

    function readAccent() {
      return (
        getComputedStyle(root).getPropertyValue("--acc").trim() || "#ff5512"
      );
    }

    function getPalette() {
      return dark
        ? [accent, "#ff9ec1", "#ffd2b5", "#f3f2ff", "#ff7b52"]
        : [accent, "#ff7fa8", "#ffb38a", "#111418", "#fff7ef"];
    }

    const themeObserver = new MutationObserver(() => {
      accent = readAccent();
      dark = root.classList.contains("dark");
      palette = getPalette();
    });
    themeObserver.observe(root, {
      attributes: true,
      attributeFilter: ["class", "style"],
    });

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const wake = () => {
      if (raf) return;
      lastFrame = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const addParticle = (particle: Particle) => {
      if (particles.length > 120) particles.splice(0, particles.length - 120);
      particles.push(particle);
    };

    const makeParticle = (
      x: number,
      y: number,
      vx: number,
      vy: number,
      ttl: number,
      size: number
    ): Particle => {
      const roll = Math.random();
      const kind: ParticleKind =
        roll < 0.47 ? "petal" : roll < 0.87 ? "spark" : "dot";
      return {
        x,
        y,
        vx,
        vy,
        life: ttl,
        ttl,
        size,
        rot: rand(0, TAU),
        spin: rand(-3.4, 3.4),
        alpha: kind === "petal" ? rand(0.5, 0.9) : rand(0.65, 1),
        color: pick(palette),
        kind,
      };
    };

    const emitTrail = (x: number, y: number, dx: number, dy: number, speed: number) => {
      const count = speed > 13 ? 2 : 1;
      const backwards = Math.atan2(dy, dx) + Math.PI;

      for (let i = 0; i < count; i += 1) {
        const angle = backwards + rand(-0.95, 0.95);
        const force = rand(14, 54);
        addParticle(
          makeParticle(
            x + rand(-3, 3),
            y + rand(-3, 3),
            Math.cos(angle) * force + rand(-14, 14),
            Math.sin(angle) * force + rand(-18, 18) - 8,
            rand(0.42, 0.85),
            rand(1.7, 4.2)
          )
        );
      }
    };

    const hoverSparkle = (x: number, y: number) => {
      for (let i = 0; i < 3; i += 1) {
        addParticle(
          makeParticle(
            x + rand(-8, 8),
            y + rand(-8, 8),
            rand(-22, 22),
            rand(-28, 4),
            rand(0.35, 0.65),
            rand(1.3, 2.6)
          )
        );
      }
      wake();
    };

    const burst = (x: number, y: number) => {
      for (let i = 0; i < 15; i += 1) {
        const angle = rand(0, TAU);
        const force = rand(36, 150);
        addParticle(
          makeParticle(
            x + rand(-4, 4),
            y + rand(-4, 4),
            Math.cos(angle) * force,
            Math.sin(angle) * force - 12,
            rand(0.65, 1.15),
            rand(2.2, 5.4)
          )
        );
      }
      rings.push({ x, y, life: 0.52, ttl: 0.52, reach: 66 });
      wake();
    };

    const tick = (now: number) => {
      const dt = Math.min(0.034, Math.max(0.001, (now - lastFrame) / 1000));
      lastFrame = now;
      ctx.clearRect(0, 0, width, height);

      for (let i = rings.length - 1; i >= 0; i -= 1) {
        const ring = rings[i];
        ring.life -= dt;
        if (ring.life <= 0) {
          rings.splice(i, 1);
          continue;
        }
        const progress = 1 - ring.life / ring.ttl;
        const eased = 1 - (1 - progress) ** 3;
        ctx.globalAlpha = (1 - progress) * 0.55;
        ctx.strokeStyle = accent;
        ctx.lineWidth = 1.6 * (1 - progress) + 0.3;
        ctx.beginPath();
        ctx.arc(ring.x, ring.y, 8 + eased * ring.reach, 0, TAU);
        ctx.stroke();
      }

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const particle = particles[i];
        particle.life -= dt;
        if (particle.life <= 0) {
          particles.splice(i, 1);
          continue;
        }

        particle.vy += (particle.kind === "petal" ? 13 : 5) * dt;
        particle.vx *= 0.986;
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        particle.rot += particle.spin * dt;

        const fade = Math.min(1, (particle.life / particle.ttl) * 2.2);
        ctx.save();
        ctx.translate(particle.x, particle.y);
        ctx.rotate(particle.rot);
        ctx.globalAlpha = fade * particle.alpha;
        ctx.fillStyle = particle.color;

        if (particle.kind === "petal") {
          drawPetal(ctx, particle.size);
        } else if (particle.kind === "spark") {
          drawSpark(ctx, particle.size);
          ctx.globalAlpha = fade * particle.alpha * 0.9;
          ctx.fillStyle = dark ? "#fff7ef" : "#ffffff";
          drawSpark(ctx, particle.size * 0.3);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, particle.size * 0.5, 0, TAU);
          ctx.fill();
        }
        ctx.restore();
      }

      ctx.globalAlpha = 1;
      if (particles.length > 0 || rings.length > 0) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      const now = performance.now();
      const x = event.clientX;
      const y = event.clientY;

      if (aura) {
        aura.style.transform = `translate3d(${x}px, ${y}px, 0)`;
        aura.classList.add("is-visible");
      }

      if (!pointer.inside) {
        pointer.inside = true;
        pointer.x = x;
        pointer.y = y;
        pointer.lastMove = now;
        return;
      }

      const dx = x - pointer.x;
      const dy = y - pointer.y;
      const speed = Math.hypot(dx, dy);
      pointer.x = x;
      pointer.y = y;
      pointer.lastMove = now;

      const source = event.target instanceof Element ? event.target : null;
      const target =
        source?.closest(
          "a, button, [role='button'], [role='tab'], summary, label, select, input, textarea, [contenteditable='true']"
        ) ??
        (source && source.tagName.startsWith("ANIME-") ? source : null);
      if (target !== pointer.hovered) {
        pointer.hovered = target;
        aura?.classList.toggle("is-hot", Boolean(target));
        if (target) hoverSparkle(x, y);
      }

      if (speed > 0.8 && now - pointer.lastSpawn > 16) {
        emitTrail(x, y, dx, dy, speed);
        pointer.lastSpawn = now;
        wake();
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch" || event.button !== 0) return;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.inside = true;
      aura?.classList.add("is-pressed");
      burst(event.clientX, event.clientY);
    };

    const onPointerUp = () => {
      aura?.classList.remove("is-pressed");
    };

    const onPointerLeave = (event: PointerEvent) => {
      if (event.relatedTarget === null) {
        pointer.inside = false;
        pointer.hovered = null;
        aura?.classList.remove("is-visible", "is-hot", "is-pressed");
      }
    };

    const onBlur = () => {
      pointer.inside = false;
      pointer.hovered = null;
      aura?.classList.remove("is-visible", "is-hot", "is-pressed");
    };

    // A slow twinkle when the pointer rests, so the cursor still feels alive.
    const idleTwinkle = window.setInterval(() => {
      if (!pointer.inside || document.hidden || particles.length > 6) return;
      if (performance.now() - pointer.lastMove < 1100) return;
      addParticle(
        makeParticle(
          pointer.x + rand(-15, 15),
          pointer.y + rand(-15, 15),
          rand(-5, 5),
          rand(-13, -3),
          rand(0.9, 1.4),
          rand(1.4, 2.8)
        )
      );
      wake();
    }, 3000);

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    window.addEventListener("pointercancel", onPointerUp, { passive: true });
    window.addEventListener("pointerout", onPointerLeave, { passive: true });
    window.addEventListener("blur", onBlur);

    return () => {
      cancelAnimationFrame(raf);
      window.clearInterval(idleTwinkle);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("pointerout", onPointerLeave);
      window.removeEventListener("blur", onBlur);
      ctx.clearRect(0, 0, width, height);
    };
  }, []);

  return (
    <>
      <span ref={auraRef} className="anime-cursor-aura" aria-hidden="true" />
      <canvas ref={canvasRef} className="anime-cursor-trail" aria-hidden="true" />
    </>
  );
}
