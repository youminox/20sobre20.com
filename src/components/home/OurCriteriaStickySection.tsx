"use client";

import { useState } from "react";

const CRITERIA_STEPS = [
  {
    num: "01",
    label: "ORIGEN",
    title: "Terneras Angus y Hereford",
    body: "Una producción que nace del conocimiento ganadero y del seguimiento individual de cada lote en nuestros corrales desde 2015.",
    detail: "Producción Exclusiva (máximo marmoleo) · Angus Reserva (marmoleo equilibrado)",
    image: "/media/ig-10-angus-retrato.webp",
    alt: "Ternera Angus de la ganadería 20sobre20",
  },
  {
    num: "02",
    label: "SELECCIÓN",
    title: "Marmoleo y conformación pieza por pieza",
    body: "Evaluamos cobertura de grasa, infiltración intramuscular y aptitud de cada pieza antes de incorporarla a la carta del restaurante.",
    detail: "Solo los cortes de mayor infiltración ingresan a Producción Exclusiva",
    image: "/media/pe-corte-dsc9918.webp",
    alt: "Selección de corte marmoleado sobre madera rústica",
  },
  {
    num: "03",
    label: "TRAZABILIDAD",
    title: "Cada corte tiene una historia real",
    body: "Desde nuestra ganadería hasta tu mesa en Punta Hermosa, registramos identificación, raza, edad y alimentación de cada lote.",
    detail: "Seguimiento completo por lote · 180+ días de alimentación balanceada",
    image: "/media/ig-11-ganadero-corral.webp",
    alt: "Ganadero en el corral junto al ganado Angus de 20sobre20",
  },
  {
    num: "04",
    label: "MADURACIÓN",
    title: "21 días de maduración seca",
    body: "Nuestros cortes nacionales reposan en cámara controlada durante 21 días en seco para evaporar humedad, concentrar sabor y lograr terneza superior.",
    detail: "Cámara dry-aged controlada · Textura profunda y costra caramelizada",
    image: "/media/pe-corte-dsc9960.webp",
    alt: "Veta y textura de corte madurado 21 días en seco",
  },
];

export default function OurCriteriaStickySection() {
  const [active, setActive] = useState(0);
  const current = CRITERIA_STEPS[active];

  return (
    <section className="v20-wood-surface border-t border-[#f6ecdc]/12 py-16 sm:py-24 text-[#f6ecdc]">
      <div className="wrap grid gap-10 lg:grid-cols-12 lg:items-start">
        {/* Left Sticky Narrative & Visual */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div>
            <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e09a43]">
              Nuestro Criterio
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium leading-[1.08]">
              La carne antes del fuego.
            </h2>
            <p className="mt-3 text-sm text-[#d4c2ae]">
              La experiencia comienza mucho antes de encender la parrilla. Selecciona cada pilar
              para conocer nuestro método.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#f6ecdc]/18 bg-[#3b2418] shadow-2xl">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                key={current.image}
                src={current.image}
                alt={current.alt}
                width={720}
                height={540}
                loading="lazy"
                className="h-full w-full object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0c0b0b] via-[#0c0b0b]/60 to-transparent p-5">
                <span className="font-mono text-xs font-bold text-[#e09a43]">
                  {current.num} · {current.label}
                </span>
                <p className="mt-1 text-xs text-[#efe3cf]/90">{current.detail}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Interactive 4-Step Cards */}
        <div className="lg:col-span-7 space-y-4">
          {CRITERIA_STEPS.map((step, idx) => {
            const isSelected = active === idx;
            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setActive(idx)}
                onMouseEnter={() => setActive(idx)}
                className={`w-full text-left rounded-3xl border p-6 sm:p-7 transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? "border-[#e09a43] bg-[#462c1e] shadow-[0_14px_38px_rgba(18,10,5,0.45)]"
                    : "border-[#f6ecdc]/14 bg-[#382217]/85 hover:border-[#f6ecdc]/32"
                }`}
              >
                <div className="flex items-start gap-4 sm:gap-6">
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl font-editorial text-xl font-semibold transition-colors ${
                      isSelected
                        ? "bg-[#6b1a2c] text-[#f6ecdc]"
                        : "bg-[#2a1910] text-[#cbb8a3]"
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="flex-1">
                    <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e09a43]">
                      {step.label}
                    </p>
                    <h3 className="mt-1 font-editorial text-xl sm:text-2xl font-medium text-[#f6ecdc]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#d4c2ae]">{step.body}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
