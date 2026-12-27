"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { MENU_SECTIONS, type MenuItem } from "@/data/menu";
import { RESTAURANT } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";
import { playPageFlipSound, setupPageFlipAudioUnlock } from "@/lib/page-flip-sound";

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
  sheetTitle: string;
  sheetSubtitle: string;
  sheetFooterNote: string;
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
    bg: "#eae0d3",
    dark: false,
    eyebrowColor: "#6b1a2c",
    sheetTitle: "Nuestra Ganadería",
    sheetSubtitle: "Origen propio · Maduración seca 21 días · Incluye guarnición",
    sheetFooterNote: "Ganadería Angus & Hereford desde 2015",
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
      "La hoja gira hacia nuestra selección internacional de máximo marmoleo: Wagyu grado BMS 8-9 de textura mantecosa y cortes certificados USDA Prime.",
    bg: "#e4ddf0",
    dark: false,
    eyebrowColor: "#5b4682",
    sheetTitle: "USDA Prime & Wagyu",
    sheetSubtitle: "Selección internacional · Grado BMS 8-9 · Incluye guarnición",
    sheetFooterNote: "Cortes de máxima infiltración intramuscular",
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
    bg: "#ecdfd1",
    dark: false,
    eyebrowColor: "#7a4b1e",
    sheetTitle: "Entradas de la Parrilla",
    sheetSubtitle: "Cocina 20sobre20 · Del fuego al centro de la mesa",
    sheetFooterNote: "Ideales para compartir antes de los cortes",
    aiPrompt:
      "¿Qué entradas de la parrilla recomiendas pedir para compartir antes de los cortes principales?",
    subGroups: [
      { id: "entradas-parrilla", label: "Entradas", items: getItems("entradas-parrilla") },
    ],
    icon: (cls = "w-5 h-5") => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className={cls}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 11h16M6 11a6 6 0 0 0 12 0M9 17l-1.5 3.5M15 17l1.5 3.5M12 7V4m-3 3V5m6 2V5"
        />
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
    bg: "#d9e4dd",
    dark: false,
    eyebrowColor: "#14503a",
    sheetTitle: "Platos de la Casa",
    sheetSubtitle: "Recetas de autor con ternera Angus de crianza propia",
    sheetFooterNote: "Cocción lenta, brasa y wok en Punta Hermosa",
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
    bg: "#e6ddd0",
    dark: false,
    eyebrowColor: "#6b1a2c",
    sheetTitle: "Burgers & Más Allá",
    sheetSubtitle: "Hamburguesas de origen Angus, salmón, pollo y wok",
    sheetFooterNote: "Opciones para todos en la mesa",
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
    sheetTitle: "El Cierre & Bar",
    sheetSubtitle: "Postres artesanales, guarniciones, cervezas y bebidas",
    sheetFooterNote: "Punta Hermosa · Km 41.5 Antigua Panamericana Sur",
    aiPrompt:
      "¿Qué postre y qué bebida o cerveza recomiendas para cerrar una cena de cortes Angus?",
    subGroups: [
      { id: "postres", label: "Postres", items: getItems("postres") },
      { id: "acompanamientos", label: "Guarniciones", items: getItems("acompanamientos") },
      { id: "bebidas", label: "Bebidas y Bar", items: getItems("bebidas") },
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
  const sheenTimerRef = useRef<number | null>(null);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const soundEnabledRef = useRef(true);
  const [isFlipping, setIsFlipping] = useState(false);

  const [flip, setFlip] = useState<FlipState>({
    activeBeat: 0,
    angle: 0,
    frontBeat: 0,
    backBeat: 1,
  });

  const [subTabByBeat, setSubTabByBeat] = useState<Record<string, number>>({});
  const [selectedItems, setSelectedItems] = useState<Record<string, MenuItem>>({});

  useEffect(() => {
    soundEnabledRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    const cleanupAudio = setupPageFlipAudioUnlock();
    return () => {
      cleanupAudio();
      if (sheenTimerRef.current) window.clearTimeout(sheenTimerRef.current);
    };
  }, []);

  const triggerSheen = useCallback(() => {
    setIsFlipping(true);
    if (sheenTimerRef.current) window.clearTimeout(sheenTimerRef.current);
    sheenTimerRef.current = window.setTimeout(() => {
      setIsFlipping(false);
    }, 640);
  }, []);

  const selectBeat = useCallback(
    (nextBeat: number, directGesture = false) => {
      setFlip((prev) => {
        if (nextBeat === prev.activeBeat || nextBeat < 0 || nextBeat >= MENU_BEATS.length) {
          return prev;
        }
        if (soundEnabledRef.current) {
          playPageFlipSound(directGesture, 1);
        }
        triggerSheen();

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
    },
    [triggerSheen]
  );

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
        selectBeat(idx, false);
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
    const clamped = Math.max(0, Math.min(MENU_BEATS.length - 1, idx));
    manualLockUntilRef.current = Date.now() + 720;
    selectBeat(clamped, true);

    const el = sectionRef.current;
    if (!el || window.innerWidth < 1024) return;
    const headerOffset = 74;
    const rect = el.getBoundingClientRect();
    const absTop = window.scrollY + rect.top - headerOffset;
    const viewportH = window.innerHeight - headerOffset;
    const scrollable = el.offsetHeight - viewportH;
    if (scrollable <= 0) return;
    const targetTop = absTop + ((clamped + 0.16) / MENU_BEATS.length) * scrollable;
    window.scrollTo({ top: targetTop, behavior: "smooth" });
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEnabledRef.current = next;
      if (next) {
        playPageFlipSound(true, 0.9);
      }
      return next;
    });
  };

  const handleSubTabChange = (beatId: string, sIdx: number) => {
    setSubTabByBeat((prev) => {
      if ((prev[beatId] ?? 0) === sIdx) return prev;
      if (soundEnabledRef.current) {
        playPageFlipSound(true, 0.6);
      }
      return { ...prev, [beatId]: sIdx };
    });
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

  const renderMenuSheet = (beatIdx: number, activeFace: boolean) => {
    const beat = MENU_BEATS[beatIdx];
    const subIdx = subTabByBeat[beat.id] ?? 0;
    const activeGroup = beat.subGroups[subIdx] ?? beat.subGroups[0];
    const items = activeGroup?.items ?? [];
    const hasPrev = beatIdx > 0;
    const hasNext = beatIdx < MENU_BEATS.length - 1;

    return (
      <div
        className="relative w-full h-full rounded-[16px] p-2.5 sm:p-3 overflow-hidden text-[#1e1410] select-none"
        style={{
          pointerEvents: activeFace ? "auto" : "none",
          background:
            "linear-gradient(138deg, #fdfaf3 0%, #f7efe0 54%, #efe3ce 100%)",
          boxShadow:
            "inset 16px 0 22px -14px rgba(58, 35, 18, 0.24), inset -2px 0 5px rgba(58, 35, 18, 0.14), 0 26px 52px -16px rgba(24, 14, 10, 0.38)",
        }}
      >
        {/* Subtle tactile cotton paper fiber texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(rgba(107, 26, 44, 0.08) 0.7px, transparent 0.7px), radial-gradient(rgba(140, 110, 82, 0.08) 0.7px, transparent 0.7px)",
            backgroundSize: "18px 18px",
            backgroundPosition: "0 0, 9px 9px",
          }}
        />

        {/* Dynamic page-turn lighting sheen while flipping 180° */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
            isFlipping ? "opacity-100" : "opacity-0"
          }`}
          style={{
            background:
              "linear-gradient(108deg, rgba(46,24,14,0.16) 0%, rgba(255,252,244,0.42) 48%, rgba(46,24,14,0.14) 100%)",
          }}
        />

        {/* Outer Burgundy Ornamental Border */}
        <div className="relative z-10 w-full h-full rounded-[11px] border border-[#6b1a2c]/32 p-1.5 flex flex-col">
          {/* Inner Gold Hairline Border + 4 Corner Flourishes */}
          <div className="relative w-full h-full rounded-[8px] border border-[#b9803a]/40 px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col justify-between">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-1.5 bg-[#faf4e8] px-0.5 text-[10px] leading-none text-[#b9803a]"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -right-1.5 bg-[#f8f0e2] px-0.5 text-[10px] leading-none text-[#b9803a]"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -left-1.5 bg-[#f6ecdc] px-0.5 text-[10px] leading-none text-[#b9803a]"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -right-1.5 bg-[#f1e5d2] px-0.5 text-[10px] leading-none text-[#b9803a]"
            >
              ✦
            </span>

            {/* Authentic Printed Restaurant Menu Header */}
            <div className="text-center shrink-0">
              <p className="font-caps text-[8.5px] sm:text-[9px] font-bold uppercase tracking-[0.26em] text-[#6b1a2c]">
                VEINTE SOBRE VEINTE · PUNTA HERMOSA
              </p>

              <div className="my-1.5 flex items-center justify-center gap-2 text-[#b9803a]">
                <span className="h-[1px] w-10 bg-[#b9803a]/45" />
                <span className="text-[9px] leading-none">◆</span>
                <span className="h-[1px] w-10 bg-[#b9803a]/45" />
              </div>

              <h3 className="font-editorial text-2xl sm:text-[27px] font-semibold tracking-[-0.01em] leading-tight text-[#1e1410]">
                {beat.sheetTitle}
              </h3>
              <p className="mt-0.5 font-editorial italic text-[11px] text-[#6d5b4c]">
                {beat.sheetSubtitle}
              </p>

              {/* Classic Printed Sub-Section Ribbon Tabs */}
              {beat.subGroups.length > 1 && (
                <div className="mt-2.5 flex items-center justify-center gap-4 border-b border-[#6b1a2c]/15 pb-1.5">
                  {beat.subGroups.map((sg, sIdx) => {
                    const isTabActive = sIdx === subIdx;
                    return (
                      <button
                        key={sg.id}
                        type="button"
                        onClick={() => handleSubTabChange(beat.id, sIdx)}
                        className={`font-caps text-[10px] font-bold uppercase tracking-[0.14em] pb-1 -mb-[7px] transition-colors cursor-pointer ${
                          isTabActive
                            ? "border-b-2 border-[#6b1a2c] text-[#6b1a2c]"
                            : "text-[#7a695a] hover:text-[#1e1410]"
                        }`}
                      >
                        {sg.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Classic Printed Menu Dish Lines with Dotted Leaders (............ S/158) */}
            <div className="my-2.5 flex-1 overflow-y-auto overscroll-contain pr-1 space-y-1">
              {items.map((item) => {
                const isPicked = Boolean(selectedItems[item.id]);
                const descLine =
                  item.description ||
                  (item.badge ? `${item.badge} · ${item.section}` : item.section);

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => toggleDish(item)}
                    className={`group w-full text-left rounded-lg px-2 py-1.5 transition-colors cursor-pointer ${
                      isPicked
                        ? "bg-[#6b1a2c]/[0.08] ring-1 ring-[#6b1a2c]/25"
                        : "hover:bg-[#6b1a2c]/[0.04]"
                    }`}
                  >
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-editorial text-[13.5px] sm:text-[14.5px] font-semibold text-[#1c130f] leading-snug">
                        {item.name}
                      </span>
                      {item.weight && (
                        <span className="font-editorial italic text-[11px] text-[#7a6452] shrink-0">
                          {item.weight}
                        </span>
                      )}
                      {/* Classic Dotted Price Leader */}
                      <span
                        aria-hidden="true"
                        className="flex-1 border-b border-dotted border-[#8c7762]/60 mx-1 mb-[3px] min-w-[14px]"
                      />
                      <span className="font-editorial text-[14px] sm:text-[15px] font-bold text-[#6b1a2c] shrink-0">
                        {item.priceDisplay}
                      </span>
                      <span
                        aria-hidden="true"
                        title={isPicked ? "Quitar de mi selección" : "Marcar plato"}
                        className={`ml-0.5 inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full text-[10px] font-bold transition-colors self-center ${
                          isPicked
                            ? "bg-[#6b1a2c] text-[#fbf7ef]"
                            : "border border-[#6b1a2c]/30 text-[#6b1a2c]/70 group-hover:border-[#6b1a2c] group-hover:text-[#6b1a2c]"
                        }`}
                      >
                        {isPicked ? "✓" : "+"}
                      </span>
                    </div>
                    <p className="mt-0.5 font-editorial italic text-[11px] leading-snug text-[#6a5849] line-clamp-1 pr-5">
                      {descLine}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Printed Folio Footer + Interactive Page Turn Controls */}
            <div className="border-t border-[#6b1a2c]/20 pt-2.5 shrink-0 flex items-center justify-between gap-2">
              {selectedList.length === 0 ? (
                <>
                  <button
                    type="button"
                    disabled={!hasPrev}
                    onClick={() => jumpToBeat(beatIdx - 1)}
                    className={`font-caps text-[9.5px] font-bold uppercase tracking-[0.14em] transition-colors ${
                      hasPrev
                        ? "text-[#6b1a2c] hover:text-[#1e1410] cursor-pointer"
                        : "text-[#a49483] cursor-default opacity-50"
                    }`}
                  >
                    ‹ Anterior
                  </button>

                  <span className="font-editorial italic text-[11px] text-[#6d5b4c]">
                    Pág. {beat.num} de 06
                  </span>

                  <button
                    type="button"
                    onClick={() => jumpToBeat(hasNext ? beatIdx + 1 : 0)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#6b1a2c]/30 bg-[#6b1a2c]/[0.06] px-2.5 py-1 font-caps text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#6b1a2c] hover:bg-[#6b1a2c] hover:text-[#fbf7ef] transition-colors cursor-pointer"
                  >
                    <span>{hasNext ? "Pasar hoja" : "Volver pág. 1"}</span>
                    <span>›</span>
                  </button>
                </>
              ) : (
                <>
                  <span className="font-editorial text-xs font-bold text-[#6b1a2c]">
                    {selectedList.length}{" "}
                    {selectedList.length === 1 ? "plato" : "platos"} · S/{totalSelectedPrice}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={clearSelection}
                      className="font-caps text-[9px] font-semibold uppercase tracking-wider text-[#7a695a] hover:text-[#1e1410] underline cursor-pointer"
                    >
                      Limpiar
                    </button>
                    <button
                      type="button"
                      onClick={openWhatsAppSelection}
                      className="rounded-full bg-[#6b1a2c] px-2.5 py-1 font-caps text-[9.5px] font-bold uppercase tracking-wider text-[#fbf7ef] hover:bg-[#4c1220] transition-colors cursor-pointer"
                    >
                      Reservar ↗
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToBeat(hasNext ? beatIdx + 1 : 0)}
                      aria-label="Pasar a la siguiente hoja"
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#6b1a2c]/30 text-xs font-bold text-[#6b1a2c] hover:bg-[#6b1a2c] hover:text-[#fbf7ef] transition-colors cursor-pointer"
                    >
                      ›
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Subtle Interactive Folded Dog-Ear Corner (bottom-right page curl visual) */}
        <button
          type="button"
          onClick={() => jumpToBeat(hasNext ? beatIdx + 1 : 0)}
          aria-label="Doblar y pasar hoja de la carta"
          title="Pasar hoja"
          className="group absolute bottom-0 right-0 z-20 h-7 w-7 cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="block h-full w-full transition-transform duration-300 origin-bottom-right group-hover:scale-115"
            style={{
              background:
                "linear-gradient(315deg, #d7c5a9 0%, #e7d9c2 46%, #fdfaf3 50%, #e1cfb3 53%, transparent 54%)",
              boxShadow: "-2px -2px 4px rgba(58, 35, 18, 0.14)",
            }}
          />
        </button>
      </div>
    );
  };

  const renderLeatherFolioStage = (isMobile = false) => (
    <div
      className={`relative w-full ${
        isMobile
          ? "h-[520px]"
          : "max-w-[445px] xl:max-w-[475px] h-[555px] max-h-[calc(100vh-140px)]"
      }`}
      style={{ perspective: "1600px" }}
    >
      {/* Luxury Burgundy Leather Menu Cover Backing behind the turning cotton page */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2.5 sm:-inset-3 rounded-[22px] border border-[#b9803a]/40"
        style={{
          background:
            "linear-gradient(145deg, #4b1523 0%, #320c16 55%, #230810 100%)",
          boxShadow:
            "0 36px 72px -18px rgba(18, 10, 8, 0.52), inset 0 1px 0 rgba(224, 154, 67, 0.28)",
          transform: isMobile
            ? "none"
            : `rotateZ(${flip.activeBeat % 2 === 0 ? -1.4 : 1.1}deg)`,
          transition: "transform 700ms cubic-bezier(0.22, 0.8, 0.24, 1)",
        }}
      >
        {/* Subtle gold stitched frame inside leather cover */}
        <div className="absolute inset-1.5 rounded-[17px] border border-dashed border-[#b9803a]/30" />
      </div>

      {/* Stacked Underlying Cotton Paper Sheet Edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[16px] bg-[#e5d8c2] border border-[#bfa98c]/50"
        style={{
          transform: isMobile
            ? "translate3d(4px, 4px, 0)"
            : `translate3d(5px, 4px, 0) rotateZ(${flip.activeBeat % 2 === 0 ? -0.8 : 1.5}deg)`,
          transition: "transform 700ms cubic-bezier(0.22, 0.8, 0.24, 1)",
        }}
      />

      {/* 3D Flipping Physical Menu Page (180° Y-Axis Turn like onejobs.io) */}
      <div
        className="relative w-full h-full transition-transform duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: isMobile
            ? `rotateY(${flip.angle}deg)`
            : `rotateY(${flip.angle}deg) rotateZ(${flip.activeBeat % 2 === 0 ? -1.4 : 1.1}deg)`,
          transitionTimingFunction: "cubic-bezier(0.22, 0.8, 0.24, 1)",
        }}
      >
        {/* FRONT SHEET */}
        <div
          className="absolute inset-0"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
        >
          {renderMenuSheet(flip.frontBeat, isFrontFacing)}
        </div>

        {/* BACK SHEET (180° Y-Flip) */}
        <div
          className="absolute inset-0"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {renderMenuSheet(flip.backBeat, !isFrontFacing)}
        </div>
      </div>
    </div>
  );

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
                : "2px rgba(24,24,27,0.14)",
              color: "transparent",
            }}
          >
            {current.num}
          </div>

          <div className="relative z-10 wrap w-full grid grid-cols-12 items-center gap-6">
            {/* LEFT: Headline, Caption, Sound Toggle & In-Place CTAs */}
            <div className="col-span-4 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="font-mono text-xs font-bold uppercase tracking-[0.16em]"
                  style={{ color: current.eyebrowColor }}
                >
                  LA CARTA 20SOBRE20 · {current.num} / 06
                </span>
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

              {/* Paper Page-Turn Sound Control Pill */}
              <div>
                <button
                  type="button"
                  onClick={toggleSound}
                  className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    current.dark
                      ? "border-[#e09a43]/35 bg-white/8 text-[#efe3cf] hover:border-[#e09a43]"
                      : "border-[#6b1a2c]/25 bg-white/75 text-[#3d251e] hover:border-[#6b1a2c]"
                  }`}
                >
                  <span aria-hidden="true">{soundEnabled ? "🔊" : "🔇"}</span>
                  <span>
                    {soundEnabled ? "Sonido de hoja: ON" : "Sonido de hoja: OFF"}
                  </span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {selectedList.length > 0 ? (
                  <button
                    type="button"
                    onClick={openWhatsAppSelection}
                    className={`inline-flex items-center gap-2 font-semibold text-sm px-6 py-3 rounded-full transition-all hover:-translate-y-0.5 cursor-pointer ${
                      current.dark
                        ? "bg-[#e09a43] text-[#141110] hover:bg-[#efe3cf]"
                        : "bg-[#6b1a2c] text-[#fbf7ef] hover:bg-[#4c1220] shadow-[0_3px_0_rgba(58,16,27,0.3)]"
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
                        : "bg-[#6b1a2c] text-[#fbf7ef] hover:bg-[#4c1220] shadow-[0_3px_0_rgba(58,16,27,0.3)]"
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

            {/* CENTER: REALISTIC LEATHER-BOUND 3D FLIPPING COTTON PAPER MENU */}
            <div className="col-span-6 flex items-center justify-center">
              {renderLeatherFolioStage(false)}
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
                          : "bg-[#6b1a2c] text-[#fbf7ef] border-[#6b1a2c] scale-110 shadow-lg"
                        : current.dark
                          ? "bg-white/10 text-white/75 border-white/20 hover:bg-white/20"
                          : "bg-white/85 text-[#18181b]/75 border-black/10 hover:bg-white"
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
            <div className="flex items-center justify-between gap-2">
              <p
                className="font-mono text-[11px] font-bold uppercase tracking-[0.16em]"
                style={{ color: current.eyebrowColor }}
              >
                LA CARTA · {current.num} / 06
              </p>
              <button
                type="button"
                onClick={toggleSound}
                className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold cursor-pointer ${
                  current.dark
                    ? "border-[#e09a43]/40 text-[#efe3cf] bg-white/10"
                    : "border-[#6b1a2c]/25 text-[#3d251e] bg-white/80"
                }`}
              >
                <span>{soundEnabled ? "🔊" : "🔇"}</span>
                <span>{soundEnabled ? "Sonido" : "Silencio"}</span>
              </button>
            </div>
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
                  onClick={() => selectBeat(idx, true)}
                  className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 font-mono text-[11px] font-bold border transition-all cursor-pointer shrink-0 ${
                    active
                      ? current.dark
                        ? "bg-[#e09a43] text-[#141110] border-[#e09a43]"
                        : "bg-[#6b1a2c] text-[#fbf7ef] border-[#6b1a2c]"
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

          {/* Realistic Leather Folio + 3D Turning Cotton Paper Sheet on Mobile */}
          <div className="px-2 py-2">{renderLeatherFolioStage(true)}</div>

          {/* Mobile In-Place CTAs */}
          <div className="flex flex-wrap gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => openChat(current.aiPrompt)}
              className={`flex-1 rounded-full py-3 px-4 text-xs font-bold transition-colors cursor-pointer ${
                current.dark
                  ? "bg-[#efe3cf] text-[#141110]"
                  : "bg-[#6b1a2c] text-[#fbf7ef]"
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
                  : "border-[#6b1a2c]/30 text-[#6b1a2c] bg-white/80"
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
