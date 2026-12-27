"use client";

import Link from "next/link";
import { useState } from "react";
import { ORBITAL_MENU_DISHES } from "@/data/menu";
import { openChat } from "@/lib/chat-constants";

/**
 * Faithful adaptation of MotionSites.ai "Tagine" (kitchen-menu):
 * - Warm alabaster/parchment floating editorial card (#f3ede3) inside a dark restaurant frame
 * - 3-position curved orbital plate arc (prev peeking top-left, huge active center with shadow, next peeking top-right)
 * - Two-tier hero dish typography: italic editorial serif top word + massive ultra-condensed uppercase bottom word with per-letter sweep
 * - Right frosted-glass Overview / Ingredients card with amber rating badge & interactive likes
 * - Bottom-right 5-dish circular thumbnail pill carousel (< | 5 dishes | >)
 */
export default function KitchenMenuShowcase() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [cardTab, setCardTab] = useState<"overview" | "ingredients">("overview");
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [animKey, setAnimKey] = useState(0);

  const total = ORBITAL_MENU_DISHES.length;
  const activeDish = ORBITAL_MENU_DISHES[activeIdx];
  const prevIdx = (activeIdx - 1 + total) % total;
  const nextIdx = (activeIdx + 1) % total;
  const prevDish = ORBITAL_MENU_DISHES[prevIdx];
  const nextDish = ORBITAL_MENU_DISHES[nextIdx];

  const selectDish = (idx: number) => {
    setActiveIdx((idx + total) % total);
    setAnimKey((k) => k + 1);
  };

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="carta-dinamica"
      className="relative overflow-hidden border-t border-[#efe3cf]/10 bg-[#17110e] py-20 sm:py-28"
      style={{
        backgroundImage:
          "radial-gradient(65% 55% at 20% 10%, rgba(185,128,58,0.18), transparent 65%), radial-gradient(50% 60% at 88% 90%, rgba(107,26,44,0.28), transparent 65%)",
      }}
    >
      <div className="wrap">
        {/* Section Intro */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e09a43]">
              Selección Dinámica de la Carta · 5 Imperdibles
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium text-[#efe3cf]">
              Del fuego directo a tu mesa.
            </h2>
          </div>
          <Link
            href="/carta/"
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-[#efe3cf]/30 bg-[#0c0b0b]/60 px-5 py-2.5 text-xs font-semibold text-[#efe3cf] hover:border-[#b9803a] hover:text-[#e09a43] transition-colors"
          >
            Ver carta completa con precios →
          </Link>
        </div>

        {/* Tagine / Kitchen-Menu Floating Warm Parchment Canvas */}
        <div className="relative overflow-hidden rounded-[2.25rem] border border-[#dfd2be]/60 bg-[#f3ede3] text-[#1e1b18] shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
          {/* Subtle warm sunlight diagonal wash */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(125deg, rgba(255,252,245,0.85) 0%, rgba(243,237,227,0.5) 45%, rgba(232,219,200,0.55) 100%)",
            }}
          />

          {/* 3-Position Curved Orbital Dish Arc (Top of canvas) */}
          <div className="relative z-10 h-[288px] sm:h-[348px] lg:h-[392px] w-full overflow-hidden">
            {/* Previous Dish peeking top-left */}
            <button
              type="button"
              onClick={() => selectDish(prevIdx)}
              aria-label={`Plato anterior: ${prevDish.fullName}`}
              className="group absolute -left-16 sm:-left-12 -top-12 sm:-top-10 h-36 w-36 sm:h-48 sm:w-48 lg:h-56 lg:w-56 rounded-full border-4 border-[#fffaf2] bg-[#211815] shadow-xl transition-all duration-500 hover:scale-105 cursor-pointer overflow-hidden opacity-85 hover:opacity-100"
            >
              <img
                src={prevDish.image}
                alt={prevDish.imageAlt}
                width={320}
                height={320}
                className="h-full w-full object-cover"
              />
            </button>

            {/* Next Dish peeking top-right */}
            <button
              type="button"
              onClick={() => selectDish(nextIdx)}
              aria-label={`Siguiente plato: ${nextDish.fullName}`}
              className="group absolute -right-16 sm:-right-12 -top-12 sm:-top-10 h-36 w-36 sm:h-48 sm:w-48 lg:h-56 lg:w-56 rounded-full border-4 border-[#fffaf2] bg-[#211815] shadow-xl transition-all duration-500 hover:scale-105 cursor-pointer overflow-hidden opacity-85 hover:opacity-100"
            >
              <img
                src={nextDish.image}
                alt={nextDish.imageAlt}
                width={320}
                height={320}
                className="h-full w-full object-cover"
              />
            </button>

            {/* Center Hero Overhead Plate with realistic contact shadow */}
            <div className="absolute left-1/2 top-5 sm:top-6 -translate-x-1/2 flex flex-col items-center">
              <div
                key={`plate-${animKey}`}
                className="relative h-52 w-52 sm:h-68 sm:w-68 lg:h-76 lg:w-76 rounded-full border-[7px] border-[#fffaf3] bg-[#1e1714] shadow-[0_26px_45px_rgba(30,22,16,0.34),0_8px_16px_rgba(30,22,16,0.2)] overflow-hidden transition-all duration-500 animate-[fadeIn_0.45s_ease-out]"
              >
                <img
                  src={activeDish.image}
                  alt={activeDish.imageAlt}
                  width={560}
                  height={560}
                  className="h-full w-full object-cover scale-[1.04]"
                />
                {/* Subtle ceramic rim highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-inset ring-[#6b1a2c]/25"
                />
              </div>
              <span className="mt-2 rounded-full bg-[#6b1a2c] px-3.5 py-1 font-mono text-xs font-bold text-[#efe3cf] shadow-md">
                {activeDish.price} · {activeDish.weight}
              </span>
            </div>

            {/* Far-left 5-step vertical progress rail (positioned cleanly below left orbital plate) */}
            <div className="hidden sm:flex absolute left-6 bottom-6 flex-col gap-2">
              {ORBITAL_MENU_DISHES.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => selectDish(i)}
                  aria-label={d.fullName}
                  className={`w-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    i === activeIdx ? "h-8 bg-[#6b1a2c]" : "h-2.5 bg-[#1e1b18]/20 hover:bg-[#1e1b18]/45"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Lower Editorial Grid: Left Two-Tier Typography + Right Glass Overview/Ingredients Card */}
          <div className="relative z-10 grid gap-8 px-6 pb-8 pt-2 sm:px-10 sm:pb-10 lg:grid-cols-12 lg:items-end">
            {/* Left Metadata + Two-Tier Giant Title with Per-Letter Sweep */}
            <div className="lg:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#6b1a2c]">
                <span className="rounded-full bg-[#6b1a2c]/10 px-3 py-1 font-mono">
                  {activeDish.rankLabel}
                </span>
                <button
                  type="button"
                  onClick={() => openChat(activeDish.aiPrompt)}
                  className="underline decoration-[#6b1a2c]/40 underline-offset-4 hover:text-[#1e1b18] cursor-pointer"
                >
                  ✨ Consultar maridaje a la IA
                </button>
                <Link
                  href="/carta/"
                  className="underline decoration-[#1e1b18]/30 underline-offset-4 text-[#4c423a] hover:text-[#1e1b18]"
                >
                  Ver toda la carta
                </Link>
              </div>

              {/* Signature Tagine Two-Tier Title */}
              <div key={`title-${animKey}`} className="pt-1 select-none">
                <p className="font-editorial italic text-3xl sm:text-5xl text-[#2d2621] leading-none">
                  {activeDish.serifWord}
                </p>
                <h3 className="font-condensed text-6xl sm:text-7xl lg:text-[92px] font-bold uppercase tracking-[-0.02em] leading-[0.88] text-[#1e1b18]">
                  {activeDish.boldWord.split("").map((ch, idx) => (
                    <span
                      key={`${activeDish.id}-${idx}`}
                      className="tagine-letter"
                      style={{ animationDelay: `${idx * 42}ms` }}
                    >
                      {ch}
                    </span>
                  ))}
                </h3>
              </div>

              <p className="text-xs sm:text-sm font-medium text-[#5e534a]">
                {activeDish.fullName} · {activeDish.category}
              </p>
            </div>

            {/* Right Floating Frosted-Glass Overview / Ingredients Card */}
            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-white/80 bg-[#fffaf2]/80 p-5 sm:p-6 shadow-[0_14px_35px_rgba(30,22,16,0.09)] backdrop-blur-md">
                <div className="flex items-center justify-between border-b border-[#1e1b18]/10 pb-3">
                  <div className="flex gap-4 text-xs font-bold">
                    <button
                      type="button"
                      onClick={() => setCardTab("overview")}
                      className={`pb-1 transition-colors cursor-pointer ${
                        cardTab === "overview"
                          ? "border-b-2 border-[#6b1a2c] text-[#1e1b18]"
                          : "text-[#7a6f66] hover:text-[#1e1b18]"
                      }`}
                    >
                      Descripción
                    </button>
                    <button
                      type="button"
                      onClick={() => setCardTab("ingredients")}
                      className={`pb-1 transition-colors cursor-pointer ${
                        cardTab === "ingredients"
                          ? "border-b-2 border-[#6b1a2c] text-[#1e1b18]"
                          : "text-[#7a6f66] hover:text-[#1e1b18]"
                      }`}
                    >
                      Origen y Detalles
                    </button>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-xl bg-[#e89b48] px-2.5 py-1 font-mono text-xs font-black text-[#1e1b18]">
                    ★ {activeDish.rating}
                  </span>
                </div>

                <div className="mt-4">
                  <p className="text-xs font-bold text-[#6b1a2c]">{activeDish.chefNote}</p>
                  {cardTab === "overview" ? (
                    <p className="mt-2 text-sm leading-relaxed text-[#3a332d]">
                      {activeDish.overview}
                    </p>
                  ) : (
                    <ul className="mt-2.5 space-y-1.5 text-xs text-[#3a332d]">
                      {activeDish.ingredients.map((ing) => (
                        <li key={ing} className="flex items-start gap-2">
                          <span className="text-[#6b1a2c] font-bold">•</span>
                          <span>{ing}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[#1e1b18]/10">
                  <button
                    type="button"
                    onClick={() => toggleLike(activeDish.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      likedIds[activeDish.id]
                        ? "border-[#6b1a2c] bg-[#6b1a2c] text-[#efe3cf]"
                        : "border-[#1e1b18]/15 bg-white text-[#1e1b18] hover:border-[#6b1a2c]"
                    }`}
                  >
                    <span>♥</span>
                    <span>{activeDish.likes + (likedIds[activeDish.id] ? 1 : 0)} favoritos</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openChat(activeDish.aiPrompt)}
                    className="rounded-full bg-[#1e1b18] px-4 py-1.5 text-xs font-bold text-[#efe3cf] hover:bg-[#6b1a2c] transition-colors cursor-pointer"
                  >
                    Pedir recomendación IA
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Bar: 5-Dish Circular Thumbnail Pill Carousel */}
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-[#1e1b18]/10 bg-[#ebe2d4]/60 px-6 py-4 sm:px-10">
            <div className="flex items-center gap-2 text-xs text-[#5e534a]">
              <span className="font-mono font-bold text-[#6b1a2c]">
                0{activeIdx + 1} / 0{total}
              </span>
              <span>· Explora 5 cortes y platos insignia</span>
            </div>

            <div className="inline-flex items-center gap-2 sm:gap-3 rounded-full border border-white/80 bg-white/90 px-3 py-2 shadow-sm">
              <button
                type="button"
                onClick={() => selectDish(activeIdx - 1)}
                aria-label="Plato anterior"
                className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-[#1e1b18] hover:bg-[#f3ede3] cursor-pointer"
              >
                ‹
              </button>

              <div className="flex items-center gap-2 sm:gap-3">
                {ORBITAL_MENU_DISHES.map((dish, idx) => {
                  const isCurrent = idx === activeIdx;
                  return (
                    <button
                      key={dish.id}
                      type="button"
                      onClick={() => selectDish(idx)}
                      className="group flex flex-col items-center gap-1 cursor-pointer"
                    >
                      <span
                        className={`block h-10 w-10 sm:h-11 sm:w-11 overflow-hidden rounded-full border-2 transition-transform duration-200 ${
                          isCurrent
                            ? "border-[#6b1a2c] scale-110 shadow-md"
                            : "border-transparent opacity-70 group-hover:opacity-100"
                        }`}
                      >
                        <img
                          src={dish.image}
                          alt={dish.thumbLabel}
                          width={64}
                          height={64}
                          loading="lazy"
                          className="h-full w-full object-cover"
                        />
                      </span>
                      <span
                        className={`hidden md:block text-[10px] font-semibold ${
                          isCurrent ? "text-[#6b1a2c]" : "text-[#7a6f66]"
                        }`}
                      >
                        {dish.thumbLabel}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => selectDish(activeIdx + 1)}
                aria-label="Siguiente plato"
                className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-[#1e1b18] hover:bg-[#f3ede3] cursor-pointer"
              >
                ›
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
