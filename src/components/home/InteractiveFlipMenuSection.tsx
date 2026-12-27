"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { MENU_SECTIONS, type MenuItem } from "@/data/menu";
import { RESTAURANT } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

interface SubGroup {
  id: string;
  label: string;
  items: MenuItem[];
}

interface MenuBeat {
  id: string;
  num: string;
  shortLabel: string;
  titleLine1: string;
  titleLine2: string;
  caption: string;
  bg: string;
  dark: boolean;
  eyebrowColor: string;
  cardEyebrow: string;
  cardEyebrowColor: string;
  cardTitle: string;
  cardAccent: string;
  aiPrompt: string;
  subGroups: SubGroup[];
  icon: (cls?: string) => ReactNode;
}

const getItems = (sectionId: string): MenuItem[] =>
  MENU_SECTIONS.find((s) => s.id === sectionId)?.items ?? [];

const MENU_BEATS: MenuBeat[] = [
  {
    id: "ganaderia-propia",
    num: "01",
    shortLabel: "Cortes Propios",
    titleLine1: "GANADERÍA",
    titleLine2: "PROPIA 21 DÍAS",
    caption:
      "Terneras Angus y Hereford criadas en nuestro establo desde 2015 con trazabilidad por lote y 21 días de maduración seca. Incluye papas amarillas o ensalada.",
    bg: "#f2ece4",
    dark: false,
    eyebrowColor: "#6b1a2c",
    cardEyebrow: "ORIGEN PROPIO · DRY-AGED 21 DÍAS",
    cardEyebrowColor: "#e09a43",
    cardTitle: "CORTES NACIONALES",
    cardAccent: "#9fd8bf",
    aiPrompt:
      "¿Qué diferencia hay entre Producción Exclusiva y Angus Reserva, y qué corte recomiendas para hoy?",
    subGroups: [
      { id: "produccion-exclusiva", label: "Producción Exclusiva", items: getItems("produccion-exclusiva") },
      { id: "angus-reserva", label: "Angus Reserva", items: getItems("angus-reserva") },
    ],
    icon: (cls = "w-5 h-5") => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3c.7 3.1 4.5 5 4.5 9.2A5.5 5.5 0 0 1 11 18a5 5 0 0 1-5-5c0-2.5 1.4-4.5 3-6 .2 1.7 1.1 2.7 2.2 3-.3-2.2.2-4.8.8-7Z"
        />
        <path strokeLinecap="round" d="M8 21h8" />
      </svg>
    ),
  },
  {
    id: "prime-wagyu",
    num: "02",
    shortLabel: "Wagyu & Prime",
    titleLine1: "USDA PRIME",
    titleLine2: "& WAGYU BMS 8-9",
    caption:
      "La carta gira hacia nuestra selección internacional de máximo marmoleo: Wagyu grado BMS 8-9 de textura mantecosa y cortes certificados USDA Prime.",
    bg: "#e6dff1",
    dark: false,
    eyebrowColor: "#5b4682",
    cardEyebrow: "CLASIFICACIÓN CERTIFICADA",
    cardEyebrowColor: "#ab9ac4",
    cardTitle: "PRIME & WAGYU",
    cardAccent: "#9fd8bf",
    aiPrompt:
      "Cuéntame sobre el Bife de Chorizo Wagyu BMS 8-9 y los cortes USDA Prime de la carta.",
    subGroups: [
      { id: "usda-prime-wagyu", label: "Prime & Wagyu", items: getItems("usda-prime-wagyu") },
    ],
    icon: (cls = "w-5 h-5") => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3l7 4v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V7l7-4Z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" d="m9.5 12 1.8 1.8 3.6-3.8" />
      </svg>
    ),
  },
  {
    id: "entradas-parrilla",
    num: "03",
    shortLabel: "Entradas",
    titleLine1: "ENTRADAS DE",
    titleLine2: "LA PARRILLA",
    caption:
      "Para abrir el fuego al centro de la mesa: pulpo a las brasas, carpaccio de ternera Angus, embutidos artesanales de la casa y vegetales de huerta.",
    bg: "#efe7db",
    dark: false,
    eyebrowColor: "#7a4b1e",
    cardEyebrow: "DEL FUEGO A LA MESA",
    cardEyebrowColor: "#e09a43",
    cardTitle: "ENTRADAS AL CARBÓN",
    cardAccent: "#9fd8bf",
    aiPrompt:
      "¿Qué entradas de la parrilla recomiendas pedir para compartir antes de los cortes principales?",
    subGroups: [
      { id: "entradas-parrilla", label: "Entradas", items: getItems("entradas-parrilla") },
    ],
    icon: (cls = "w-5 h-5") => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 11h16M6 11a6 6 0 0 0 12 0M9 17l-1.5 3.5M15 17l1.5 3.5M12 7V4m-3 3V5m6 2V5" />
      </svg>
    ),
  },
  {
    id: "platos-casa",
    num: "04",
    shortLabel: "Platos Casa",
    titleLine1: "PLATOS DE",
    titleLine2: "LA CASA",
    caption:
      "Recetas de autor con carne de nuestra propia ganadería: Ribeye sobre risotto cremoso de setas, costillar en cocción lenta con tacu tacu y lomo saltado al wok.",
    bg: "#dde8e2",
    dark: false,
    eyebrowColor: "#14503a",
    cardEyebrow: "COCINA 20SOBRE20",
    cardEyebrowColor: "#9fd8bf",
    cardTitle: "PLATOS DE AUTOR",
    cardAccent: "#9fd8bf",
    aiPrompt:
      "Recomiéndame entre el Ribeye con Risotto de Setas, el Costillar Angus 20sobre20 y el Pepper Steak.",
    subGroups: [
      { id: "platos-casa", label: "Platos de la Casa", items: getItems("platos-casa") },
    ],
    icon: (cls = "w-5 h-5") => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 17h16M5 17a7 7 0 0 1 14 0M12 10V7m-1.5 0h3" />
      </svg>
    ),
  },
  {
    id: "burgers-mas",
    num: "05",
    shortLabel: "Burgers & Más",
    titleLine1: "BURGERS ANGUS",
    titleLine2: "& MÁS ALLÁ",
    caption:
      "Hamburguesas elaboradas 100% con ternera Angus de crianza propia, además de salmón a la parrilla, pollo a las brasas y nuestro chaufa 20sobre20.",
    bg: "#ece4d8",
    dark: false,
    eyebrowColor: "#6b1a2c",
    cardEyebrow: "PARA TODOS EN LA MESA",
    cardEyebrowColor: "#e09a43",
    cardTitle: "BURGERS & BRASA",
    cardAccent: "#9fd8bf",
    aiPrompt:
      "Vamos en grupo con niños y alguien que no come carne roja, ¿qué hamburguesas o platos recomiendas?",
    subGroups: [
      { id: "otras-expresiones", label: "Burgers & Más", items: getItems("otras-expresiones") },
    ],
    icon: (cls = "w-5 h-5") => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 11a8 8 0 0 1 16 0H4Zm0 3h16M5 17h14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2Z"
        />
      </svg>
    ),
  },
  {
    id: "postres-bar",
    num: "06",
    shortLabel: "Postres & Bar",
    titleLine1: "POSTRES,",
    titleLine2: "EXTRAS & BAR",
    caption:
      "Cierra la experiencia en Punta Hermosa con postres artesanales al pisco y caramelo salado, acompañamientos clásicos, cervezas y bebidas naturales.",
    bg: "#120e0c",
    dark: true,
    eyebrowColor: "#e09a43",
    cardEyebrow: "EL CIERRE & MARIDAJE",
    cardEyebrowColor: "#e09a43",
    cardTitle: "DULCES, EXTRAS & BAR",
    cardAccent: "#9fd8bf",
    aiPrompt:
      "¿Qué postre y qué bebida o cerveza recomiendas para cerrar una cena de cortes Angus?",
    subGroups: [
      { id: "postres", label: "Postres", items: getItems("postres") },
      { id: "acompanamientos", label: "Guarniciones", items: getItems("acompanamientos") },
      { id: "bebidas", label: "Bebidas", items: getItems("bebidas") },
    ],
    icon: (cls = "w-5 h-5") => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 3h8l-1 6a3 3 0 0 1-6 0L8 3Zm4 9v8m-3 0h6"
        />
      </svg>
    ),
  },
];

interface FlipState {
  activeBeat: number;
  angle: number;
  frontBeat: number;
  backBeat: number;
}

export default function InteractiveFlipMenuSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const manualLockUntilRef = useRef<number>(0);

  const [flip, setFlip] = useState<FlipState>({
    activeBeat: 0,
    angle: 0,
    frontBeat: 0,
    backBeat: 1,
  });

  const [subTabByBeat, setSubTabByBeat] = useState<Record<string, number>>({});
  const [selectedItems, setSelectedItems] = useState<Record<string, MenuItem>>({});

  const selectBeat = useCallback((nextBeat: number) => {
    setFlip((prev) => {
      if (nextBeat === prev.activeBeat || nextBeat < 0 || nextBeat >= MENU_BEATS.length) {
        return prev;
      }
      const dir = nextBeat > prev.activeBeat ? 1 : -1;
      const nextAngle = prev.angle + dir * 180;
      const landsOnFront = Math.abs(Math.round(nextAngle / 180)) % 2 === 0;
      return {
        activeBeat: nextBeat,
        angle: nextAngle,
        frontBeat: landsOnFront ? nextBeat : prev.activeBeat,
        backBeat: landsOnFront ? prev.activeBeat : nextBeat,
      };
    });
  }, []);

  // Desktop sticky scroll sync (accounting for 74px sticky Header)
  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      if (window.innerWidth < 1024) return;
      if (Date.now() < manualLockUntilRef.current) return;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const el = sectionRef.current;
        if (!el) return;
        const headerOffset = 74;
        const rect = el.getBoundingClientRect();
        const viewportH = window.innerHeight - headerOffset;
        const scrollable = el.offsetHeight - viewportH;
        if (scrollable <= 0) return;
        const p = Math.max(0, Math.min(0.9999, (headerOffset - rect.top) / scrollable));
        const idx = Math.min(MENU_BEATS.length - 1, Math.floor(p * MENU_BEATS.length));
        selectBeat(idx);
      });
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [selectBeat]);

  const jumpToBeat = (idx: number) => {
    manualLockUntilRef.current = Date.now() + 700;
    selectBeat(idx);

    const el = sectionRef.current;
    if (!el || window.innerWidth < 1024) return;
    const headerOffset = 74;
    const rect = el.getBoundingClientRect();
    const absTop = window.scrollY + rect.top - headerOffset;
    const viewportH = window.innerHeight - headerOffset;
    const scrollable = el.offsetHeight - viewportH;
    if (scrollable <= 0) return;
    const targetTop = absTop + ((idx + 0.16) / MENU_BEATS.length) * scrollable;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const toggleDish = (item: MenuItem) => {
    setSelectedItems((prev) => {
      const copy = { ...prev };
      if (copy[item.id]) {
        delete copy[item.id];
      } else {
        copy[item.id] = item;
      }
      return copy;
    });
  };

  const clearSelection = () => setSelectedItems({});

  const selectedList = useMemo(() => Object.values(selectedItems), [selectedItems]);
  const totalSelectedPrice = useMemo(
    () => selectedList.reduce((acc, it) => acc + (Number.isFinite(it.price) ? it.price : 0), 0),
    [selectedList]
  );

  const openWhatsAppSelection = () => {
    if (selectedList.length === 0) {
      window.open(RESTAURANT.whatsappReserveUrl, "_blank", "noopener,noreferrer");
      return;
    }
    const summary = selectedList.map((it) => `• ${it.name} (${it.priceDisplay})`).join("\n");
    const msg = `¡Hola 20sobre20! Quiero reservar mesa en Punta Hermosa. Nos gustaría pedir de la carta:\n${summary}\nEstimado: S/${totalSelectedPrice} 🍽️🔥`;
    window.open(
      `https://api.whatsapp.com/send?phone=${RESTAURANT.whatsappNumber}&text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const current = MENU_BEATS[flip.activeBeat];
  const isFrontFacing = Math.abs(Math.round(flip.angle / 180)) % 2 === 0;

  const renderCardFace = (beatIdx: number, activeFace: boolean) => {
    const beat = MENU_BEATS[beatIdx];
    const subIdx = subTabByBeat[beat.id] ?? 0;
    const activeGroup = beat.subGroups[subIdx] ?? beat.subGroups[0];
    const items = activeGroup?.items ?? [];

    return (
      <div
        className={`w-full h-full rounded-[28px] p-5 sm:p-6 flex flex-col justify-between text-white shadow-[0_36px_70px_-18px_rgba(0,0,0,0.44)] border ${
          beat.dark
            ? "bg-[#1a1513] border-[#b9803a]/40"
            : "bg-[#141519] border-white/15"
        }`}
        style={{ pointerEvents: activeFace ? "auto" : "none" }}
      >
        {/* Card Header */}
        <div className="flex items-start justify-between gap-3 border-b border-white/15 pb-3.5 shrink-0">
          <div className="min-w-0">
            <p
              className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
              style={{ color: beat.cardEyebrowColor }}
            >
              {beat.cardEyebrow}
            </p>
            <h3 className="font-condensed text-2xl sm:text-[28px] font-bold uppercase tracking-tight leading-none mt-1 text-white">
              {beat.cardTitle}
            </h3>
          </div>
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-white/15 bg-white/5"
            style={{ color: beat.cardAccent }}
          >
            {beat.icon("w-5 h-5")}
          </span>
        </div>

        {/* Optional Inner Sub-Tabs (e.g. Producción Exclusiva / Angus Reserva, or Postres / Guarniciones / Bebidas) */}
        {beat.subGroups.length > 1 && (
          <div className="mt-3 flex flex-wrap gap-1.5 shrink-0">
            {beat.subGroups.map((sg, sIdx) => {
              const isTabActive = sIdx === subIdx;
              return (
                <button
                  key={sg.id}
                  type="button"
                  onClick={() =>
                    setSubTabByBeat((prev) => ({
                      ...prev,
                      [beat.id]: sIdx,
                    }))
                  }
                  className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                    isTabActive
                      ? "bg-[#e09a43] text-[#141110]"
                      : "bg-white/8 text-white/75 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {sg.label} ({sg.items.length})
                </button>
              );
            })}
          </div>
        )}

        {/* Dashed Interactive Dish Rows */}
        <div className="my-3 flex-1 overflow-y-auto overscroll-contain pr-1 space-y-0.5">
          {items.map((item) => {
            const isPicked = Boolean(selectedItems[item.id]);
            const subline = item.weight
              ? `${item.weight}${item.badge ? ` · ${item.badge}` : ""}`
              : item.description || item.section;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleDish(item)}
                className={`w-full text-left flex items-center justify-between gap-3 py-2.5 px-2 -mx-2 rounded-xl border-b border-dashed border-white/15 transition-colors cursor-pointer ${
                  isPicked ? "bg-white/10" : "hover:bg-white/5"
                }`}
              >
                <div className="min-w-0 flex-1">
                  <p className="font-sans text-[13px] sm:text-sm font-semibold text-white leading-snug truncate">
                    {item.name}
                  </p>
                  <p className="mt-0.5 font-mono text-[10px] uppercase tracking-wide text-[#9fd8bf]/90 truncate">
                    {subline}
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span className="font-mono text-xs sm:text-sm font-bold text-[#e09a43]">
                    {item.priceDisplay}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold transition-colors ${
                      isPicked
                        ? "bg-[#9fd8bf] text-[#0c1a14]"
                        : "border border-white/25 text-white/75"
                    }`}
                  >
                    {isPicked ? "✓" : "+"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Obsidian Verified Footer Bar (mirrors OJ-2026-VERIFIED | +85% VISIBILIDAD) */}
        <div className="mt-1 rounded-2xl bg-white/8 px-3.5 py-3 border border-white/10 flex items-center justify-between gap-2 shrink-0">
          {selectedList.length === 0 ? (
            <>
              <span className="font-mono text-[10px] text-zinc-300 uppercase tracking-wider">
                PUNTA HERMOSA · KM 41.5
              </span>
              <span className="font-mono text-[10px] sm:text-[11px] font-bold text-[#9fd8bf] uppercase tracking-wider">
                TOCA + PARA ARMAR TU MESA
              </span>
            </>
          ) : (
            <>
              <span className="font-mono text-[11px] font-bold text-white">
                {selectedList.length} {selectedList.length === 1 ? "ELEGIDO" : "ELEGIDOS"} · S/
                {totalSelectedPrice}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={clearSelection}
                  className="font-mono text-[10px] text-zinc-400 hover:text-white underline cursor-pointer"
                >
                  Limpiar
                </button>
                <button
                  type="button"
                  onClick={openWhatsAppSelection}
                  className="rounded-full bg-[#9fd8bf] px-3 py-1 font-mono text-[10px] font-bold text-[#0c1a14] hover:bg-white transition-colors cursor-pointer"
                >
                  Reservar ↗
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <section
      id="carta-interactiva"
      ref={sectionRef}
      className="relative transition-colors duration-700"
      style={{ backgroundColor: current.bg }}
    >
      {/* ===================== DESKTOP 6-BEAT STICKY TRACK (>= 1024px) ===================== */}
      <div className="hidden lg:block relative h-[360vh]">
        <div className="sticky top-[74px] h-[calc(100vh-74px)] w-full overflow-hidden flex items-center">
          {/* Concentric subtle radial rings (onejobs.io / Stride aesthetic) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage: current.dark
                ? "repeating-radial-gradient(circle at 50% 50%, rgba(224,154,67,0.13) 0 1px, transparent 1px 64px)"
                : "repeating-radial-gradient(circle at 50% 50%, rgba(24,24,27,0.07) 0 1px, transparent 1px 64px)",
              maskImage: "radial-gradient(circle at 50% 50%, black 24%, transparent 72%)",
              WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 24%, transparent 72%)",
            }}
          />

          {/* Giant 380px Outlined Background Numeral (01 - 06) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center select-none font-condensed font-bold text-[340px] xl:text-[410px] leading-none transition-all duration-700"
            style={{
              WebkitTextStroke: current.dark
                ? "2px rgba(224,154,67,0.22)"
                : "2px rgba(24,24,27,0.15)",
              color: "transparent",
            }}
          >
            {current.num}
          </div>

          <div className="relative z-10 wrap w-full grid grid-cols-12 items-center gap-6">
            {/* LEFT: Headline, Caption & In-Place CTAs (zero navigation away from Home) */}
            <div className="col-span-4 space-y-5">
              <div
                className="font-mono text-xs font-bold uppercase tracking-[0.16em]"
                style={{ color: current.eyebrowColor }}
              >
                LA CARTA 20SOBRE20 · {current.num} / 06
              </div>

              <h2
                key={current.num}
                className={`font-condensed text-5xl xl:text-[62px] font-bold uppercase leading-[0.92] tracking-[-0.015em] ${
                  current.dark ? "text-[#efe3cf]" : "text-[#18181b]"
                }`}
              >
                {current.titleLine1}
                <br />
                {current.titleLine2}
              </h2>

              <p
                className={`text-sm xl:text-base leading-relaxed max-w-sm ${
                  current.dark ? "text-[#a89d92]" : "text-[#57534e]"
                }`}
              >
                {current.caption}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {selectedList.length > 0 ? (
                  <button
                    type="button"
                    onClick={openWhatsAppSelection}
                    className={`inline-flex items-center gap-2 font-semibold text-sm px-6 py-3 rounded-full transition-all hover:-translate-y-0.5 cursor-pointer ${
                      current.dark
                        ? "bg-[#e09a43] text-[#141110] hover:bg-[#efe3cf]"
                        : "bg-[#1a3f2f] text-white hover:bg-[#112c20] shadow-[0_3px_0_rgba(7,35,24,0.28)]"
                    }`}
                  >
                    Reservar mi selección (S/{totalSelectedPrice}) →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => openChat(current.aiPrompt)}
                    className={`inline-flex items-center gap-2 font-semibold text-sm px-6 py-3 rounded-full transition-all hover:-translate-y-0.5 cursor-pointer ${
                      current.dark
                        ? "bg-[#efe3cf] text-[#141110] hover:bg-white"
                        : "bg-[#1a3f2f] text-white hover:bg-[#112c20] shadow-[0_3px_0_rgba(7,35,24,0.28)]"
                    }`}
                  >
                    Preguntar al Parrillero IA →
                  </button>
                )}

                <button
                  type="button"
                  onClick={openWhatsAppSelection}
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-full border transition-colors cursor-pointer ${
                    current.dark
                      ? "border-[#efe3cf]/25 text-[#efe3cf] hover:border-[#e09a43] hover:text-[#e09a43]"
                      : "border-[#18181b]/20 text-[#18181b] hover:border-[#6b1a2c] hover:text-[#6b1a2c]"
                  }`}
                >
                  Reservar mesa
                </button>
              </div>
            </div>

            {/* CENTER: 3D FLIPPING INTERACTIVE OBSIDIAN MENU CARD */}
            <div className="col-span-6 flex items-center justify-center">
              <div
                className="relative w-full max-w-[435px] xl:max-w-[465px] h-[535px] max-h-[calc(100vh-146px)]"
                style={{ perspective: "1400px" }}
              >
                <div
                  className="relative w-full h-full transition-transform duration-700"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: `rotateY(${flip.angle}deg) rotateZ(${
                      flip.activeBeat % 2 === 0 ? -1.4 : 1.1
                    }deg)`,
                    transitionTimingFunction: "cubic-bezier(0.22, 0.8, 0.24, 1)",
                  }}
                >
                  {/* FRONT FACE */}
                  <div
                    className="absolute inset-0"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                    }}
                  >
                    {renderCardFace(flip.frontBeat, isFrontFacing)}
                  </div>

                  {/* BACK FACE (180deg Y-Flip) */}
                  <div
                    className="absolute inset-0"
                    style={{
                      backfaceVisibility: "hidden",
                      WebkitBackfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    {renderCardFace(flip.backBeat, !isFrontFacing)}
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Vertical 6-Icon Circular Stepper (onejobs.io exact style) */}
            <div className="col-span-2 flex flex-col items-end gap-3">
              {MENU_BEATS.map((b, idx) => {
                const active = idx === flip.activeBeat;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => jumpToBeat(idx)}
                    title={`${b.num} · ${b.shortLabel}`}
                    aria-label={`Ver ${b.shortLabel} en la carta`}
                    aria-pressed={active}
                    className={`group relative w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer border ${
                      active
                        ? current.dark
                          ? "bg-[#e09a43] text-[#141110] border-[#e09a43] scale-110 shadow-lg"
                          : "bg-[#18181b] text-white border-[#18181b] scale-110 shadow-lg"
                        : current.dark
                          ? "bg-white/10 text-white/75 border-white/20 hover:bg-white/20"
                          : "bg-white/80 text-[#18181b]/75 border-black/10 hover:bg-white"
                    }`}
                  >
                    {b.icon("w-5 h-5")}
                    <span
                      className={`pointer-events-none absolute right-14 whitespace-nowrap rounded-full px-2.5 py-1 font-mono text-[10px] font-bold opacity-0 transition-opacity group-hover:opacity-100 ${
                        current.dark
                          ? "bg-[#1e1815] text-[#efe3cf] border border-white/15"
                          : "bg-[#18181b] text-white"
                      }`}
                    >
                      {b.num} · {b.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ===================== MOBILE & TABLET INTERACTIVE 3D MENU (< 1024px) ===================== */}
      <div className="lg:hidden py-14 px-4">
        <div className="max-w-md mx-auto space-y-5">
          <div className="space-y-2">
            <p
              className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]"
              style={{ color: current.eyebrowColor }}
            >
              LA CARTA 20SOBRE20 · {current.num} / 06
            </p>
            <h2
              className={`font-condensed text-4xl font-bold uppercase leading-[0.94] ${
                current.dark ? "text-[#efe3cf]" : "text-[#18181b]"
              }`}
            >
              {current.titleLine1} {current.titleLine2}
            </h2>
            <p
              className={`text-xs sm:text-sm leading-relaxed ${
                current.dark ? "text-[#a89d92]" : "text-[#57534e]"
              }`}
            >
              {current.caption}
            </p>
          </div>

          {/* Horizontal 6-Category Pill Bar */}
          <div className="flex gap-2 overflow-x-auto pb-1">
            {MENU_BEATS.map((b, idx) => {
              const active = idx === flip.activeBeat;
              return (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => selectBeat(idx)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-[11px] font-bold border transition-all cursor-pointer shrink-0 ${
                    active
                      ? current.dark
                        ? "bg-[#e09a43] text-[#141110] border-[#e09a43]"
                        : "bg-[#18181b] text-white border-[#18181b]"
                      : current.dark
                        ? "bg-white/10 text-white/80 border-white/15"
                        : "bg-white/85 text-[#18181b]/80 border-black/10"
                  }`}
                >
                  {b.icon("w-3.5 h-3.5")}
                  <span>{b.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive 3D Flipping Card on Mobile */}
          <div className="relative w-full h-[500px]" style={{ perspective: "1200px" }}>
            <div
              className="relative w-full h-full transition-transform duration-700"
              style={{
                transformStyle: "preserve-3d",
                transform: `rotateY(${flip.angle}deg)`,
                transitionTimingFunction: "cubic-bezier(0.22, 0.8, 0.24, 1)",
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                }}
              >
                {renderCardFace(flip.frontBeat, isFrontFacing)}
              </div>
              <div
                className="absolute inset-0"
                style={{
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
              >
                {renderCardFace(flip.backBeat, !isFrontFacing)}
              </div>
            </div>
          </div>

          {/* Mobile In-Place CTAs */}
          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => openChat(current.aiPrompt)}
              className={`flex-1 rounded-full py-3 px-4 text-xs font-bold transition-colors cursor-pointer ${
                current.dark
                  ? "bg-[#efe3cf] text-[#141110]"
                  : "bg-[#1a3f2f] text-white"
              }`}
            >
              ✨ Consultar a la IA
            </button>
            <button
              type="button"
              onClick={openWhatsAppSelection}
              className={`flex-1 rounded-full py-3 px-4 text-xs font-bold border transition-colors cursor-pointer ${
                current.dark
                  ? "border-[#e09a43] text-[#e09a43]"
                  : "border-[#18181b]/25 text-[#18181b] bg-white/75"
              }`}
            >
              {selectedList.length > 0
                ? `Reservar (S/${totalSelectedPrice})`
                : "Reservar WhatsApp"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
