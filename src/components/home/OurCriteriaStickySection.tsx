"use client";

import { useEffect, useRef } from "react";

interface CriteriaStep {
  num: string;
  label: string;
  hallmark: string;
  title: string;
  body: string;
  detail: string;
  image: string;
  alt: string;
  accentBg: string;
}

const CRITERIA_STEPS: CriteriaStep[] = [
  {
    num: "01",
    label: "ORIGEN",
    hallmark: "DESDE 2015",
    title: "Terneras Angus y Hereford",
    body: "Una producción que nace del conocimiento ganadero y del seguimiento individual de cada lote en nuestros corrales propios, seleccionando genética superior desde el nacimiento.",
    detail: "Producción Exclusiva (máximo marmoleo) · Angus Reserva (equilibrio perfecto)",
    image: "/media/ig-10-angus-retrato.webp",
    alt: "Ternera Angus de la ganadería 20sobre20",
    accentBg: "linear-gradient(145deg, #43281b 0%, #311d13 100%)",
  },
  {
    num: "02",
    label: "SELECCIÓN",
    hallmark: "PIEZA POR PIEZA",
    title: "Marmoleo y conformación pieza por pieza",
    body: "Evaluamos cobertura de grasa, infiltración intramuscular y aptitud de cada corte antes de aprobarlo. Solo las piezas con veta uniforme llegan a nuestra carta.",
    detail: "Clasificación manual corte a corte · Infiltración intramuscular verificada",
    image: "/media/pe-corte-dsc9918.webp",
    alt: "Selección de corte marmoleado sobre madera rústica",
    accentBg: "linear-gradient(145deg, #492a1c 0%, #341e14 100%)",
  },
  {
    num: "03",
    label: "TRAZABILIDAD",
    hallmark: "180+ DÍAS",
    title: "Cada corte tiene una historia real",
    body: "Desde nuestros corrales hasta tu mesa en Punta Hermosa, registramos identificación, raza, edad y dieta balanceada de granos y fibra durante más de 180 días.",
    detail: "Registro por arete y lote · Trazabilidad 100% desde el establo",
    image: "/media/ig-11-ganadero-corral.webp",
    alt: "Ganadero en el corral junto al ganado Angus de 20sobre20",
    accentBg: "linear-gradient(145deg, #4e2b1d 0%, #371e15 100%)",
  },
  {
    num: "04",
    label: "MADURACIÓN",
    hallmark: "DRY-AGED 21 DÍAS",
    title: "21 días de maduración seca",
    body: "Nuestros cortes nacionales reposan en cámara controlada durante 21 días en seco para evaporar humedad, concentrar el carácter de la carne y lograr una costra caramelizada perfecta al fuego.",
    detail: "Cámara dry-aged controlada · Textura profunda y terneza superior",
    image: "/media/pe-corte-dsc9960.webp",
    alt: "Veta y textura de corte madurado 21 días en seco",
    accentBg: "linear-gradient(145deg, #54281f 0%, #381a15 100%)",
  },
];

export default function OurCriteriaStickySection() {
  const deckRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);

  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    let ticking = false;
    const n = CRITERIA_STEPS.length;

    const update = () => {
      ticking = false;
      const rect = deck.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight * 0.65);
      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));

      for (let i = 0; i < n; i++) {
        const card = cardRefs.current[i];
        const img = imgRefs.current[i];
        if (!card) continue;

        const targetScale = 1 - (n - 1 - i) * 0.032;
        const start = i / n;
        const localT =
          i === n - 1 ? 0 : Math.min(1, Math.max(0, (progress - start) / Math.max(0.01, 1 - start)));
        const scale = 1 + (targetScale - 1) * localT;
        const brightness = 1 - localT * 0.16;

        card.style.transform = `scale(${scale.toFixed(4)})`;
        card.style.filter = `brightness(${brightness.toFixed(3)})`;

        if (img) {
          const imgScale = 1.07 - localT * 0.07;
          img.style.transform = `scale(${imgScale.toFixed(4)})`;
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section className="v20-wood-surface border-t border-[#f6ecdc]/12 py-14 sm:py-20 text-[#f6ecdc]">
      {/* IMPORTANT: no overflow-hidden on ancestors so position:sticky works natively */}
      <div className="wrap">
        <div className="max-w-3xl">
          <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e09a43]">
            Nuestro Criterio · Los 4 Pilares
          </p>
          <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium leading-[1.08] text-[#f6ecdc]">
            La carne antes del fuego.
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#d4c2ae]">
            La experiencia comienza mucho antes de encender la parrilla. Desliza para recorrer el
            mazo de pilares que define cada corte en 20sobre20.
          </p>
        </div>

        {/* MotionSites Sticky Stacking Deck: all 4 sticky cards MUST be direct siblings in one shared container */}
        <div
          ref={deckRef}
          data-testid="criteria-stack-deck"
          className="relative mt-8 sm:mt-11 space-y-10 sm:space-y-16 pb-6"
        >
          {CRITERIA_STEPS.map((step, i) => {
            const stickyTopPx = 86 + i * 36;
            return (
              <article
                key={step.num}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                data-testid={`criteria-card-${step.num}`}
                style={{
                  top: `${stickyTopPx}px`,
                  zIndex: 10 + i,
                  background: step.accentBg,
                  transformOrigin: "top center",
                }}
                className="sticky overflow-hidden rounded-[1.75rem] sm:rounded-[2.25rem] border border-[#f6ecdc]/22 shadow-[0_22px_55px_rgba(12,6,3,0.62)] will-change-transform"
              >
                {/* Always-visible 36px Deck Crest Bar so stacked cards peek cleanly above */}
                <div className="flex h-10 items-center justify-between gap-3 border-b border-[#f6ecdc]/12 bg-[#25150e]/90 px-4 sm:px-7">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="inline-flex h-6 w-7 shrink-0 items-center justify-center rounded-md bg-[#6b1a2c] font-mono text-[11px] font-bold text-[#f6ecdc]">
                      {step.num}
                    </span>
                    <span className="font-caps text-[10.5px] font-bold uppercase tracking-[0.2em] text-[#e09a43] shrink-0">
                      {step.label}
                    </span>
                    <span className="hidden sm:inline truncate font-editorial text-xs text-[#d4c2ae]/85">
                      · {step.title}
                    </span>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#e09a43]/35 bg-[#e09a43]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wide text-[#f0b45d]">
                    {step.hallmark}
                  </span>
                </div>

                {/* Unified Compact Card Content: Integrated Photo + Editorial Copy */}
                <div className="grid lg:grid-cols-12 items-stretch">
                  {/* Mobile top photo / Desktop right photo (strict height so every card matches identically) */}
                  <div className="lg:order-2 lg:col-span-5 p-3 pb-0 lg:p-5 lg:pl-0">
                    <div className="relative h-[185px] sm:h-[235px] lg:h-[320px] w-full overflow-hidden rounded-2xl border border-[#f6ecdc]/15 bg-[#1b0f0a]">
                      <img
                        ref={(el) => {
                          imgRefs.current[i] = el;
                        }}
                        src={step.image}
                        alt={step.alt}
                        width={720}
                        height={540}
                        loading="lazy"
                        className="h-full w-full object-cover will-change-transform"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#190e09]/55 via-transparent to-transparent" />
                    </div>
                  </div>

                  {/* Editorial Copy */}
                  <div className="relative lg:order-1 lg:col-span-7 flex flex-col justify-between p-5 sm:p-7 lg:p-8">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-5 top-2 hidden sm:block font-condensed text-[112px] font-bold leading-none text-[#f6ecdc]/[0.05] select-none"
                    >
                      {step.num}
                    </span>

                    <div className="relative z-10">
                      <h3 className="font-editorial text-xl sm:text-3xl font-medium leading-[1.15] text-[#f6ecdc]">
                        {step.title}
                      </h3>
                      <p className="mt-2 sm:mt-3.5 text-xs sm:text-[15px] leading-relaxed text-[#d7c4ae]">
                        {step.body}
                      </p>
                    </div>

                    <div className="relative z-10 mt-4 sm:mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between border-t border-[#f6ecdc]/12 pt-3">
                      <p className="text-[11px] sm:text-xs font-medium text-[#f0b45d]/95">
                        {step.detail}
                      </p>
                      <div
                        aria-label={`Pilar ${i + 1} de ${CRITERIA_STEPS.length}`}
                        className="flex items-center gap-1.5 shrink-0"
                      >
                        {CRITERIA_STEPS.map((dot, idx) => (
                          <span
                            key={dot.num}
                            className={`h-1.5 rounded-full transition-all ${
                              idx === i ? "w-6 bg-[#e09a43]" : "w-1.5 bg-[#f6ecdc]/25"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
