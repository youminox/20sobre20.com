"use client";

import { useEffect, useRef, useState } from "react";
import { RESTAURANT } from "@/lib/site";

export default function LocationAndChannelsSection() {
  const mapCardRef = useRef<HTMLDivElement | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);

  useEffect(() => {
    const el = mapCardRef.current;
    if (!el || mapLoaded) return;
    if (typeof IntersectionObserver === "undefined") {
      setMapLoaded(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMapLoaded(true);
          observer.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [mapLoaded]);

  return (
    <section
      id="ubicacion"
      className="v20-wood-surface border-t border-[#f6ecdc]/12 py-16 sm:py-24 text-[#f6ecdc]"
    >
      <div className="wrap space-y-12">
        {/* Channels Bar: Store 20sobre20.pe + Delivery + WhatsApp */}
        <div className="v20-wood-card grid gap-6 lg:grid-cols-12 items-center rounded-[2rem] border p-6 sm:p-10">
          <div className="lg:col-span-6 space-y-4">
            <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b9803a]">
              En Mesa, Delivery o En Tu Parrilla
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-medium">
              Lleva nuestros cortes Angus al vacío a casa.
            </h2>
            <p className="text-sm leading-relaxed text-[#a89d92]">
              Además de recibirte en nuestro salón en Punta Hermosa, puedes pedir platos listos por
              PedidosYa o comprar nuestros cortes de ternera Angus empacados al vacío en nuestra
              tienda oficial para encender tu propia parrilla.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href={RESTAURANT.whatsappReserveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#efe3cf] px-5 py-2.5 text-xs font-bold text-[#16120f] hover:bg-white transition-colors"
              >
                💬 Reservar WhatsApp
              </a>
              <a
                href={RESTAURANT.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#b9803a] bg-[#b9803a]/15 px-5 py-2.5 text-xs font-bold text-[#e09a43] hover:bg-[#b9803a]/28 transition-colors"
              >
                🥩 Tienda 20sobre20.pe ↗
              </a>
              <a
                href={RESTAURANT.pedidosYaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#efe3cf]/25 px-5 py-2.5 text-xs font-semibold text-[#efe3cf] hover:border-[#efe3cf] transition-colors"
              >
                🛵 Pedir por PedidosYa
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="overflow-hidden rounded-2xl border border-[#efe3cf]/12 bg-[#0c0b0b] aspect-[4/3]">
              <img
                src="/media/pe-hero-parrilla.webp"
                alt="Corte de ternera Angus 20sobre20 empacado al vacío sobre madera"
                width={640}
                height={480}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-2xl border border-[#efe3cf]/12 bg-[#0c0b0b] aspect-[4/3]">
              <img
                src="/media/pe-carne-4c07.webp"
                alt="Bisteck de cuadril Angus con sello 20sobre20"
                width={640}
                height={480}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Single Unified Location Card with Integrated Google Maps */}
        <div
          ref={mapCardRef}
          className="v20-wood-card grid lg:grid-cols-12 overflow-hidden rounded-[2rem] border"
        >
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 space-y-5">
            <div className="space-y-4">
              <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b9803a]">
                Visítanos en el Sur Chico
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl font-medium">
                Punta Hermosa, Lima.
              </h2>
              <p className="text-sm text-[#a89d92]">
                {RESTAURANT.address} · {RESTAURANT.referenceLocation}
              </p>

              <div className="rounded-2xl border border-[#efe3cf]/10 bg-[#0e0c0b] p-4 space-y-2">
                <p className="font-caps text-[10px] font-bold uppercase tracking-[0.18em] text-[#e09a43]">
                  Horarios de Atención
                </p>
                {RESTAURANT.hours.map((h) => (
                  <div
                    key={h.days}
                    className="flex items-center justify-between text-xs sm:text-sm"
                  >
                    <span className="text-[#a89d92]">{h.days}</span>
                    <span className="font-mono font-semibold text-[#efe3cf]">{h.time}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs text-[#a89d92]">
                <span className="rounded-full bg-[#6b1a2c] px-3 py-1 font-mono font-bold text-[#efe3cf]">
                  ★ {RESTAURANT.rating} ({RESTAURANT.reviewCount} reseñas en Google)
                </span>
                <span>📞 {RESTAURANT.phoneDisplay}</span>
                <span>☎️ {RESTAURANT.landlineDisplay}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={RESTAURANT.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-xl bg-[#efe3cf] px-4 py-3 text-center text-xs font-bold text-[#16120f] hover:bg-white transition-colors"
              >
                Cómo llegar en Google Maps
              </a>
              <a
                href={RESTAURANT.wazeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-xl border border-[#efe3cf]/25 px-4 py-3 text-center text-xs font-bold text-[#efe3cf] hover:border-[#b9803a] hover:text-[#e09a43] transition-colors"
              >
                Abrir en Waze
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 relative min-h-[250px] sm:min-h-[320px] lg:min-h-[390px] border-t lg:border-t-0 lg:border-l border-[#f6ecdc]/14 bg-[#26160f]">
            {mapLoaded ? (
              <iframe
                title="Mapa de ubicación de 20sobre20 en Punta Hermosa"
                src={RESTAURANT.mapsEmbedUrl}
                className="h-full w-full min-h-[250px] sm:min-h-[320px] lg:min-h-[390px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            ) : (
              <div
                aria-hidden="true"
                className="flex h-full min-h-[250px] sm:min-h-[320px] lg:min-h-[390px] w-full items-center justify-center bg-[#26160f] text-xs font-mono text-[#c7b49e]/65"
              >
                Cargando mapa de Punta Hermosa…
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
