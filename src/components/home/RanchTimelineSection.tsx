"use client";

import dynamic from "next/dynamic";

const CurvedGallery3D = dynamic(() => import("./CurvedGallery3D"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[82vh] min-h-[560px] max-h-[820px] w-full items-center justify-center rounded-[2rem] border border-[#f6ecdc]/18 bg-[#FCEFE2] text-[#2E120D]">
      <div className="text-center space-y-2 px-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#6B1A2C]">
          veinte sobre veinte · Galería 3D
        </p>
        <p className="font-editorial text-2xl sm:text-3xl font-medium">
          Preparando nuestro recorrido de origen…
        </p>
      </div>
    </div>
  ),
});

export default function RanchTimelineSection() {
  return (
    <section id="historia" className="v20-wood-surface-alt py-10 sm:py-16 text-[#f6ecdc]">
      <div className="wrap">
        <CurvedGallery3D />
      </div>
    </section>
  );
}
