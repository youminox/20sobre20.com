"use client";

import { useEffect, useRef, useState } from "react";
import { GRILL_FLARE_EVENT } from "@/lib/chat-constants";

interface EdgeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  hue: number;
  kind: "flame" | "spark";
}

const HOLD_MS = 3000;
const TOTAL_MS = 5000;
const RAMP_MS = 220;

const MOBILE_THICKNESS = [16, 22, 28, 34];
const DESKTOP_THICKNESS = [24, 34, 44, 52];
const LEVEL_ALPHAS = [0.34, 0.48, 0.62, 0.74];

export default function ViewportFireFrame() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeLevel, setActiveLevel] = useState(0);

  const levelRef = useRef(0);
  const activatedAtRef = useRef(0);
  const rafIdRef = useRef(0);
  const particlesRef = useRef<EdgeParticle[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const spawnPerimeterParticle = (
      w: number,
      h: number,
      thickness: number,
      lvl: number,
      kind: "flame" | "spark"
    ) => {
      // Weighted perimeter distribution: bottom (40%), left (24%), right (24%), top (12%)
      const r = Math.random();
      let x = 0;
      let y = 0;
      let vx = 0;
      let vy = 0;

      if (r < 0.4) {
        // Bottom border
        x = Math.random() * w;
        y = h - Math.random() * (thickness * 0.45);
        vx = (Math.random() - 0.5) * 0.55;
        vy = -(0.65 + Math.random() * (0.9 + lvl * 0.28));
      } else if (r < 0.64) {
        // Left border
        x = Math.random() * (thickness * 0.4);
        y = h * (0.12 + Math.random() * 0.88);
        vx = 0.25 + Math.random() * 0.5;
        vy = -(0.7 + Math.random() * (0.85 + lvl * 0.25));
      } else if (r < 0.88) {
        // Right border
        x = w - Math.random() * (thickness * 0.4);
        y = h * (0.12 + Math.random() * 0.88);
        vx = -(0.25 + Math.random() * 0.5);
        vy = -(0.7 + Math.random() * (0.85 + lvl * 0.25));
      } else {
        // Top border
        x = Math.random() * w;
        y = Math.random() * (thickness * 0.35);
        vx = (Math.random() - 0.5) * 0.55;
        vy = 0.25 + Math.random() * 0.45;
      }

      const isFlame = kind === "flame";
      particlesRef.current.push({
        x,
        y,
        vx,
        vy,
        size: isFlame
          ? thickness * (0.52 + Math.random() * 0.62)
          : 1.3 + Math.random() * (1.7 + lvl * 0.3),
        alpha: isFlame ? 0.22 + lvl * 0.055 : 0.72 + Math.random() * 0.28,
        life: 0,
        maxLife: isFlame ? 26 + Math.random() * 24 : 32 + Math.random() * 34,
        hue: isFlame ? 14 + Math.random() * 22 : 28 + Math.random() * 20,
        kind,
      });
    };

    const drawLoop = (now: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const elapsed = now - activatedAtRef.current;

      if (elapsed >= TOTAL_MS || levelRef.current <= 0) {
        ctx.clearRect(0, 0, w, h);
        particlesRef.current = [];
        levelRef.current = 0;
        rafIdRef.current = 0;
        setActiveLevel(0);
        return;
      }

      // Compute exact timing envelope: 0–220ms ramp, 220–3000ms hold, 3000–5000ms smooth fade to 0
      let envelope = 1;
      if (elapsed < RAMP_MS) {
        envelope = elapsed / RAMP_MS;
      } else if (elapsed > HOLD_MS) {
        const fadeT = Math.min(1, (elapsed - HOLD_MS) / (TOTAL_MS - HOLD_MS));
        envelope = Math.pow(1 - fadeT, 1.65);
      }

      const lvl = levelRef.current;
      const isMobile = w < 640;
      const baseThickness = isMobile ? MOBILE_THICKNESS[lvl - 1] : DESKTOP_THICKNESS[lvl - 1];
      const thickness = baseThickness * (0.68 + 0.32 * envelope);
      const breath = 0.9 + 0.1 * Math.sin(now * 0.0085) * Math.cos(now * 0.005);
      const glowAlpha = LEVEL_ALPHAS[lvl - 1] * envelope * breath;

      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "source-over";

      // 1. Soft 4-edge perimeter ember glow (center ~90% remains 100% untouched & crystal clear)
      const drawEdgeGradient = (
        x0: number,
        y0: number,
        x1: number,
        y1: number,
        rx: number,
        ry: number,
        rw: number,
        rh: number,
        weight: number
      ) => {
        const a = Math.min(0.88, glowAlpha * weight);
        const grad = ctx.createLinearGradient(x0, y0, x1, y1);
        grad.addColorStop(0, `rgba(218, 72, 16, ${a})`);
        grad.addColorStop(0.42, `rgba(226, 134, 42, ${a * 0.42})`);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(rx, ry, rw, rh);
      };

      const bottomT = thickness * 1.18;
      const sideT = thickness * 0.96;
      const topT = thickness * 0.78;

      // Bottom edge
      drawEdgeGradient(0, h, 0, h - bottomT, 0, h - bottomT, w, bottomT, 1.12);
      // Left edge
      drawEdgeGradient(0, 0, sideT, 0, 0, 0, sideT, h, 0.92);
      // Right edge
      drawEdgeGradient(w, 0, w - sideT, 0, w - sideT, 0, sideT, h, 0.92);
      // Top edge
      drawEdgeGradient(0, 0, 0, topT, 0, 0, w, topT, 0.74);

      // 2. Subtle organic licking flames & golden sparks strictly inside the thin perimeter band
      if (!prefersReduced) {
        const maxParticles = Math.min(110, 26 + lvl * 21);
        if (elapsed < HOLD_MS + 700 && particlesRef.current.length < maxParticles) {
          const spawns = Math.max(1, lvl);
          for (let s = 0; s < spawns; s++) {
            spawnPerimeterParticle(w, h, baseThickness, lvl, "flame");
          }
          if (Math.random() < 0.45 + lvl * 0.12) {
            spawnPerimeterParticle(w, h, baseThickness, lvl, "spark");
          }
        }

        ctx.globalCompositeOperation = "lighter";
        const list = particlesRef.current;
        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i];
          p.life++;
          if (p.life >= p.maxLife) {
            list.splice(i, 1);
            continue;
          }
          const progress = p.life / p.maxLife;
          p.x += p.vx;
          p.y += p.vy;

          if (p.kind === "flame") {
            p.vx += (Math.random() - 0.5) * 0.08;
            const r = Math.max(4, p.size * (1 - progress * 0.45));
            const a = p.alpha * (1 - progress) * envelope;
            if (a > 0.004) {
              const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, r);
              grad.addColorStop(0, `hsla(${p.hue + 18}, 100%, 68%, ${a})`);
              grad.addColorStop(0.5, `hsla(${p.hue}, 94%, 48%, ${a * 0.65})`);
              grad.addColorStop(1, `hsla(${p.hue - 10}, 90%, 24%, 0)`);
              ctx.fillStyle = grad;
              ctx.beginPath();
              ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
              ctx.fill();
            }
          } else {
            p.vx += (Math.random() - 0.5) * 0.12;
            const a = p.alpha * (1 - progress) * envelope;
            if (a > 0.01) {
              ctx.fillStyle = `hsla(${p.hue}, 100%, 72%, ${a})`;
              ctx.beginPath();
              ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
        ctx.globalCompositeOperation = "source-over";
      }

      rafIdRef.current = requestAnimationFrame(drawLoop);
    };

    const handleFlare = () => {
      const nextLevel = Math.min(4, levelRef.current + 1);
      levelRef.current = nextLevel;
      activatedAtRef.current = performance.now();
      setActiveLevel(nextLevel);

      if (!prefersReduced) {
        const w = window.innerWidth;
        const h = window.innerHeight;
        const t = w < 640 ? MOBILE_THICKNESS[nextLevel - 1] : DESKTOP_THICKNESS[nextLevel - 1];
        const burstCount = 10 + nextLevel * 4;
        for (let i = 0; i < burstCount; i++) {
          spawnPerimeterParticle(w, h, t, nextLevel, i % 3 === 0 ? "spark" : "flame");
        }
      }

      if (!rafIdRef.current) {
        rafIdRef.current = requestAnimationFrame(drawLoop);
      }
    };

    window.addEventListener(GRILL_FLARE_EVENT, handleFlare);
    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener(GRILL_FLARE_EVENT, handleFlare);
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = 0;
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-fire-level={activeLevel}
      className="pointer-events-none fixed inset-0 z-[48] h-[100dvh] w-screen"
      style={{ mixBlendMode: "screen" }}
    />
  );
}
