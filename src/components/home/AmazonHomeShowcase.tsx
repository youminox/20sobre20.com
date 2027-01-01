"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  AMAZON_TAG_ES,
  buildAmazonUrl,
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonBundle,
  formatFetchedAtEs,
  type AmazonBundleResponse,
  type AmazonLiveProduct,
} from "@/lib/amazon-creators-client";

interface StarGrillGear {
  id: string;
  name: string;
  category: string;
  badge: string;
  icon: string;
  highlight: string;
  spec: string;
  asinES: string;
  queryES: string;
  queryUS: string;
  guideSlug: string;
  guideLabel: string;
}

const STAR_GRILL_GEAR: StarGrillGear[] = [
  {
    id: "meater-pro",
    name: "MEATER Plus / Pro Termómetro Inalámbrico",
    category: "Control de Cocción",
    badge: "Clava el punto exacto",
    icon: "🌡️",
    highlight: "Sonda 100 % sin cables para medir el corazón de cortes gruesos al grado exacto.",
    spec: "Bluetooth / App guiada · Alta temperatura",
    asinES: "B07H8WTFHW",
    queryES: "MEATER Plus termometro carne inalambrico",
    queryUS: "MEATER Plus wireless smart meat thermometer",
    guideSlug: "meater-pro-termometro-inalambrico-analisis",
    guideLabel: "Leer análisis MEATER",
  },
  {
    id: "weber-master-touch",
    name: "Weber Master-Touch GBS E-5750 (57 cm)",
    category: "Parrillas de Carbón",
    badge: "Estándar de brasa",
    icon: "🔥",
    highlight: "Control real de dos zonas de calor directo e indirecto para bifes, ribeye y costillares.",
    spec: "Acero vitrificado · Parrilla 57 cm GBS",
    asinES: "B07KL9P8J2",
    queryES: "Weber Master-Touch GBS E-5750 57 cm",
    queryUS: "Weber Master-Touch 22 inch charcoal grill",
    guideSlug: "mejores-kamados-ceramicos",
    guideLabel: "Ver guía de carbón y kamados",
  },
  {
    id: "lodge-l10sk3",
    name: "Lodge L10SK3 Sartén Hierro Fundido",
    category: "Hierro Fundido",
    badge: "Costra Maillard",
    icon: "🍳",
    highlight: "Retención térmica extrema para sellar cortes madurados y smash burgers sobre brasa o cocina.",
    spec: "Hierro colado precurado · Apta brasa y horno",
    asinES: "B00006JSUB",
    queryES: "Lodge L10SK3 sarten hierro fundido",
    queryUS: "Lodge cast iron skillet L10SK3",
    guideSlug: "lodge-l10sk3-sarten-hierro-fundido-analisis",
    guideLabel: "Leer análisis Lodge",
  },
  {
    id: "weber-rapidfire",
    name: "Weber Rapidfire Chimenea de Encendido",
    category: "Fuego y Accesorios",
    badge: "Brasa sin químicos",
    icon: "🪵",
    highlight: "Enciende carbón vegetal o briquetas en 15 minutos sin alcohol ni líquidos que alteren el sabor.",
    spec: "Acero aluminizado · Doble asa de seguridad",
    asinES: "B000WEOQV8",
    queryES: "Weber Rapidfire chimenea encendido carbon",
    queryUS: "Weber Rapidfire chimney starter",
    guideSlug: "mejores-accesorios-de-parrilla",
    guideLabel: "Ver accesorios esenciales",
  },
];

export default function AmazonHomeShowcase() {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [bundle, setBundle] = useState<AmazonBundleResponse | null>(null);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const [selectedVarAsin, setSelectedVarAsin] = useState<string | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("v20-region-change", onChange);
    return () => window.removeEventListener("v20-region-change", onChange);
  }, []);

  useEffect(() => {
    if (region !== "ES") {
      setBundle(null);
      return;
    }
    let cancelled = false;
    fetchAmazonBundle({
      asins: STAR_GRILL_GEAR.map((g) => g.asinES),
      searchQueries: STAR_GRILL_GEAR.map((g) => g.queryES),
      variationAsin: STAR_GRILL_GEAR[0].asinES,
      country: "ES",
      partnerTag: AMAZON_TAG_ES,
    }).then((res) => {
      if (!cancelled) setBundle(res);
    });
    return () => {
      cancelled = true;
    };
  }, [region]);

  const enriched = useMemo(() => {
    return STAR_GRILL_GEAR.map((gear, idx) => {
      const searchHits: AmazonLiveProduct[] =
        region === "ES" && bundle?.searches?.[gear.queryES]
          ? bundle.searches[gear.queryES]
          : [];
      const itemHit =
        region === "ES" && bundle?.items?.[gear.asinES]
          ? bundle.items[gear.asinES]
          : null;
      const liveItem = itemHit || searchHits[0] || null;
      const variations =
        idx === 0 && region === "ES" && bundle?.variations && bundle.variations.length > 1
          ? bundle.variations
          : [];
      const activeVar =
        variations.length > 1 && selectedVarAsin
          ? variations.find((v) => v.asin === selectedVarAsin) || null
          : null;
      const inStockAlternatives = searchHits
        .filter((h) => h.in_stock && !h.is_out_of_stock && h.asin !== liveItem?.asin)
        .slice(0, 2);

      return { gear, liveItem, variations, activeVar, inStockAlternatives };
    });
  }, [region, bundle, selectedVarAsin]);

  const anyLivePrice =
    region === "ES" &&
    enriched.some((e) => Boolean(e.activeVar?.price_display || e.liveItem?.price_display));
  const fetchedLabel = useMemo(() => {
    if (!anyLivePrice) return null;
    const first = enriched.find((e) => e.liveItem?.fetched_at)?.liveItem?.fetched_at;
    return formatFetchedAtEs(first);
  }, [anyLivePrice, enriched]);

  const handleRegionChange = (next: AmazonStoreRegion) => {
    setRegion(next);
    setUserAmazonRegion(next);
  };

  return (
    <section
      id="equipamiento-parrillero"
      className="border-t border-[#f6ecdc]/12 bg-[#1c120d] py-16 sm:py-20 text-[#f6ecdc]"
    >
      <div className="wrap">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e09a43]">
              Cuaderno del Parrillero · Equipamiento Recomendado
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium text-[#efe3cf]">
              Lleva el rigor de nuestra brasa a tu casa.
            </h2>
            <p className="mt-2 max-w-2xl text-xs sm:text-sm text-[#b8aca0]">
              Selección curada de parrillas, termómetros, hierro fundido y accesorios de encendido
              evaluados por el equipo editorial de 20sobre20.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              role="group"
              aria-label="Seleccionar tienda Amazon"
              className="inline-flex rounded-full border border-[#efe3cf]/20 bg-[#120c09] p-0.5 text-[11px] font-bold"
            >
              <button
                type="button"
                onClick={() => handleRegionChange("ES")}
                className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                  region === "ES"
                    ? "bg-[#b9803a] text-[#140d0a]"
                    : "text-[#efe3cf]/75 hover:text-[#efe3cf]"
                }`}
              >
                🇪🇸 Amazon ES
              </button>
              <button
                type="button"
                onClick={() => handleRegionChange("US")}
                className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                  region === "US"
                    ? "bg-[#b9803a] text-[#140d0a]"
                    : "text-[#efe3cf]/75 hover:text-[#efe3cf]"
                }`}
              >
                🌎 US/Latam
              </button>
            </div>

            <div
              role="group"
              aria-label="Vista de vitrina"
              className="inline-flex rounded-full border border-[#efe3cf]/20 bg-[#120c09] p-0.5 text-[11px] font-bold"
            >
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                  viewMode === "cards"
                    ? "bg-[#efe3cf] text-[#16120f]"
                    : "text-[#efe3cf]/75 hover:text-[#efe3cf]"
                }`}
              >
                Tarjetas
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                  viewMode === "table"
                    ? "bg-[#efe3cf] text-[#16120f]"
                    : "text-[#efe3cf]/75 hover:text-[#efe3cf]"
                }`}
              >
                Tabla
              </button>
            </div>

            <Link
              href="/guias/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#b9803a]/50 px-4 py-1.5 text-xs font-semibold text-[#e09a43] hover:bg-[#b9803a]/15 transition-colors"
            >
              Ver 300+ guías →
            </Link>
          </div>
        </div>

        {viewMode === "cards" ? (
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {enriched.map(({ gear, liveItem, variations, activeVar, inStockAlternatives }) => {
              const isEsLive = region === "ES" && Boolean(liveItem);
              const imgUrl =
                isEsLive && !failedImgs[gear.id]
                  ? activeVar?.image_url ||
                    liveItem?.image_large_url ||
                    liveItem?.image_medium_url ||
                    null
                  : null;
              const priceDisplay = isEsLive
                ? activeVar?.price_display ?? liveItem?.price_display ?? null
                : null;
              const listPrice = isEsLive
                ? activeVar?.list_price_display ?? liveItem?.list_price_display ?? null
                : null;
              const savingsPct = isEsLive
                ? activeVar?.savings_percentage ?? liveItem?.savings_percentage ?? null
                : null;
              const inStock = isEsLive
                ? Boolean(activeVar ? activeVar.in_stock : liveItem?.in_stock)
                : false;
              const outOfStock = isEsLive
                ? Boolean(activeVar ? activeVar.is_out_of_stock : liveItem?.is_out_of_stock)
                : false;

              const href =
                isEsLive && (activeVar?.detail_page_url || liveItem?.detail_page_url)
                  ? activeVar?.detail_page_url || liveItem?.detail_page_url || ""
                  : buildAmazonUrl(
                      {
                        queryES: gear.queryES,
                        queryUS: gear.queryUS,
                        asinES: gear.asinES,
                      },
                      region
                    );

              return (
                <article
                  key={gear.id}
                  className="flex flex-col justify-between overflow-hidden rounded-3xl border border-[#f6ecdc]/14 bg-[#261811] p-5 shadow-md transition-colors hover:border-[#b9803a]/55"
                >
                  <div>
                    {/* White-framed HD photo when live ES image arrives; clean icon fallback otherwise */}
                    {imgUrl ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="mb-4 flex h-40 w-full items-center justify-center rounded-2xl border border-[#e7dccb] bg-white p-3"
                      >
                        <img
                          src={imgUrl}
                          alt={activeVar?.title || liveItem?.title || gear.name}
                          loading="lazy"
                          onError={() =>
                            setFailedImgs((prev) => ({ ...prev, [gear.id]: true }))
                          }
                          className="max-h-full max-w-full object-contain"
                        />
                      </a>
                    ) : (
                      <div className="mb-4 flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#b9803a]/35 bg-[#18100c] text-xl">
                          {gear.icon}
                        </span>
                        <span className="rounded-full bg-[#6b1a2c] px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#efe3cf]">
                          {gear.badge}
                        </span>
                      </div>
                    )}

                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#e09a43]">
                      {gear.category}
                    </p>
                    <h3 className="mt-1 font-editorial text-lg font-semibold leading-snug text-[#efe3cf]">
                      {gear.name}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#b8aca0]">{gear.highlight}</p>
                    <p className="mt-2.5 font-mono text-[10.5px] text-[#9c8f83]">{gear.spec}</p>

                    {/* Strict Hybrid Mode live EUR pricing ONLY when ES + live price_display */}
                    {region === "ES" && priceDisplay && (
                      <div className="mt-3.5 rounded-2xl border border-[#f6ecdc]/10 bg-[#19100b] p-3">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <span className="font-mono text-xl font-extrabold text-[#efe3cf]">
                            {priceDisplay}
                          </span>
                          {listPrice && listPrice !== priceDisplay && (
                            <span className="font-mono text-[11px] text-[#958a80] line-through">
                              {listPrice}
                            </span>
                          )}
                          {typeof savingsPct === "number" && savingsPct > 0 && (
                            <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                              -{savingsPct}%
                            </span>
                          )}
                        </div>
                        {inStock && !outOfStock && (
                          <span className="mt-1 inline-block font-mono text-[10.5px] font-bold text-emerald-400">
                            ✓ En stock en Amazon ES
                          </span>
                        )}
                      </div>
                    )}

                    {region === "ES" && outOfStock && (
                      <div className="mt-3 rounded-2xl border border-amber-400/50 bg-amber-950/50 p-2.5 text-[11px] text-amber-200">
                        <p className="font-bold">⚠️ Temporalmente sin stock</p>
                        {inStockAlternatives.length > 0 && (
                          <div className="mt-1.5 space-y-1">
                            {inStockAlternatives.map((alt) => (
                              <a
                                key={alt.asin}
                                href={
                                  alt.detail_page_url ||
                                  `https://www.amazon.es/dp/${alt.asin}?tag=${AMAZON_TAG_ES}`
                                }
                                target="_blank"
                                rel="nofollow sponsored noopener noreferrer"
                                className="block truncate underline text-[#fde68a] hover:text-white"
                              >
                                → {alt.title || "Ver alternativa en stock"}
                                {alt.price_display ? ` (${alt.price_display})` : ""}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    )}

                    {variations.length > 1 && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {variations.slice(0, 4).map((v) => {
                          const active = (activeVar?.asin || liveItem?.asin) === v.asin;
                          return (
                            <button
                              key={v.asin}
                              type="button"
                              onClick={() => setSelectedVarAsin(v.asin)}
                              className={`rounded-lg border px-2 py-1 text-[10px] font-semibold cursor-pointer ${
                                active
                                  ? "border-[#e09a43] bg-[#b9803a] text-[#140d0a]"
                                  : "border-[#efe3cf]/20 bg-[#18100c] text-[#efe3cf]/85 hover:border-[#b9803a]"
                              }`}
                            >
                              {v.label}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  <div className="mt-5 space-y-2 border-t border-[#f6ecdc]/10 pt-4">
                    <a
                      href={href}
                      target="_blank"
                      rel="nofollow sponsored noopener noreferrer"
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-[#6b1a2c] px-4 py-2.5 text-xs font-bold text-[#efe3cf] hover:bg-[#822137] transition-colors"
                    >
                      <span>
                        {region === "ES" && priceDisplay
                          ? "Ver oferta en Amazon ES →"
                          : region === "ES"
                            ? "Ver precio en Amazon ES →"
                            : "Ver en Amazon USA/Latam →"}
                      </span>
                    </a>
                    <Link
                      href={`/${gear.guideSlug}/`}
                      className="block text-center text-[11px] font-semibold text-[#b8aca0] hover:text-[#e09a43] transition-colors"
                    >
                      {gear.guideLabel}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 w-full overflow-x-auto rounded-3xl border border-[#f6ecdc]/14 bg-[#261811]">
            <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
              <thead className="bg-[#120c09] text-[#e09a43]">
                <tr>
                  <th className="px-4 py-3.5 font-semibold">Equipamiento</th>
                  <th className="px-4 py-3.5 font-semibold">Categoría</th>
                  <th className="px-4 py-3.5 font-semibold">Especificación clave</th>
                  {anyLivePrice && (
                    <th className="px-4 py-3.5 font-semibold">Precio Amazon ES</th>
                  )}
                  <th className="px-4 py-3.5 text-right font-semibold">Amazon</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f6ecdc]/10">
                {enriched.map(({ gear, liveItem, activeVar }) => {
                  const isEsLive = region === "ES" && Boolean(liveItem);
                  const priceDisplay = isEsLive
                    ? activeVar?.price_display ?? liveItem?.price_display ?? null
                    : null;
                  const savingsPct = isEsLive
                    ? activeVar?.savings_percentage ?? liveItem?.savings_percentage ?? null
                    : null;
                  const href =
                    isEsLive && (activeVar?.detail_page_url || liveItem?.detail_page_url)
                      ? activeVar?.detail_page_url || liveItem?.detail_page_url || ""
                      : buildAmazonUrl(
                          { queryES: gear.queryES, queryUS: gear.queryUS, asinES: gear.asinES },
                          region
                        );
                  return (
                    <tr key={gear.id} className="hover:bg-[#1e130d]">
                      <td className="px-4 py-3.5 font-editorial font-semibold text-[#efe3cf]">
                        {gear.icon} {gear.name}
                      </td>
                      <td className="px-4 py-3.5 text-[#b8aca0]">{gear.category}</td>
                      <td className="px-4 py-3.5 text-[#b8aca0]">{gear.spec}</td>
                      {anyLivePrice && (
                        <td className="px-4 py-3.5 whitespace-nowrap font-mono">
                          {priceDisplay ? (
                            <span className="inline-flex items-center gap-1.5">
                              <strong className="text-[#efe3cf]">{priceDisplay}</strong>
                              {typeof savingsPct === "number" && savingsPct > 0 && (
                                <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                  -{savingsPct}%
                                </span>
                              )}
                            </span>
                          ) : (
                            <span className="text-[#958a80]">Ver en Amazon</span>
                          )}
                        </td>
                      )}
                      <td className="px-4 py-3.5 text-right whitespace-nowrap">
                        <a
                          href={href}
                          target="_blank"
                          rel="nofollow sponsored noopener noreferrer"
                          className="inline-flex rounded-full bg-[#6b1a2c] px-3.5 py-1.5 text-xs font-bold text-[#efe3cf] hover:bg-[#822137]"
                        >
                          Ver en Amazon →
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        <p className="mt-5 text-[11px] text-[#8d8075]">
          {fetchedLabel
            ? `Precios y disponibilidad de Amazon España actualizados el ${fetchedLabel} (hora peninsular). Sujetos a cambios. En calidad de Afiliado de Amazon, 20sobre20.com obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables.`
            : "En calidad de Afiliado de Amazon, 20sobre20.com obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables sin coste adicional para ti."}
        </p>
      </div>
    </section>
  );
}
