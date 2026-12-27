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

const INITIAL_FLIP: FlipState = {
  activeBeat: 0,
  angle: 0,
  frontBeat: 0,
  backBeat: 1,
};

export default function InteractiveFlipMenuSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mobilePillsRef = useRef<HTMLDivElement | null>(null);
  const mobilePillBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const manualLockUntilRef = useRef<number>(0);
  const sheenTimerRef = useRef<number | null>(null);
  const faceSwapTimerRef = useRef<number | null>(null);

  const [soundEnabled, setSoundEnabled] = useState(true);
  const soundEnabledRef = useRef(true);
  const [isFlipping, setIsFlipping] = useState(false);

  const [flip, setFlip] = useState<FlipState>(INITIAL_FLIP);
  const flipRef = useRef<FlipState>(INITIAL_FLIP);

  // Strictly enforces ONLY ONE face visible at any millisecond (prevents iOS Safari 3D mirror overlap)
  const [visibleFace, setVisibleFace] = useState<"front" | "back">("front");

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
      if (faceSwapTimerRef.current) window.clearTimeout(faceSwapTimerRef.current);
    };
  }, []);

  // Keep active mobile category pill horizontally centered inside the pill strip (without touching vertical scroll)
  useEffect(() => {
    const container = mobilePillsRef.current;
    const btn = mobilePillBtnRefs.current[flip.activeBeat];
    if (!container || !btn) return;
    const targetLeft = btn.offsetLeft - container.clientWidth / 2 + btn.clientWidth / 2;
    container.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
  }, [flip.activeBeat]);

  const triggerSheen = useCallback(() => {
    setIsFlipping(true);
    if (sheenTimerRef.current) window.clearTimeout(sheenTimerRef.current);
    sheenTimerRef.current = window.setTimeout(() => {
      setIsFlipping(false);
    }, 620);
  }, []);

  const selectBeat = useCallback(
    (nextBeat: number, directGesture = false) => {
      const prev = flipRef.current;
      if (nextBeat === prev.activeBeat || nextBeat < 0 || nextBeat >= MENU_BEATS.length) {
        return;
      }

      if (soundEnabledRef.current) {
        playPageFlipSound(directGesture, 1);
      }
      triggerSheen();

      const dir = nextBeat > prev.activeBeat ? 1 : -1;
      const nextAngle = prev.angle + dir * 180;
      const landsOnFront = Math.abs(Math.round(nextAngle / 180)) % 2 === 0;
      const targetFace: "front" | "back" = landsOnFront ? "front" : "back";

      const nextState: FlipState = {
        activeBeat: nextBeat,
        angle: nextAngle,
        frontBeat: landsOnFront ? nextBeat : prev.activeBeat,
        backBeat: landsOnFront ? prev.activeBeat : nextBeat,
      };
      flipRef.current = nextState;
      setFlip(nextState);

      // Swap visible face at exact 90° midpoint (305ms of symmetric 620ms ease-in-out)
      if (faceSwapTimerRef.current) window.clearTimeout(faceSwapTimerRef.current);
      faceSwapTimerRef.current = window.setTimeout(() => {
        setVisibleFace(targetFace);
      }, 305);
    },
    [triggerSheen]
  );

  // Unified sticky scroll sync across BOTH Mobile & Desktop (must scroll through all 6 pages before leaving!)
  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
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
    manualLockUntilRef.current = Date.now() + 750;
    selectBeat(clamped, true);

    const el = sectionRef.current;
    if (!el) return;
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
  const frontVisible = visibleFace === "front";
  const backVisible = visibleFace === "back";

  const renderMenuSheet = (beatIdx: number, activeFace: boolean, compact = false) => {
    const beat = MENU_BEATS[beatIdx];
    const subIdx = subTabByBeat[beat.id] ?? 0;
    const activeGroup = beat.subGroups[subIdx] ?? beat.subGroups[0];
    const items = activeGroup?.items ?? [];
    const hasPrev = beatIdx > 0;
    const hasNext = beatIdx < MENU_BEATS.length - 1;
    // On mobile, avoid trapping touch-scroll inside an inner scroll box unless list has > 7 items (Bebidas)
    const needsInnerScroll = !compact || items.length > 7;

    return (
      <div
        className={`relative w-full h-full rounded-[15px] ${
          compact ? "p-2" : "p-2.5 sm:p-3"
        } overflow-hidden text-[#1e1410] select-none`}
        style={{
          pointerEvents: activeFace ? "auto" : "none",
          touchAction: needsInnerScroll ? "auto" : "pan-y",
          background: "linear-gradient(138deg, #fdfaf3 0%, #f7efe0 54%, #efe3ce 100%)",
          boxShadow:
            "inset 16px 0 22px -14px rgba(58, 35, 18, 0.24), inset -2px 0 5px rgba(58, 35, 18, 0.14), 0 22px 48px -16px rgba(24, 14, 10, 0.36)",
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
              "linear-gradient(108deg, rgba(46,24,14,0.18) 0%, rgba(255,252,244,0.45) 48%, rgba(46,24,14,0.16) 100%)",
          }}
        />

        {/* Outer Burgundy Ornamental Border */}
        <div className="relative z-10 w-full h-full rounded-[11px] border border-[#6b1a2c]/32 p-1.5 flex flex-col">
          {/* Inner Gold Hairline Border + 4 Corner Flourishes */}
          <div
            className={`relative w-full h-full rounded-[8px] border border-[#b9803a]/40 ${
              compact ? "px-3 py-2.5" : "px-4 py-3.5 sm:px-5 sm:py-4"
            } flex flex-col justify-between`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -left-1.5 bg-[#faf4e8] px-0.5 text-[9px] leading-none text-[#b9803a]"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -top-2 -right-1.5 bg-[#f8f0e2] px-0.5 text-[9px] leading-none text-[#b9803a]"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -left-1.5 bg-[#f6ecdc] px-0.5 text-[9px] leading-none text-[#b9803a]"
            >
              ✦
            </span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-2 -right-1.5 bg-[#f1e5d2] px-0.5 text-[9px] leading-none text-[#b9803a]"
            >
              ✦
            </span>

            {/* Authentic Printed Restaurant Menu Header */}
            <div className="text-center shrink-0">
              <p
                className={`font-caps font-bold uppercase text-[#6b1a2c] ${
                  compact
                    ? "text-[7.5px] tracking-[0.22em]"
                    : "text-[8.5px] sm:text-[9px] tracking-[0.26em]"
                }`}
              >
                VEINTE SOBRE VEINTE · PUNTA HERMOSA
              </p>

              <div
                className={`${
                  compact ? "my-1" : "my-1.5"
                } flex items-center justify-center gap-2 text-[#b9803a]`}
              >
                <span className="h-[1px] w-8 sm:w-10 bg-[#b9803a]/45" />
                <span className="text-[8px] leading-none">◆</span>
                <span className="h-[1px] w-8 sm:w-10 bg-[#b9803a]/45" />
              </div>

              <h3
                className={`font-editorial font-semibold tracking-[-0.01em] leading-tight text-[#1e1410] ${
                  compact ? "text-xl" : "text-2xl sm:text-[27px]"
                }`}
              >
                {beat.sheetTitle}
              </h3>
              <p
                className={`mt-0.5 font-editorial italic text-[#6d5b4c] ${
                  compact ? "text-[10px] leading-tight" : "text-[11px]"
                }`}
              >
                {beat.sheetSubtitle}
              </p>

              {/* Classic Printed Sub-Section Ribbon Tabs */}
              {beat.subGroups.length > 1 && (
                <div
                  className={`${
                    compact ? "mt-1.5 gap-3 pb-1" : "mt-2.5 gap-4 pb-1.5"
                  } flex items-center justify-center border-b border-[#6b1a2c]/15`}
                >
                  {beat.subGroups.map((sg, sIdx) => {
                    const isTabActive = sIdx === subIdx;
                    return (
                      <button
                        key={sg.id}
                        type="button"
                        onClick={() => handleSubTabChange(beat.id, sIdx)}
                        className={`font-caps font-bold uppercase tracking-[0.12em] pb-1 transition-colors cursor-pointer ${
                          compact ? "text-[9px] -mb-[5px]" : "text-[10px] -mb-[7px]"
                        } ${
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

            {/* Classic Printed Menu Dish Lines with Dotted Leaders */}
            <div
              className={`${
                compact ? "my-1.5 space-y-0.5" : "my-2.5 space-y-1"
              } flex-1 min-h-0 ${
                needsInnerScroll ? "overflow-y-auto overscroll-contain pr-1" : "overflow-hidden"
              }`}
            >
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
                    className={`group w-full text-left rounded-lg ${
                      compact ? "px-1.5 py-1" : "px-2 py-1.5"
                    } transition-colors cursor-pointer ${
                      isPicked
                        ? "bg-[#6b1a2c]/[0.08] ring-1 ring-[#6b1a2c]/25"
                        : "hover:bg-[#6b1a2c]/[0.04]"
                    }`}
                  >
                    <div className="flex items-baseline gap-1">
                      <span
                        className={`font-editorial font-semibold text-[#1c130f] leading-tight ${
                          compact ? "text-[12.5px]" : "text-[13.5px] sm:text-[14px]"
                        }`}
                      >
                        {item.name}
                      </span>
                      {item.weight && (
                        <span
                          className={`font-editorial italic text-[#7a6452] shrink-0 ${
                            compact ? "text-[10px]" : "text-[11px]"
                          }`}
                        >
                          {item.weight}
                        </span>
                      )}
                      {/* Classic Dotted Price Leader */}
                      <span
                        aria-hidden="true"
                        className="flex-1 border-b border-dotted border-[#8c7762]/60 mx-1 mb-[3px] min-w-[10px]"
                      />
                      <span
                        className={`font-editorial font-bold text-[#6b1a2c] shrink-0 ${
                          compact ? "text-[13px]" : "text-[14px] sm:text-[15px]"
                        }`}
                      >
                        {item.priceDisplay}
                      </span>
                      <span
                        aria-hidden="true"
                        title={isPicked ? "Quitar de mi selección" : "Marcar plato"}
                        className={`ml-0.5 inline-flex shrink-0 items-center justify-center rounded-full font-bold transition-colors self-center ${
                          compact ? "h-[16px] w-[16px] text-[9px]" : "h-[18px] w-[18px] text-[10px]"
                        } ${
                          isPicked
                            ? "bg-[#6b1a2c] text-[#fbf7ef]"
                            : "border border-[#6b1a2c]/30 text-[#6b1a2c]/70 group-hover:border-[#6b1a2c] group-hover:text-[#6b1a2c]"
                        }`}
                      >
                        {isPicked ? "✓" : "+"}
                      </span>
                    </div>
                    {(!compact || items.length <= 6) && (
                      <p
                        className={`mt-0.5 font-editorial italic leading-tight text-[#6a5849] line-clamp-1 pr-4 ${
                          compact ? "text-[10px]" : "text-[11px]"
                        }`}
                      >
                        {descLine}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Printed Folio Footer + Interactive Page Turn Controls */}
            <div
              className={`border-t border-[#6b1a2c]/20 ${
                compact ? "pt-1.5" : "pt-2.5"
              } shrink-0 flex items-center justify-between gap-2`}
            >
              {selectedList.length === 0 ? (
                <>
                  <button
                    type="button"
                    disabled={!hasPrev}
                    onClick={() => jumpToBeat(beatIdx - 1)}
                    className={`font-caps text-[9px] sm:text-[9.5px] font-bold uppercase tracking-[0.12em] transition-colors ${
                      hasPrev
                        ? "text-[#6b1a2c] hover:text-[#1e1410] cursor-pointer"
                        : "text-[#a49483] cursor-default opacity-50"
                    }`}
                  >
                    ‹ Anterior
                  </button>

                  <span className="font-editorial italic text-[10.5px] sm:text-[11px] text-[#6d5b4c]">
                    Pág. {beat.num} de 06
                  </span>

                  <button
                    type="button"
                    onClick={() => jumpToBeat(hasNext ? beatIdx + 1 : 0)}
                    className="inline-flex items-center gap-1 rounded-full border border-[#6b1a2c]/30 bg-[#6b1a2c]/[0.06] px-2.5 py-0.5 sm:py-1 font-caps text-[9px] sm:text-[9.5px] font-bold uppercase tracking-[0.1em] text-[#6b1a2c] hover:bg-[#6b1a2c] hover:text-[#fbf7ef] transition-colors cursor-pointer"
                  >
                    <span>{hasNext ? "Pasar hoja" : "Inicio"}</span>
                    <span>›</span>
                  </button>
                </>
              ) : (
                <>
                  <span className="font-editorial text-[11px] sm:text-xs font-bold text-[#6b1a2c]">
                    {selectedList.length}{" "}
                    {selectedList.length === 1 ? "plato" : "platos"} · S/{totalSelectedPrice}
                  </span>
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={clearSelection}
                      className="font-caps text-[8.5px] sm:text-[9px] font-semibold uppercase tracking-wider text-[#7a695a] hover:text-[#1e1410] underline cursor-pointer"
                    >
                      Limpiar
                    </button>
                    <button
                      type="button"
                      onClick={openWhatsAppSelection}
                      className="rounded-full bg-[#6b1a2c] px-2.5 py-0.5 sm:py-1 font-caps text-[9px] font-bold uppercase tracking-wider text-[#fbf7ef] hover:bg-[#4c1220] transition-colors cursor-pointer"
                    >
                      Reservar ↗
                    </button>
                    <button
                      type="button"
                      onClick={() => jumpToBeat(hasNext ? beatIdx + 1 : 0)}
                      aria-label="Pasar a la siguiente hoja"
                      className="inline-flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full border border-[#6b1a2c]/30 text-xs font-bold text-[#6b1a2c] hover:bg-[#6b1a2c] hover:text-[#fbf7ef] transition-colors cursor-pointer"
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
          className="group absolute bottom-0 right-0 z-20 h-6 w-6 sm:h-7 sm:w-7 cursor-pointer"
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
          ? "h-full max-h-[470px] max-w-[366px]"
          : "max-w-[445px] xl:max-w-[475px] h-[555px] max-h-[calc(100svh-140px)]"
      }`}
      style={{ perspective: "1600px", WebkitPerspective: "1600px" }}
    >
      {/* Luxury Burgundy Leather Menu Cover Backing behind the turning cotton page */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute ${
          isMobile ? "-inset-2 rounded-[20px]" : "-inset-3 rounded-[22px]"
        } border border-[#b9803a]/40`}
        style={{
          background: "linear-gradient(145deg, #4b1523 0%, #320c16 55%, #230810 100%)",
          boxShadow:
            "0 30px 64px -18px rgba(18, 10, 8, 0.5), inset 0 1px 0 rgba(224, 154, 67, 0.28)",
          transform: isMobile
            ? "none"
            : `rotateZ(${flip.activeBeat % 2 === 0 ? -1.4 : 1.1}deg)`,
          transition: "transform 620ms cubic-bezier(0.45, 0, 0.55, 1)",
        }}
      >
        <div className="absolute inset-1.5 rounded-[15px] border border-dashed border-[#b9803a]/30" />
      </div>

      {/* Stacked Underlying Cotton Paper Sheet Edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[15px] bg-[#e5d8c2] border border-[#bfa98c]/50"
        style={{
          transform: isMobile
            ? "translate3d(3px, 3px, 0)"
            : `translate3d(5px, 4px, 0) rotateZ(${flip.activeBeat % 2 === 0 ? -0.8 : 1.5}deg)`,
          transition: "transform 620ms cubic-bezier(0.45, 0, 0.55, 1)",
        }}
      />

      {/* 3D Flipping Physical Menu Page (180° Y-Axis Turn, iOS-Safari Safe) */}
      <div
        className="v20-3d-card relative w-full h-full"
        style={{
          transform: isMobile
            ? `rotateY(${flip.angle}deg)`
            : `rotateY(${flip.angle}deg) rotateZ(${flip.activeBeat % 2 === 0 ? -1.4 : 1.1}deg)`,
          transition: "transform 620ms cubic-bezier(0.45, 0, 0.55, 1)",
        }}
      >
        {/* FRONT SHEET (strictly hidden whenever visibleFace !== "front") */}
        <div
          className="v20-3d-face-front absolute inset-0"
          style={{
            visibility: frontVisible ? "visible" : "hidden",
            opacity: frontVisible ? 1 : 0,
            pointerEvents: frontVisible ? "auto" : "none",
          }}
        >
          {renderMenuSheet(flip.frontBeat, frontVisible, isMobile)}
        </div>

        {/* BACK SHEET (180° Y-Flip, strictly hidden whenever visibleFace !== "back") */}
        <div
          className="v20-3d-face-back absolute inset-0"
          style={{
            visibility: backVisible ? "visible" : "hidden",
            opacity: backVisible ? 1 : 0,
            pointerEvents: backVisible ? "auto" : "none",
          }}
        >
          {renderMenuSheet(flip.backBeat, backVisible, isMobile)}
        </div>
      </div>
    </div>
  );

  return (
    <section
      id="carta-interactiva"
      ref={sectionRef}
      className="relative h-[460vh] lg:h-[400vh] transition-colors duration-700"
      style={{ backgroundColor: current.bg }}
    >
      {/* Unified Sticky Viewport Stage for BOTH Mobile & Desktop (scrolls through all 6 pages before exiting) */}
      <div className="sticky top-[74px] h-[calc(100svh-74px)] w-full overflow-hidden">
        {/* Concentric subtle radial rings (onejobs.io / Stride aesthetic) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            backgroundImage: current.dark
              ? "repeating-radial-gradient(circle at 50% 50%, rgba(224,154,67,0.13) 0 1px, transparent 1px 64px)"
              : "repeating-radial-gradient(circle at 50% 50%, rgba(24,24,27,0.07) 0 1px, transparent 1px 64px)",
            maskImage: "radial-gradient(circle at 50% 50%, black 24%, transparent 72%)",
            WebkitMaskImage: "radial-gradient(circle at 50% 50%, black 24%, transparent 72%)",
          }}
        />

        {/* Giant Outlined Background Numeral (01 - 06) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center select-none font-condensed font-bold text-[220px] sm:text-[290px] lg:text-[340px] xl:text-[410px] leading-none transition-all duration-700"
          style={{
            WebkitTextStroke: current.dark
              ? "2px rgba(224,154,67,0.2)"
              : "2px rgba(24,24,27,0.12)",
            color: "transparent",
          }}
        >
          {current.num}
        </div>

        {/* ===================== DESKTOP 3-COLUMN STAGE (>= 1024px) ===================== */}
        <div className="hidden lg:flex relative z-10 h-full items-center">
          <div className="wrap w-full grid grid-cols-12 items-center gap-6">
            {/* LEFT: Headline, Caption, Sound Toggle & In-Place CTAs */}
            <div className="col-span-4 space-y-5">
              <div className="space-y-2">
                <span
                  className="block font-mono text-xs font-bold uppercase tracking-[0.16em]"
                  style={{ color: current.eyebrowColor }}
                >
                  LA CARTA 20SOBRE20 · {current.num} / 06
                </span>
                {/* 6-segment scroll progress rail */}
                <div className="flex max-w-[210px] gap-1.5">
                  {MENU_BEATS.map((b, idx) => (
                    <span
                      key={b.id}
                      className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                        idx <= flip.activeBeat
                          ? current.dark
                            ? "bg-[#e09a43]"
                            : "bg-[#6b1a2c]"
                          : current.dark
                            ? "bg-white/15"
                            : "bg-black/12"
                      }`}
                    />
                  ))}
                </div>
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
                  <span>{soundEnabled ? "Sonido de hoja: ON" : "Sonido de hoja: OFF"}</span>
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

            {/* RIGHT: Vertical 6-Icon Circular Stepper */}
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

        {/* ===================== MOBILE & TABLET STICKY 6-PAGE STAGE (< 1024px) ===================== */}
        <div className="flex lg:hidden relative z-10 h-full flex-col justify-between px-3.5 pt-2.5 pb-[72px]">
          {/* Compact Mobile Header + 6-Step Progress + Horizontal Category Pills */}
          <div className="w-full max-w-[390px] mx-auto space-y-2 shrink-0">
            <div className="flex items-center justify-between gap-2">
              <span
                className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] shrink-0"
                style={{ color: current.eyebrowColor }}
              >
                CARTA · {current.num}/06
              </span>

              {/* 6-step scroll progress indicator */}
              <div className="flex flex-1 gap-1 max-w-[120px]">
                {MENU_BEATS.map((b, idx) => (
                  <span
                    key={b.id}
                    className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                      idx <= flip.activeBeat
                        ? current.dark
                          ? "bg-[#e09a43]"
                          : "bg-[#6b1a2c]"
                        : current.dark
                          ? "bg-white/20"
                          : "bg-black/15"
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label={soundEnabled ? "Silenciar sonido de hoja" : "Activar sonido de hoja"}
                  className={`inline-flex items-center gap-1 rounded-full border px-2 py-1 font-mono text-[9.5px] font-bold cursor-pointer ${
                    current.dark
                      ? "border-[#e09a43]/40 text-[#efe3cf] bg-white/10"
                      : "border-[#6b1a2c]/25 text-[#3d251e] bg-white/85"
                  }`}
                >
                  <span>{soundEnabled ? "🔊" : "🔇"}</span>
                </button>
                <button
                  type="button"
                  onClick={openWhatsAppSelection}
                  className={`rounded-full px-2.5 py-1 font-mono text-[9.5px] font-bold cursor-pointer ${
                    current.dark
                      ? "bg-[#e09a43] text-[#141110]"
                      : "bg-[#6b1a2c] text-[#fbf7ef]"
                  }`}
                >
                  {selectedList.length > 0 ? `S/${totalSelectedPrice}` : "Reservar"}
                </button>
              </div>
            </div>

            {/* Horizontal 6-Category Pills */}
            <div
              ref={mobilePillsRef}
              className="v20-no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5"
            >
              {MENU_BEATS.map((b, idx) => {
                const active = idx === flip.activeBeat;
                return (
                  <button
                    key={b.id}
                    ref={(el) => {
                      mobilePillBtnRefs.current[idx] = el;
                    }}
                    type="button"
                    onClick={() => jumpToBeat(idx)}
                    className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[10px] font-bold border transition-all cursor-pointer shrink-0 ${
                      active
                        ? current.dark
                          ? "bg-[#e09a43] text-[#141110] border-[#e09a43]"
                          : "bg-[#6b1a2c] text-[#fbf7ef] border-[#6b1a2c]"
                        : current.dark
                          ? "bg-white/10 text-white/80 border-white/15"
                          : "bg-white/85 text-[#18181b]/80 border-black/10"
                    }`}
                  >
                    {b.icon("w-3 h-3")}
                    <span>{b.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center Realistic Leather Folio + 3D Turning Cotton Paper Sheet */}
          <div className="flex-1 min-h-0 flex items-center justify-center py-2.5 px-2">
            {renderLeatherFolioStage(true)}
          </div>

          {/* Subtle scroll-progress cue on bottom-left (leaving bottom-right 100% clear for El Parrillero IA) */}
          <div className="w-full max-w-[390px] mx-auto flex items-center justify-start shrink-0">
            <span
              className={`font-mono text-[9.5px] font-semibold uppercase tracking-wider ${
                current.dark ? "text-[#e09a43]/90" : "text-[#6b1a2c]/80"
              }`}
            >
              {flip.activeBeat < MENU_BEATS.length - 1
                ? "↓ Desliza para voltear toda la carta"
                : "↓ Última hoja · sigue bajando"}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
