"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { HERO_SKILLET_SLIDES } from "@/data/menu";
import { RESTAURANT } from "@/lib/site";
import { emitGrillFlare, openChat } from "@/lib/chat-constants";
import {
  playGrillFlareUp,
  setGrillAmbientScale,
  startGrillAmbient,
  stopGrillAmbient,
} from "@/lib/grill-fire-sound";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
  kind: "flame" | "ember" | "steam";
  hue: number;
}

export default function HeroSkilletSeoul() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string>(HERO_SKILLET_SLIDES[0].options[1]);
  const [hasClickedFire, setHasClickedFire] = useState(false);
  const [tabUnderline, setTabUnderline] = useState<{ left: number; width: number }>({
    left: 0,
    width: 140,
  });

  const sectionRef = useRef<HTMLElement | null>(null);
  const fireSoundOnRef = useRef(false);
  const comboCountRef = useRef(0);
  const comboResetTimerRef = useRef<number | null>(null);
  const tabsContainerRef = useRef<HTMLDivElement | null>(null);
  const tabBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const skilletWrapRef = useRef<HTMLDivElement | null>(null);
  const dishImgRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstTriggerRef = useRef<(() => void) | null>(null);

  const slide = HERO_SKILLET_SLIDES[activeIdx];

  // Update sliding gold underline position (Seoul Street exact feel)
  useEffect(() => {
    const updateLine = () => {
      const container = tabsContainerRef.current;
      const btn = tabBtnRefs.current[activeIdx];
      if (!container || !btn) return;
      const cRect = container.getBoundingClientRect();
      const bRect = btn.getBoundingClientRect();
      setTabUnderline({
        left: bRect.left - cRect.left,
        width: bRect.width,
      });
    };
    updateLine();
    window.addEventListener("resize", updateLine);
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateLine).catch(() => {});
    }
    return () => window.removeEventListener("resize", updateLine);
  }, [activeIdx]);

  // 60fps HTML5 Canvas: Dramatic Seoul-style flame burst + rising embers + continuous steam
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 560;
      const h = canvas.clientHeight || 560;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const spawnBurst = () => {
      const w = canvas.clientWidth || 560;
      const h = canvas.clientHeight || 560;
      const cx = w * 0.5;
      const cy = h * 0.56;
      const rx = w * 0.31;

      // Intense flame tongues erupting around the cast-iron skillet rim
      for (let i = 0; i < 42; i++) {
        const angle = (Math.PI * 2 * i) / 42 + (Math.random() - 0.5) * 0.3;
        const r = rx * (0.65 + Math.random() * 0.45);
        particles.push({
          x: cx + Math.cos(angle) * r,
          y: cy + Math.sin(angle) * (r * 0.52),
          vx: Math.cos(angle) * (0.9 + Math.random() * 2.1),
          vy: -(2.6 + Math.random() * 4.4),
          size: 28 + Math.random() * 44,
          alpha: 0.72 + Math.random() * 0.28,
          life: 0,
          maxLife: 28 + Math.random() * 28,
          kind: "flame",
          hue: 16 + Math.random() * 24,
        });
      }

      // Glowing sparks shooting upward
      for (let i = 0; i < 36; i++) {
        const angle = Math.random() * Math.PI * 2;
        const r = rx * (0.3 + Math.random() * 0.85);
        particles.push({
          x: cx + Math.cos(angle) * r,
          y: cy + Math.sin(angle) * (r * 0.45),
          vx: (Math.random() - 0.5) * 3.4,
          vy: -(2.2 + Math.random() * 4.8),
          size: 1.8 + Math.random() * 2.8,
          alpha: 1,
          life: 0,
          maxLife: 45 + Math.random() * 55,
          kind: "ember",
          hue: 28 + Math.random() * 22,
        });
      }
    };

    burstTriggerRef.current = spawnBurst;
    spawnBurst();

    let tick = 0;
    const loop = () => {
      tick++;
      const w = canvas.clientWidth || 560;
      const h = canvas.clientHeight || 560;
      ctx.clearRect(0, 0, w, h);

      // Continuous subtle steam & occasional ember from sizzling skillet
      if (tick % 8 === 0 && particles.length < 95) {
        particles.push({
          x: w * (0.36 + Math.random() * 0.28),
          y: h * (0.48 + Math.random() * 0.1),
          vx: (Math.random() - 0.4) * 0.35,
          vy: -(0.65 + Math.random() * 0.75),
          size: 24 + Math.random() * 34,
          alpha: 0.16,
          life: 0,
          maxLife: 90 + Math.random() * 60,
          kind: "steam",
          hue: 35,
        });
      }
      if (tick % 16 === 0 && particles.length < 95) {
        particles.push({
          x: w * (0.28 + Math.random() * 0.44),
          y: h * (0.52 + Math.random() * 0.12),
          vx: (Math.random() - 0.5) * 0.8,
          vy: -(1.2 + Math.random() * 1.5),
          size: 1.5 + Math.random() * 2,
          alpha: 0.85,
          life: 0,
          maxLife: 55 + Math.random() * 40,
          kind: "ember",
          hue: 30 + Math.random() * 18,
        });
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }
        const progress = p.life / p.maxLife;
        p.x += p.vx;
        p.y += p.vy;

        if (p.kind === "flame") {
          p.vx *= 0.96;
          p.vy *= 0.97;
          const r = p.size * (1 - progress * 0.35);
          const a = p.alpha * (1 - progress) * (1 - progress * 0.5);
          const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, r);
          grad.addColorStop(0, `hsla(${p.hue + 18}, 100%, 72%, ${a})`);
          grad.addColorStop(0.45, `hsla(${p.hue}, 96%, 52%, ${a * 0.78})`);
          grad.addColorStop(1, `hsla(${p.hue - 10}, 90%, 30%, 0)`);
          ctx.globalCompositeOperation = "lighter";
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === "ember") {
          p.vx += (Math.random() - 0.5) * 0.12;
          const a = p.alpha * (1 - progress);
          ctx.globalCompositeOperation = "lighter";
          ctx.fillStyle = `hsla(${p.hue}, 100%, 66%, ${a})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // wispy rising steam
          const r = p.size * (1 + progress * 0.9);
          const a = p.alpha * Math.sin(progress * Math.PI);
          const grad = ctx.createRadialGradient(p.x, p.y, 2, p.x, p.y, r);
          grad.addColorStop(0, `rgba(239, 227, 207, ${a})`);
          grad.addColorStop(1, "rgba(239, 227, 207, 0)");
          ctx.globalCompositeOperation = "source-over";
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalCompositeOperation = "source-over";
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  // GSAP Seoul-style skillet drop + fire burst + glide + staggered copy reveal on tab switch
  useEffect(() => {
    setSelectedOption(HERO_SKILLET_SLIDES[activeIdx].options[0]);
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const tl = gsap.timeline();
    if (dishImgRef.current && skilletWrapRef.current) {
      tl.fromTo(
        dishImgRef.current,
        { y: -48, scale: 0.84, opacity: 0, rotate: -9 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          rotate: 0,
          duration: 0.58,
          ease: "power3.out",
          onStart: () => {
            if (burstTriggerRef.current) burstTriggerRef.current();
          },
        },
        0
      );
      tl.fromTo(
        skilletWrapRef.current,
        { x: -18, scale: 0.94, rotate: -3 },
        { x: 0, scale: 1, rotate: 0, duration: 0.85, ease: "power3.out" },
        0.06
      );
    }

    if (copyRef.current) {
      const children = Array.from(copyRef.current.children);
      tl.fromTo(
        children,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.42,
          stagger: 0.055,
          ease: "power2.out",
        },
        0.18
      );
    }

    return () => {
      tl.kill();
    };
  }, [activeIdx]);

  // Smoothly fade ambient grill fire out when scrolling past Hero, and clean up on unmount
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return () => stopGrillAmbient();
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const ratio = entry.intersectionRatio;
        setGrillAmbientScale(ratio < 0.15 ? 0 : Math.min(1, ratio * 1.25));
      },
      { threshold: [0, 0.15, 0.35, 0.6, 0.85] }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (comboResetTimerRef.current) window.clearTimeout(comboResetTimerRef.current);
      stopGrillAmbient();
    };
  }, []);

  const handleActivateFire = () => {
    if (burstTriggerRef.current) burstTriggerRef.current();
    comboCountRef.current = Math.min(4, comboCountRef.current + 1);
    if (comboResetTimerRef.current) window.clearTimeout(comboResetTimerRef.current);
    comboResetTimerRef.current = window.setTimeout(() => {
      comboCountRef.current = 0;
    }, 5000);

    fireSoundOnRef.current = true;
    setHasClickedFire(true);
    startGrillAmbient();
    playGrillFlareUp(true, 1 + (comboCountRef.current - 1) * 0.08);
    emitGrillFlare();
  };

  const handleReserveWithCut = () => {
    const msg = `¡Hola 20sobre20! Quiero reservar mesa para disfrutar el ${slide.titleLine1} ${slide.titleLine2} (${selectedOption}) 🍽️🔥`;
    window.open(
      `https://api.whatsapp.com/send?phone=${RESTAURANT.whatsappNumber}&text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      ref={sectionRef}
      className="v20-wood-surface relative min-h-[min(calc(100vh-74px),860px)] flex flex-col justify-between overflow-hidden text-[#f6ecdc]"
    >
      {/* Warm steakhouse wood table amber spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(62% 66% at 74% 34%, rgba(224, 154, 67, 0.24), rgba(92, 54, 32, 0.22) 45%, transparent 74%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28"
        style={{
          background: "linear-gradient(180deg, rgba(32,19,12,0.72) 0%, rgba(32,19,12,0) 100%)",
        }}
      />

      {/* Centered Seoul Street Category Tabs with sliding gold underline */}
      <div className="wrap relative z-20 pt-4 sm:pt-7">
        <div className="flex justify-center">
          <div
            ref={tabsContainerRef}
            role="tablist"
            aria-label="Cortes de la sartén 20sobre20"
            className="relative inline-flex flex-wrap items-center justify-center gap-4 sm:gap-9 pb-3"
          >
            {HERO_SKILLET_SLIDES.map((s, idx) => (
              <div key={s.id} className="inline-flex items-center gap-4 sm:gap-9">
                {idx > 0 && (
                  <span aria-hidden="true" className="hidden sm:block h-4 w-[1px] bg-[#efe3cf]/35" />
                )}
                <button
                  ref={(el) => {
                    tabBtnRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={activeIdx === idx}
                  onClick={() => {
                    setActiveIdx(idx);
                    if (fireSoundOnRef.current) playGrillFlareUp(true);
                  }}
                  className={`font-caps text-[11px] sm:text-[13px] font-semibold uppercase tracking-[0.16em] py-1 transition-colors duration-300 cursor-pointer ${
                    activeIdx === idx ? "text-[#efe3cf]" : "text-[#958a80] hover:text-[#efe3cf]/85"
                  }`}
                >
                  {s.tabLabel}
                </button>
              </div>
            ))}
            <span
              aria-hidden="true"
              className="hidden sm:block absolute bottom-0 h-[2px] bg-[#b9803a] transition-all duration-500"
              style={{
                left: 0,
                width: `${tabUnderline.width}px`,
                transform: `translateX(${tabUnderline.left}px)`,
                transitionTimingFunction: "cubic-bezier(.65,0,.35,1)",
              }}
            />
          </div>
        </div>
      </div>

      {/* Main Split Stage: Mobile shows Skillet FIRST above the fold; Desktop keeps Left Copy + Right Skillet */}
      <div className="wrap relative z-10 grid items-center gap-6 py-4 sm:py-10 lg:grid-cols-12 lg:gap-10 lg:py-14">
        {/* Left Copy Block (order-2 on mobile, order-1 on desktop) */}
        <div ref={copyRef} className="order-2 lg:order-1 lg:col-span-5 space-y-3.5 sm:space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#e09a43]/40 bg-[#3a2317]/85 px-3.5 py-1.5 text-[11px] font-semibold text-[#f3b969]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#e09a43]" />
            <span>{slide.badge} · Punta Hermosa</span>
          </div>

          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[74px] font-medium leading-[1.01] tracking-[-0.01em] text-[#f6ecdc]">
            {slide.titleLine1}
            <br />
            {slide.titleLine2}
          </h1>

          <p className="max-w-md text-sm sm:text-base leading-relaxed text-[#d4c2ae]">
            {slide.description}
          </p>

          <p className="text-xs sm:text-sm font-medium text-[#cbb8a3]">{slide.weight}</p>

          <div className="flex items-baseline gap-4 pt-0.5">
            <span className="font-editorial text-3xl sm:text-5xl font-medium text-[#f6ecdc]">
              {slide.price}
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#e09a43]">
              ★ {RESTAURANT.rating} ({RESTAURANT.reviewCount} reseñas)
            </span>
          </div>

          {/* Seoul-style joined option pills */}
          <div className="pt-1">
            <span className="block mb-2 font-caps text-[10px] uppercase tracking-[0.16em] text-[#cbb8a3]">
              {slide.optionsLabel}
            </span>
            <div className="inline-flex overflow-hidden rounded-[10px] border border-[#f6ecdc]/30 bg-[#23150e]/80">
              {slide.options.map((opt, oIdx) => {
                const isSel = selectedOption === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setSelectedOption(opt);
                      if (burstTriggerRef.current) burstTriggerRef.current();
                      if (fireSoundOnRef.current) playGrillFlareUp(true);
                    }}
                    className={`px-3.5 sm:px-5 py-2.5 text-xs sm:text-sm transition-colors duration-200 cursor-pointer ${
                      oIdx > 0 ? "border-l border-[#efe3cf]/25" : ""
                    } ${
                      isSel
                        ? "bg-[#8a6a3c] text-[#f6ecdc] font-semibold"
                        : "text-[#efe3cf]/85 hover:bg-[#efe3cf]/8"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Primary & AI CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            <button
              type="button"
              onClick={handleReserveWithCut}
              className="rounded-[12px] bg-[#efe3cf] px-6 sm:px-8 py-3.5 font-editorial text-sm sm:text-base font-semibold text-[#16120f] shadow-lg transition-transform duration-200 hover:bg-white active:scale-[0.97] cursor-pointer"
            >
              Reservar por WhatsApp
            </button>
            <button
              type="button"
              onClick={() => openChat(slide.aiPrompt)}
              className="rounded-[12px] border border-[#efe3cf]/35 bg-[#16120f]/75 px-5 py-3.5 text-xs sm:text-sm font-semibold text-[#efe3cf] hover:border-[#b9803a] hover:text-[#e09a43] transition-colors cursor-pointer"
            >
              ✨ Preguntar al Parrillero IA
            </button>
          </div>
        </div>

        {/* Right Stage: Sizzling Cast-Iron Skillet (order-1 on mobile so the fire show is immediately above the fold) */}
        <div className="order-1 lg:order-2 relative lg:col-span-7 flex items-center justify-center">
          <div className="relative w-full max-w-[310px] sm:max-w-[440px] lg:max-w-[560px] aspect-square flex items-center justify-center">
            {/* Ambient bed of live glowing embers under the skillet */}
            <div
              aria-hidden="true"
              className="v20-ember-glow pointer-events-none absolute inset-[12%] rounded-full"
              style={{
                background:
                  "radial-gradient(circle, rgba(224,116,38,0.45) 0%, rgba(168,52,24,0.22) 48%, transparent 72%)",
                filter: "blur(24px)",
              }}
            />

            {/* Cast-Iron Skillet Assembly */}
            <div
              ref={skilletWrapRef}
              className="v20-skillet-float relative w-[82%] h-[82%] flex items-center justify-center"
            >
              {/* Cast-Iron Handle protruding top-right (just like Seoul Chicken skillet!) */}
              <div
                aria-hidden="true"
                className="absolute -right-[14%] top-[12%] h-[13%] w-[34%] -rotate-[28deg] rounded-r-full border border-[#efe3cf]/15 shadow-2xl"
                style={{
                  background:
                    "linear-gradient(180deg, #2d2926 0%, #151311 50%, #090807 100%)",
                }}
              >
                <div className="absolute right-4 top-1/2 -translate-y-1/2 h-3.5 w-7 rounded-full bg-[#0c0b0b] border border-[#efe3cf]/12" />
              </div>

              {/* Helper Loop Handle on left rim */}
              <div
                aria-hidden="true"
                className="absolute -left-[5%] bottom-[26%] h-[16%] w-[9%] rotate-[22deg] rounded-l-full border-[5px] border-[#262220] bg-[#0c0b0b] shadow-xl"
              />

              {/* Outer Cast-Iron Skillet Rim (Heavy textured dark iron ring) */}
              <div
                className="relative w-full h-full rounded-full p-[4.5%] shadow-[0_32px_70px_rgba(0,0,0,0.9),0_0_55px_rgba(185,128,58,0.22)]"
                style={{
                  background:
                    "conic-gradient(from 130deg, #332e2b, #141210 25%, #2b2623 52%, #0e0d0c 78%, #332e2b)",
                }}
              >
                {/* Inner Beveled Rim */}
                <div className="relative w-full h-full rounded-full p-[3%] bg-[#0e0c0b] ring-1 ring-inset ring-[#efe3cf]/18 shadow-[inset_0_16px_32px_rgba(0,0,0,0.95)]">
                  {/* Real Sizzling 20sobre20 Cut Inside Skillet */}
                  <div
                    ref={dishImgRef}
                    className="relative w-full h-full overflow-hidden rounded-full bg-[#16110e]"
                  >
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      width={760}
                      height={760}
                      className={`h-full w-full object-cover contrast-[1.08] saturate-[1.08] ${
                        slide.imagePositionClass || "scale-[1.08] object-center"
                      }`}
                    />
                    {/* Warm ember rim reflection inside the pan */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 rounded-full"
                      style={{
                        boxShadow:
                          "inset 0 0 42px rgba(12, 11, 11, 0.72), inset 0 -18px 34px rgba(210, 92, 28, 0.25)",
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 60fps Canvas Flame Burst + Embers + Wispy Steam Overlay */}
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full z-20"
            />

            {/* Single Pulsing "Avivar fuego" Trigger (beats like fire until 1st click, centered on mobile away from ChatWidget) */}
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:bottom-3 lg:right-3 z-30">
              <button
                type="button"
                onClick={handleActivateFire}
                data-fire-pulsing={!hasClickedFire ? "true" : "false"}
                aria-label="Avivar el fuego de la sartén"
                className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 font-mono text-[11px] font-bold backdrop-blur-xs transition-all cursor-pointer ${
                  !hasClickedFire
                    ? "v20-fire-cta-pulse border-[#fb923c] bg-gradient-to-r from-[#7c1d12] via-[#b42c11] to-[#c2410c] text-[#fff7ed]"
                    : "border-[#e09a43]/75 bg-[#2a150b]/90 text-[#f6c478] hover:border-[#fb923c]"
                }`}
              >
                <span aria-hidden="true" className="text-sm leading-none">
                  🔥
                </span>
                <span>Avivar fuego</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Seoul Street bottom centered scroll chevron */}
      <div className="relative z-20 flex justify-center pb-6">
        <a
          href="#carta-interactiva"
          aria-label="Explorar la carta interactiva"
          className="inline-flex flex-col items-center gap-1 text-[#efe3cf]/70 hover:text-[#b9803a] transition-colors"
        >
          <span className="font-caps text-[10px] uppercase tracking-[0.2em]">Descubrir</span>
          <svg viewBox="0 0 34 20" className="h-4 w-7 stroke-current fill-none" strokeWidth="2">
            <path d="M2 2l15 15L32 2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </div>
    </section>
  );
}
