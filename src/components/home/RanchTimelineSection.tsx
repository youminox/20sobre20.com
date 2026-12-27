"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { playPageFlipSound, setupPageFlipAudioUnlock } from "@/lib/page-flip-sound";

function IconBookOpen({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  );
}

function IconChevronLeft({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function IconChevronRight({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function IconSeal({ className = "h-3 w-3" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2 14.9 8.6 22 9.3 16.6 14 18.2 21 12 17.3 5.8 21 7.4 14 2 9.3 9.1 8.6 12 2Z" />
    </svg>
  );
}

interface BookChapter {
  roman: string;
  pageNumber: string;
  year: string;
  pillLabel: string;
  title: string;
  subtitle: string;
  text: string;
  caption: string;
  stamp: string;
  image: string;
  alt: string;
}

const CHAPTERS: BookChapter[] = [
  {
    roman: "I",
    pageNumber: "01",
    year: "2015",
    pillLabel: "2015",
    title: "Ganaderos por origen",
    subtitle: "El nacimiento del hato propio",
    text: "Iniciamos la crianza y selección de ganado Angus y Hereford, aprendiendo que una gran carne nace del cuidado diario, la paciencia y el respeto en cada etapa del animal.",
    caption: "Crianza propia Angus — lote 061",
    stamp: "ORIGEN PROPIO · 2015",
    image: "/media/ig-02-ganado-angus.webp",
    alt: "Ganado Angus de crianza propia de 20sobre20",
  },
  {
    roman: "II",
    pageNumber: "02",
    year: "180+ días",
    pillLabel: "180+ días",
    title: "Alimentación y crianza",
    subtitle: "Control total de cada ternera",
    text: "Nuestras terneras crecen bajo manejo controlado con dieta balanceada de granos y fibra durante 180 días o más. Cada animal conserva identificación, raza y edad.",
    caption: "Seguimiento en establo · Raza, dieta y edad",
    stamp: "DIETA BALANCEADA · 180+ DÍAS",
    image: "/media/ig-06-trazabilidad-establo.webp",
    alt: "Trazabilidad en el establo propio de 20sobre20",
  },
  {
    roman: "III",
    pageNumber: "03",
    year: "Arete 0572",
    pillLabel: "Arete 0572",
    title: "Trazabilidad real por ejemplar",
    subtitle: "Identificación desde el campo",
    text: "Cada ejemplar del hato lleva su registro individual como el arete 0572. Así garantizamos transparencia absoluta sobre su genética, manejo y fecha exacta de maduración.",
    caption: "Trazabilidad real · arete 0572",
    stamp: "TRAZABILIDAD REAL · 100%",
    image: "/media/ig-08-ganadero-0572.webp",
    alt: "Ganadero junto a ejemplar Angus identificado con arete 0572",
  },
  {
    roman: "IV",
    pageNumber: "04",
    year: "2021",
    pillLabel: "2021",
    title: "Nace 20sobre20 en Punta Hermosa",
    subtitle: "Del campo directo al Sur Chico",
    text: "Abrimos las puertas de veinte sobre veinte en el Sur Chico junto a nuestro equipo de cocina y sala para llevar nuestra historia ganadera directamente a la parrilla y compartirla en mesa.",
    caption: "Nuestro equipo de cocina y sala · Punta Hermosa",
    stamp: "PUNTA HERMOSA · KM 41.5",
    image: "/media/ig-03-equipo-fachada.webp",
    alt: "Equipo de cocina y servicio frente a la fachada de 20sobre20",
  },
  {
    roman: "V",
    pageNumber: "05",
    year: "21 días",
    pillLabel: "21 días",
    title: "Maduración seca por lote",
    subtitle: "Concentración de sabor y terneza",
    text: "Evaluamos conformación, cobertura de grasa y marmoleo de cada pieza, madurando en seco nuestros cortes nacionales durante 21 días en cámara controlada antes de tocar la brasa.",
    caption: "Cámara dry-aged · Selección corte a corte",
    stamp: "DRY-AGED · 21 DÍAS",
    image: "/media/ig-01-cortes-fuego.webp",
    alt: "Cortes marmoleados madurados listos para la parrilla",
  },
  {
    roman: "VI",
    pageNumber: "06",
    year: "Marmoleo",
    pillLabel: "Marmoleo",
    title: "Veta de Producción Exclusiva",
    subtitle: "Infiltración intramuscular seleccionada",
    text: "Solo las piezas con marmoleo fino y cobertura uniforme ingresan a nuestra línea Producción Exclusiva, logrando esa jugosidad mantequillosa que distingue cada corte al sellarse.",
    caption: "Marmoleo Producción Exclusiva",
    stamp: "PRODUCCIÓN EXCLUSIVA",
    image: "/media/pe-corte-dsc9960.webp",
    alt: "Corte de carne con marmoleo de Producción Exclusiva 20sobre20",
  },
  {
    roman: "VII",
    pageNumber: "07",
    year: "Al vacío",
    pillLabel: "Al vacío",
    title: "Selección en madera para casa",
    subtitle: "El mismo estándar en tu parrilla",
    text: "Empacamos al vacío cortes seleccionados de nuestra propia ganadería para que puedas llevar la experiencia de 20sobre20 a tu parrilla en casa con idéntica terneza y frescura.",
    caption: "Selección en madera y vacío · 20sobre20.pe",
    stamp: "CORTES AL VACÍO · TIENDA",
    image: "/media/pe-corte-dsc9918.webp",
    alt: "Selección de cortes Angus en madera y empaque al vacío",
  },
  {
    roman: "VIII",
    pageNumber: "08",
    year: "A la brasa",
    pillLabel: "A la brasa",
    title: "Bife de Chorizo al punto en mesa",
    subtitle: "Costra caramelizada y centro jugoso",
    text: "Sellamos a fuego vivo para crear una costra dorada y aromática mientras preservamos el punto exacto que prefieres: azul, jugoso o término medio, reposado antes del corte final.",
    caption: "Bife de Chorizo al punto en mesa",
    stamp: "FUEGO VIVO · AL PUNTO",
    image: "/media/ig-09-corte-mesa.webp",
    alt: "Bife de Chorizo servido al punto en mesa en 20sobre20",
  },
  {
    roman: "IX",
    pageNumber: "09",
    year: "Autoría",
    pillLabel: "Autoría",
    title: "Ribeye Angus sobre risotto de setas",
    subtitle: "Fuego, cocina y producto local",
    text: "Nuestra cocina combina cortes nobles de la casa con guarniciones de autor como el risotto cremoso de setas, logrando equilibrio entre el humo de la brasa y la suavidad en boca.",
    caption: "Ribeye Angus sobre risotto de setas",
    stamp: "COCINA DE FUEGO Y AUTOR",
    image: "/media/ig-07-ribeye-risotto.webp",
    alt: "Ribeye Angus sobre risotto de setas servido en 20sobre20",
  },
  {
    roman: "X",
    pageNumber: "10",
    year: "El Sur",
    pillLabel: "El Sur",
    title: "Cada noche en Punta Hermosa",
    subtitle: "Hospitalidad frente a la brasa",
    text: "Madera cálida, copas de vino, brasas encendidas y mesas largas junto al mar. Así cerramos cada jornada en Punta Hermosa, honrando el viaje completo de la crianza a tu mesa.",
    caption: "Noche en Punta Hermosa · veinte sobre veinte",
    stamp: "NOCHES EN EL SUR CHICO",
    image: "/media/ig-12-fachada-noche.webp",
    alt: "Fachada iluminada de noche en 20sobre20 Punta Hermosa",
  },
];

const TOTAL_ROMAN = "X";

interface TurnAnimation {
  from: number;
  to: number;
  dir: "next" | "prev";
  pastMidpoint: boolean;
}

const TURN_DURATION_MS = 620;
const TURN_MIDPOINT_MS = 310;

const PAPER_BG_STYLE = {
  backgroundColor: "#f7f1e3",
  backgroundImage:
    "radial-gradient(ellipse at 25% 18%, rgba(255,255,255,0.72), transparent 62%), radial-gradient(ellipse at 82% 88%, rgba(185,128,58,0.11), transparent 64%), repeating-linear-gradient(0deg, rgba(110,82,56,0.018) 0px, rgba(110,82,56,0.018) 1px, transparent 1px, transparent 5px)",
};

function BrassCorner({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const classes: Record<typeof position, string> = {
    tl: "left-3 top-3 border-l-2 border-t-2 rounded-tl-sm",
    tr: "right-3 top-3 border-r-2 border-t-2 rounded-tr-sm",
    bl: "left-3 bottom-3 border-l-2 border-b-2 rounded-bl-sm",
    br: "right-3 bottom-3 border-r-2 border-b-2 rounded-br-sm",
  };
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute h-4 w-4 border-[#d9a452]/75 ${classes[position]}`}
    />
  );
}

function LeftPhotoPage({
  chapter,
  onPrev,
  onZoom,
  canPrev,
  interactive = true,
}: {
  chapter: BookChapter;
  onPrev?: () => void;
  onZoom?: (chapter: BookChapter) => void;
  canPrev?: boolean;
  interactive?: boolean;
}) {
  return (
    <div
      style={PAPER_BG_STYLE}
      className="relative flex h-full w-full flex-col justify-between px-7 py-6 text-[#231712] select-none"
    >
      {/* Inner cream-gold hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 rounded-[4px] border border-[#b9803a]/30"
      />
      {/* Spine shadow on right inner edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#2b1a11]/22 via-[#2b1a11]/7 to-transparent"
      />

      {/* Running book header */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#b9803a]/25 pb-2">
        <span className="font-caps text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7a2335]">
          Crónica & Archivo · 20sobre20
        </span>
        <span className="font-mono text-[10px] font-semibold text-[#8c6b48]">
          {chapter.year}
        </span>
      </div>

      {/* Framed vintage photograph */}
      <div className="relative z-10 my-auto py-3">
        <div className="relative rounded-[6px] border border-[#c7a97e]/75 bg-[#fcf8ef] p-2.5 shadow-[0_12px_26px_rgba(43,26,17,0.16)]">
          {/* Corner photo mounts */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1.5 top-1.5 z-20 h-3 w-3 border-l-2 border-t-2 border-[#b9803a]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-1.5 top-1.5 z-20 h-3 w-3 border-r-2 border-t-2 border-[#b9803a]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 left-1.5 z-20 h-3 w-3 border-b-2 border-l-2 border-[#b9803a]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1.5 right-1.5 z-20 h-3 w-3 border-b-2 border-r-2 border-[#b9803a]"
          />

          <div className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-[#2b1a11]">
            <img
              src={chapter.image}
              alt={chapter.alt}
              width={640}
              height={480}
              className="h-full w-full object-cover"
            />
            <span className="absolute left-2.5 top-2.5 rounded-full border border-[#e09a43]/70 bg-[#24150e]/85 px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-wide text-[#f4c070] shadow-md">
              {chapter.year}
            </span>
            {interactive && onZoom ? (
              <button
                type="button"
                onClick={() => onZoom(chapter)}
                aria-label={`Ampliar fotografía: ${chapter.caption}`}
                className="absolute bottom-2.5 right-2.5 rounded-full border border-[#f6ecdc]/40 bg-[#24150e]/82 px-2.5 py-1 font-mono text-[10px] font-semibold text-[#f6ecdc] backdrop-blur-xs transition hover:border-[#e09a43] hover:text-[#f4c070] cursor-pointer"
              >
                Ampliar ↗
              </button>
            ) : null}
          </div>

          <p className="mt-2.5 text-center font-editorial text-xs italic text-[#5e4736]">
            {chapter.caption}
          </p>
        </div>
      </div>

      {/* Footer folio & quick Prev button */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#b9803a]/25 pt-2.5 text-[11px] text-[#7a6049]">
        {interactive ? (
          <button
            type="button"
            onClick={onPrev}
            disabled={!canPrev}
            className="inline-flex items-center gap-1 rounded-full border border-[#b9803a]/40 bg-[#efe5d2]/85 px-2.5 py-1 font-caps text-[10px] font-semibold uppercase tracking-[0.14em] text-[#5e1726] transition hover:bg-[#e7d7bc] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
          >
            <IconChevronLeft className="h-3.5 w-3.5" />
            Anterior
          </button>
        ) : (
          <span className="font-caps text-[10px] uppercase tracking-[0.14em] text-[#8c6b48]">
            Archivo de Origen
          </span>
        )}
        <span className="font-mono text-[10px] tracking-[0.16em] text-[#8c6b48]">
          LÁM. {chapter.pageNumber}
        </span>
      </div>
    </div>
  );
}

function RightStoryPage({
  chapter,
  index,
  total,
  onNext,
  onPrev,
  canNext,
  canPrev,
  interactive = true,
}: {
  chapter: BookChapter;
  index: number;
  total: number;
  onNext?: () => void;
  onPrev?: () => void;
  canNext?: boolean;
  canPrev?: boolean;
  interactive?: boolean;
}) {
  const firstLetter = chapter.text.charAt(0);
  const restText = chapter.text.slice(1);
  const totalPadded = String(total).padStart(2, "0");

  return (
    <div
      style={PAPER_BG_STYLE}
      className="relative flex h-full w-full flex-col justify-between px-8 py-6 text-[#231712] select-none"
    >
      {/* Inner cream-gold hairline frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3.5 rounded-[4px] border border-[#b9803a]/30"
      />
      {/* Spine shadow on left inner edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#2b1a11]/24 via-[#2b1a11]/8 to-transparent"
      />

      {/* Top running folio */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#b9803a]/25 pb-2">
        <span className="font-caps text-[10px] font-bold uppercase tracking-[0.22em] text-[#6b1a2c]">
          Capítulo {chapter.roman} de {TOTAL_ROMAN}
        </span>
        <span className="font-editorial text-xs italic text-[#7a6049]">
          De la crianza a la parrilla
        </span>
      </div>

      {/* Main editorial story with burgundy Drop Cap */}
      <div className="relative z-10 my-auto py-3">
        <p className="font-caps text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9b6628]">
          {chapter.subtitle}
        </p>
        <h3 className="mt-1.5 font-editorial text-2xl lg:text-[28px] font-semibold leading-[1.15] text-[#24150e]">
          {chapter.title}
        </h3>

        <div className="my-3.5 flex items-center gap-2">
          <span className="h-[1px] w-10 bg-[#b9803a]/70" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#6b1a2c]" />
          <span className="h-[1px] flex-1 bg-[#b9803a]/25" />
        </div>

        <p className="text-[14.5px] leading-[1.72] text-[#3a281d]">
          <span className="float-left mr-2.5 mt-0.5 flex h-12 w-11 items-center justify-center rounded-[4px] border border-[#6b1a2c]/30 bg-[#6b1a2c] font-editorial text-3xl font-semibold leading-none text-[#f7f1e3] shadow-sm">
            {firstLetter}
          </span>
          {restText}
        </p>

        {/* Wax / ink hallmark stamp */}
        <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#6b1a2c]/30 bg-[#6b1a2c]/[0.07] px-3 py-1">
          <IconSeal className="h-3 w-3 text-[#6b1a2c]" />
          <span className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#6b1a2c]">
            {chapter.stamp}
          </span>
        </div>
      </div>

      {/* Bottom pagination bar + folded corner */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#b9803a]/25 pt-2.5">
        <span className="font-mono text-[11px] font-medium text-[#7a6049]">
          Pág. {chapter.pageNumber} de {totalPadded}
        </span>

        {interactive ? (
          <div className="flex items-center gap-2">
            {index > 0 && !canNext ? (
              <button
                type="button"
                onClick={onPrev}
                disabled={!canPrev}
                className="inline-flex items-center gap-1 rounded-full border border-[#6b1a2c]/35 bg-[#efe5d2] px-3 py-1 font-caps text-[10px] font-semibold uppercase tracking-[0.14em] text-[#6b1a2c] transition hover:bg-[#e5d4b6] cursor-pointer"
              >
                <IconChevronLeft className="h-3.5 w-3.5" />
                Volver
              </button>
            ) : null}
            <button
              type="button"
              onClick={onNext}
              disabled={!canNext}
              className="inline-flex items-center gap-1 rounded-full bg-[#6b1a2c] px-3.5 py-1.5 font-caps text-[10px] font-semibold uppercase tracking-[0.15em] text-[#f7f1e3] shadow-sm transition hover:bg-[#842238] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              {canNext ? "Pasar hoja" : "Última hoja"}
              <IconChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <span className="font-caps text-[10px] uppercase tracking-[0.14em] text-[#6b1a2c]">
            Pasar hoja ›
          </span>
        )}
      </div>

      {/* Subtle folded page corner */}
      {interactive && canNext ? (
        <button
          type="button"
          onClick={onNext}
          aria-label="Pasar a la siguiente página del libro"
          title="Pasar hoja"
          className="group absolute bottom-0 right-0 z-20 h-9 w-9 overflow-hidden focus:outline-none cursor-pointer"
        >
          <span
            aria-hidden="true"
            className="block h-full w-full bg-gradient-to-tl from-[#d8c4a0] via-[#eadbc0] to-[#f7f1e3] shadow-[-2px_-2px_5px_rgba(43,26,17,0.18)] transition-transform duration-300 group-hover:scale-110"
            style={{ clipPath: "polygon(100% 0, 0 100%, 100% 100%)" }}
          />
        </button>
      ) : null}
    </div>
  );
}

function MobileAlbumPage({
  chapter,
  total,
  onPrev,
  onNext,
  onZoom,
  canPrev,
  canNext,
  interactive = true,
}: {
  chapter: BookChapter;
  total: number;
  onPrev?: () => void;
  onNext?: () => void;
  onZoom?: (chapter: BookChapter) => void;
  canPrev?: boolean;
  canNext?: boolean;
  interactive?: boolean;
}) {
  const firstLetter = chapter.text.charAt(0);
  const restText = chapter.text.slice(1);
  const totalPadded = String(total).padStart(2, "0");

  return (
    <div
      style={PAPER_BG_STYLE}
      className="relative flex w-full flex-col rounded-[10px] border border-[#c7a97e]/70 px-4 py-3.5 text-[#231712] shadow-[inset_0_0_22px_rgba(92,62,38,0.08)] select-none"
    >
      {/* Top folio */}
      <div className="flex items-center justify-between border-b border-[#b9803a]/25 pb-1.5">
        <span className="font-caps text-[9px] font-bold uppercase tracking-[0.2em] text-[#6b1a2c]">
          Capítulo {chapter.roman} de {TOTAL_ROMAN}
        </span>
        <span className="font-mono text-[10px] font-bold text-[#9b6628]">{chapter.year}</span>
      </div>

      {/* Framed chapter photo */}
      <div className="mt-2.5 rounded-[5px] border border-[#c7a97e]/70 bg-[#fcf8ef] p-1.5 shadow-sm">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[3px] bg-[#2b1a11]">
          <img
            src={chapter.image}
            alt={chapter.alt}
            width={640}
            height={400}
            className="h-full w-full object-cover"
          />
          <span className="absolute left-2 top-2 rounded-full border border-[#e09a43]/70 bg-[#24150e]/85 px-2 py-0.5 font-mono text-[10px] font-bold text-[#f4c070]">
            {chapter.year}
          </span>
          {interactive && onZoom ? (
            <button
              type="button"
              onClick={() => onZoom(chapter)}
              aria-label={`Ampliar fotografía: ${chapter.caption}`}
              className="absolute bottom-2 right-2 rounded-full border border-[#f6ecdc]/35 bg-[#24150e]/80 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-[#f6ecdc] cursor-pointer"
            >
              Ampliar ↗
            </button>
          ) : null}
        </div>
      </div>

      {/* Stitched book crease divider */}
      <div className="my-2.5 flex items-center gap-2">
        <span className="h-[1px] flex-1 border-b border-dashed border-[#b9803a]/50" />
        <span className="h-1.5 w-1.5 rotate-45 bg-[#6b1a2c]" />
        <span className="h-[1px] flex-1 border-b border-dashed border-[#b9803a]/50" />
      </div>

      {/* Story content */}
      <h3 className="font-editorial text-lg font-semibold leading-tight text-[#24150e]">
        {chapter.title}
      </h3>
      <p className="mt-1.5 text-[12.5px] leading-[1.52] text-[#3a281d]">
        <span className="float-left mr-2 mt-0.5 flex h-8 w-8 items-center justify-center rounded-[3px] bg-[#6b1a2c] font-editorial text-xl font-semibold leading-none text-[#f7f1e3]">
          {firstLetter}
        </span>
        {restText}
      </p>

      {/* Bottom controls */}
      <div className="mt-3 flex items-center justify-between border-t border-[#b9803a]/25 pt-2.5">
        {interactive ? (
          <button
            type="button"
            onClick={onPrev}
            disabled={!canPrev}
            className="inline-flex items-center gap-0.5 rounded-full border border-[#b9803a]/45 bg-[#efe5d2] px-2.5 py-1 font-caps text-[10px] font-semibold uppercase tracking-[0.12em] text-[#5e1726] transition hover:bg-[#e5d4b6] disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
          >
            <IconChevronLeft className="h-3.5 w-3.5" />
            Anterior
          </button>
        ) : (
          <span className="font-caps text-[10px] text-[#8c6b48]">‹ Anterior</span>
        )}

        <span className="font-mono text-[10px] font-semibold text-[#7a6049]">
          {chapter.pageNumber} / {totalPadded}
        </span>

        {interactive ? (
          <button
            type="button"
            onClick={onNext}
            disabled={!canNext}
            className="inline-flex items-center gap-0.5 rounded-full bg-[#6b1a2c] px-3 py-1 font-caps text-[10px] font-semibold uppercase tracking-[0.12em] text-[#f7f1e3] shadow-sm transition hover:bg-[#842238] disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
          >
            Pasar hoja
            <IconChevronRight className="h-3.5 w-3.5" />
          </button>
        ) : (
          <span className="font-caps text-[10px] text-[#6b1a2c]">Pasar hoja ›</span>
        )}
      </div>
    </div>
  );
}

export default function RanchTimelineSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasAutoOpenedRef = useRef(false);
  const midTimerRef = useRef<number | null>(null);
  const endTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const [isBookOpen, setIsBookOpen] = useState(false);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [turnAnim, setTurnAnim] = useState<TurnAnimation | null>(null);
  const [zoomChapter, setZoomChapter] = useState<BookChapter | null>(null);

  const clearTurnTimers = useCallback(() => {
    if (midTimerRef.current !== null) {
      window.clearTimeout(midTimerRef.current);
      midTimerRef.current = null;
    }
    if (endTimerRef.current !== null) {
      window.clearTimeout(endTimerRef.current);
      endTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return setupPageFlipAudioUnlock();
  }, []);

  useEffect(() => {
    return () => clearTurnTimers();
  }, [clearTurnTimers]);

  // Auto-open hardcover smoothly once when scrolled into view (never locks vertical scroll)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    let openTimeout: number | null = null;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && !hasAutoOpenedRef.current) {
            hasAutoOpenedRef.current = true;
            openTimeout = window.setTimeout(() => {
              setIsBookOpen(true);
              playPageFlipSound(false, 0.72);
            }, 420);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (openTimeout !== null) window.clearTimeout(openTimeout);
    };
  }, []);

  const handleOpenBook = useCallback(
    (targetIdx?: number) => {
      hasAutoOpenedRef.current = true;
      clearTurnTimers();
      setTurnAnim(null);
      if (typeof targetIdx === "number") {
        setChapterIndex(targetIdx);
      }
      setIsBookOpen(true);
      playPageFlipSound(true, 0.85);
    },
    [clearTurnTimers]
  );

  const handleCloseBook = useCallback(() => {
    clearTurnTimers();
    setTurnAnim(null);
    setIsBookOpen(false);
    playPageFlipSound(true, 0.78);
  }, [clearTurnTimers]);

  const flipToChapter = useCallback(
    (targetIdx: number, directClick = true) => {
      if (targetIdx < 0 || targetIdx >= CHAPTERS.length) return;
      if (!isBookOpen) {
        handleOpenBook(targetIdx);
        return;
      }
      if (turnAnim || targetIdx === chapterIndex) return;

      const dir: "next" | "prev" = targetIdx > chapterIndex ? "next" : "prev";
      playPageFlipSound(directClick, 0.85);

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (prefersReduced) {
        setChapterIndex(targetIdx);
        return;
      }

      clearTurnTimers();
      setTurnAnim({
        from: chapterIndex,
        to: targetIdx,
        dir,
        pastMidpoint: false,
      });

      midTimerRef.current = window.setTimeout(() => {
        setTurnAnim((prev) => (prev ? { ...prev, pastMidpoint: true } : null));
      }, TURN_MIDPOINT_MS);

      endTimerRef.current = window.setTimeout(() => {
        setChapterIndex(targetIdx);
        setTurnAnim(null);
        midTimerRef.current = null;
        endTimerRef.current = null;
      }, TURN_DURATION_MS);
    },
    [chapterIndex, clearTurnTimers, handleOpenBook, isBookOpen, turnAnim]
  );

  const handleNext = useCallback(() => {
    if (chapterIndex < CHAPTERS.length - 1) {
      flipToChapter(chapterIndex + 1, true);
    }
  }, [chapterIndex, flipToChapter]);

  const handlePrev = useCallback(() => {
    if (chapterIndex > 0) {
      flipToChapter(chapterIndex - 1, true);
    }
  }, [chapterIndex, flipToChapter]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const t = e.touches[0];
    if (!t) return;
    touchStartXRef.current = t.clientX;
    touchStartYRef.current = t.clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartXRef.current;
    const startY = touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    if (startX === null || startY === null) return;

    const t = e.changedTouches[0];
    if (!t) return;
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;

    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const activeIndex = turnAnim ? turnAnim.to : chapterIndex;
  const activeChapter = CHAPTERS[chapterIndex];
  const baseLeftChapter =
    turnAnim && turnAnim.dir === "prev" ? CHAPTERS[turnAnim.to] : CHAPTERS[chapterIndex];
  const baseRightChapter =
    turnAnim && turnAnim.dir === "next" ? CHAPTERS[turnAnim.to] : CHAPTERS[chapterIndex];

  const desktopLeafChapter = turnAnim
    ? turnAnim.pastMidpoint
      ? CHAPTERS[turnAnim.to]
      : CHAPTERS[turnAnim.from]
    : null;

  const mobileDisplayChapter = turnAnim
    ? turnAnim.pastMidpoint
      ? CHAPTERS[turnAnim.to]
      : CHAPTERS[turnAnim.from]
    : activeChapter;

  return (
    <section
      ref={sectionRef}
      id="historia"
      className="v20-wood-surface-alt py-14 sm:py-20 text-[#f6ecdc]"
    >
      <div className="wrap">
        {/* Compact Top Header + Single-Row Scrollable Chapter Bookmarks */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e09a43]">
                Nuestra Historia & Galería · 10 Hojas Ilustradas
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium leading-[1.08] text-[#f6ecdc]">
                De la crianza a la parrilla.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#d4c2ae]">
                Recorre las 10 hojas ilustradas de nuestro libro: desde la ganadería propia Angus y
                Hereford hasta cada corte, plato y noche en Punta Hermosa.
              </p>
            </div>

            <button
              type="button"
              onClick={() => (isBookOpen ? handleCloseBook() : handleOpenBook())}
              className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#e09a43]/55 bg-[#3d2518]/90 px-3.5 py-1.5 font-caps text-[10px] font-semibold uppercase tracking-[0.15em] text-[#f4c070] transition hover:border-[#e09a43] hover:bg-[#4e2f1e] cursor-pointer"
            >
              <IconBookOpen className="h-3.5 w-3.5" />
              {isBookOpen ? "Cerrar libro" : "Abrir libro"}
            </button>
          </div>

          {/* Compact Single-Row Horizontal Scrollable Bookmark Strip */}
          <div className="v20-no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1">
            {CHAPTERS.map((chap, idx) => {
              const isSelected = isBookOpen && activeIndex === idx;
              return (
                <button
                  key={chap.pageNumber}
                  type="button"
                  onClick={() => flipToChapter(idx, true)}
                  className={`shrink-0 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition cursor-pointer ${
                    isSelected
                      ? "border-[#e09a43] bg-[#6b1a2c] text-[#f6ecdc] shadow-[0_6px_16px_rgba(107,26,44,0.45)]"
                      : "border-[#f6ecdc]/20 bg-[#2b1a11]/75 text-[#d7c4ae] hover:border-[#e09a43]/55 hover:text-[#f6ecdc]"
                  }`}
                >
                  {chap.pageNumber} · {chap.pillLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Interactive Book Stage */}
        <div className="v20-book-stage mt-7 sm:mt-9">
          {!isBookOpen ? (
            /* CLOSED EMBOSSED LEATHER HARDCOVER */
            <div className="v20-book-cover-anim mx-auto max-w-[345px] sm:max-w-[420px]">
              <button
                type="button"
                onClick={() => handleOpenBook()}
                className="group relative block w-full text-left focus:outline-none cursor-pointer"
                aria-label="Abrir el libro de historia y galería de 20sobre20"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-4 inset-x-4 h-7 rounded-full bg-black/55 blur-xl"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 right-0 top-2 w-3.5 translate-x-2 rounded-r-[6px] border-y border-r border-[#bda37e] bg-gradient-to-r from-[#dfd0b5] via-[#f4ead6] to-[#d9c7a8] shadow-md"
                />

                <div
                  className="relative overflow-hidden rounded-l-[8px] rounded-r-[16px] border border-[#d9a452]/50 px-7 py-10 sm:px-9 sm:py-12 shadow-[0_24px_55px_rgba(14,7,4,0.68)] transition-transform duration-500 group-hover:-translate-y-1"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 75% 22%, rgba(217,164,82,0.18), transparent 55%), linear-gradient(135deg, #5e1526 0%, #44101c 54%, #2d1215 100%)",
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 w-7 border-r border-[#d9a452]/30 bg-gradient-to-r from-[#240a10] via-[#4a1220] to-[#340c16]"
                  >
                    <span className="absolute inset-x-1 top-12 h-1.5 rounded-full bg-[#d9a452]/40" />
                    <span className="absolute inset-x-1 top-28 h-1.5 rounded-full bg-[#d9a452]/40" />
                    <span className="absolute inset-x-1 bottom-28 h-1.5 rounded-full bg-[#d9a452]/40" />
                    <span className="absolute inset-x-1 bottom-12 h-1.5 rounded-full bg-[#d9a452]/40" />
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-3.5 left-9 rounded-[6px] border border-[#d9a452]/55"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-5 left-[42px] rounded-[4px] border border-[#d9a452]/25"
                  />

                  <BrassCorner position="tr" />
                  <BrassCorner position="br" />

                  <div className="relative z-10 flex flex-col items-center pl-4 text-center">
                    <span className="font-caps text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e8be78]">
                      Edición Ilustrada · 10 Hojas
                    </span>

                    <div className="my-4 flex items-center gap-2.5">
                      <span className="h-[1px] w-8 bg-[#d9a452]/65" />
                      <span className="h-2 w-2 rotate-45 border border-[#e8be78] bg-[#6b1a2c]" />
                      <span className="h-[1px] w-8 bg-[#d9a452]/65" />
                    </div>

                    <p className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[0.04em] text-[#f7ecd7]">
                      VEINTE SOBRE VEINTE
                    </p>
                    <p className="mt-2 font-editorial text-base italic text-[#e8be78]">
                      Crónica Ganadera & Archivo
                    </p>
                    <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-[#d5bca0]">
                      Desde 2015 · Punta Hermosa
                    </p>

                    <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#e8be78]/75 bg-[#2a0c13]/80 px-5 py-2 font-caps text-[11px] font-semibold uppercase tracking-[0.18em] text-[#f7ecd7] shadow-lg transition group-hover:bg-[#e09a43] group-hover:text-[#1f120c]">
                      Abrir crónica →
                    </div>
                  </div>
                </div>
              </button>
            </div>
          ) : (
            /* OPEN INTERACTIVE 3D BOOK */
            <div className="v20-book-open-anim">
              {/* DESKTOP (>= 768px): REALISTIC TWO-PAGE HARDCOVER SPREAD */}
              <div className="relative mx-auto hidden max-w-[930px] md:block">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-5 inset-x-8 h-9 rounded-full bg-black/55 blur-xl"
                />

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-7 left-1/2 z-0 h-10 w-5 -translate-x-1/2 bg-gradient-to-b from-[#6b1a2c] to-[#4a101d] shadow-md"
                  style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)" }}
                />

                <div
                  className="relative z-10 rounded-[18px] border border-[#d9a452]/40 p-3 shadow-[0_28px_65px_rgba(12,6,3,0.72)]"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, #4b1220 0%, #5c1627 46%, #2b0b12 50%, #5c1627 54%, #4b1220 100%)",
                  }}
                >
                  <div className="relative rounded-[10px] border-x-[6px] border-b-[5px] border-[#dfd0b6] bg-[#e9dcc4] shadow-inner">
                    <div className="v20-book-stage relative grid h-[450px] lg:h-[470px] grid-cols-2 overflow-hidden rounded-[6px]">
                      {/* Base Left Page */}
                      <div className="relative h-full overflow-hidden">
                        <LeftPhotoPage
                          chapter={baseLeftChapter}
                          onPrev={handlePrev}
                          onZoom={setZoomChapter}
                          canPrev={chapterIndex > 0 && !turnAnim}
                        />
                      </div>

                      {/* Base Right Page */}
                      <div className="relative h-full overflow-hidden">
                        <RightStoryPage
                          chapter={baseRightChapter}
                          index={chapterIndex}
                          total={CHAPTERS.length}
                          onNext={handleNext}
                          onPrev={handlePrev}
                          canNext={chapterIndex < CHAPTERS.length - 1 && !turnAnim}
                          canPrev={chapterIndex > 0 && !turnAnim}
                        />
                      </div>

                      {/* Center Stitched Spine Gutter */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-7 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#23140d]/35 to-transparent"
                      >
                        <div className="mx-auto h-full w-[1px] border-l border-dashed border-[#f7f1e3]/35" />
                      </div>

                      {/* Animated 3D Spine-Hinged Turning Leaf */}
                      {turnAnim && desktopLeafChapter ? (
                        <div
                          key={`${turnAnim.from}-${turnAnim.to}-${turnAnim.dir}`}
                          className={`pointer-events-none absolute inset-y-0 z-30 w-1/2 overflow-hidden shadow-[0_14px_34px_rgba(22,11,6,0.42)] ${
                            turnAnim.dir === "next"
                              ? "left-1/2 v20-book-leaf-next"
                              : "left-0 v20-book-leaf-prev"
                          }`}
                          style={{
                            transformOrigin:
                              turnAnim.dir === "next" ? "left center" : "right center",
                          }}
                        >
                          <div
                            className="h-full w-full"
                            style={{
                              transform: turnAnim.pastMidpoint ? "scaleX(-1)" : "none",
                            }}
                          >
                            {turnAnim.dir === "next" ? (
                              turnAnim.pastMidpoint ? (
                                <LeftPhotoPage chapter={desktopLeafChapter} interactive={false} />
                              ) : (
                                <RightStoryPage
                                  chapter={desktopLeafChapter}
                                  index={turnAnim.from}
                                  total={CHAPTERS.length}
                                  interactive={false}
                                />
                              )
                            ) : turnAnim.pastMidpoint ? (
                              <RightStoryPage
                                chapter={desktopLeafChapter}
                                index={turnAnim.to}
                                total={CHAPTERS.length}
                                interactive={false}
                              />
                            ) : (
                              <LeftPhotoPage chapter={desktopLeafChapter} interactive={false} />
                            )}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>

              {/* MOBILE (< 768px): SINGLE COMPACT SWIPEABLE OPEN ALBUM BOOK (< 520px TALL) */}
              <div
                className="relative mx-auto max-w-[370px] md:hidden"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <div
                  className="relative rounded-[16px] border border-[#d9a452]/45 p-2 shadow-[0_18px_40px_rgba(12,6,3,0.68)]"
                  style={{
                    backgroundImage:
                      "linear-gradient(145deg, #5a1525 0%, #3d0f1a 55%, #2a1014 100%)",
                  }}
                >
                  <div className="v20-book-stage overflow-hidden rounded-[11px] border-b-[4px] border-[#dfd0b6] bg-[#e9dcc4]">
                    <div
                      key={
                        turnAnim
                          ? `mob-${turnAnim.from}-${turnAnim.to}-${turnAnim.dir}`
                          : `mob-idle-${chapterIndex}`
                      }
                      className={
                        turnAnim
                          ? turnAnim.dir === "next"
                            ? "v20-book-leaf-next"
                            : "v20-book-leaf-prev"
                          : ""
                      }
                      style={{ transformOrigin: "center center" }}
                    >
                      <div
                        style={{
                          transform: turnAnim?.pastMidpoint ? "scaleX(-1)" : "none",
                        }}
                      >
                        <MobileAlbumPage
                          chapter={mobileDisplayChapter}
                          total={CHAPTERS.length}
                          onPrev={handlePrev}
                          onNext={handleNext}
                          onZoom={setZoomChapter}
                          canPrev={chapterIndex > 0 && !turnAnim}
                          canNext={chapterIndex < CHAPTERS.length - 1 && !turnAnim}
                          interactive={!turnAnim}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="mt-2.5 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#cbb8a3]/85">
                  Desliza o toca “Pasar hoja” · Capítulo {activeChapter.roman} de {TOTAL_ROMAN}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Photo Zoom Lightbox for Book Illustrations */}
      {zoomChapter ? (
        <div
          role="dialog"
          aria-label={`Fotografía ampliada: ${zoomChapter.caption}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
          onClick={() => setZoomChapter(null)}
        >
          <div
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#f6ecdc]/20 bg-[#23150e] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={zoomChapter.image}
              alt={zoomChapter.alt}
              className="max-h-[72vh] w-full bg-[#160d09] object-contain"
            />
            <div className="flex items-center justify-between gap-3 px-5 py-3.5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#e09a43]">
                  Capítulo {zoomChapter.roman} · {zoomChapter.year}
                </p>
                <p className="text-xs sm:text-sm font-medium text-[#f6ecdc]">
                  {zoomChapter.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomChapter(null)}
                aria-label="Cerrar fotografía ampliada"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#6b1a2c] text-xs font-bold text-[#f6ecdc] hover:bg-[#8e243c] cursor-pointer"
              >
                ✕
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
