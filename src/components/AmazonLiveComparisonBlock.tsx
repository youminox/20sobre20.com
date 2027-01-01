"use client";

import { useEffect, useMemo, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import {
  AMAZON_TAG_ES,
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
import AmazonProductCard from "@/components/AmazonProductCard";
import AmazonButton from "@/components/AmazonButton";

interface AmazonLiveComparisonBlockProps {
  products: ArticleProduct[];
  heading: string;
}

export default function AmazonLiveComparisonBlock({
  products,
  heading,
}: AmazonLiveComparisonBlockProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [bundle, setBundle] = useState<AmazonBundleResponse | null>(null);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setRegion(detail);
    };
    window.addEventListener("v20-region-change", onChange);
    return () => window.removeEventListener("v20-region-change", onChange);
  }, []);

  const bundleSignature = useMemo(
    () =>
      products
        .map((p) => `${p.asinES || ""}|${p.queryES || p.name}`)
        .join("||"),
    [products]
  );

  useEffect(() => {
    if (region !== "ES" || products.length === 0) {
      setBundle(null);
      return;
    }

    let cancelled = false;
    const asins = products
      .map((p) => p.asinES)
      .filter((a): a is string => Boolean(a));
    const searchQueries = products
      .map((p) => (p.queryES || p.name || "").trim())
      .filter(Boolean);
    const firstVarAsin = asins[0] || "";

    fetchAmazonBundle({
      asins,
      searchQueries,
      variationAsin: firstVarAsin,
      country: "ES",
      partnerTag: AMAZON_TAG_ES,
    }).then((res) => {
      if (!cancelled) setBundle(res);
    });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [region, bundleSignature]);

  const resolvedRows = useMemo(() => {
    return products.map((product, idx) => {
      const queryKey = (product.queryES || product.name || "").trim();
      const searchHits: AmazonLiveProduct[] =
        region === "ES" && bundle?.searches?.[queryKey]
          ? bundle.searches[queryKey]
          : [];
      const byAsin =
        region === "ES" && product.asinES && bundle?.items?.[product.asinES.toUpperCase()]
          ? bundle.items[product.asinES.toUpperCase()]
          : null;
      const liveItem: AmazonLiveProduct | null = byAsin || searchHits[0] || null;
      const liveAlternatives = searchHits.filter(
        (h) => h.in_stock && !h.is_out_of_stock && h.asin !== liveItem?.asin
      );
      const isVarTarget =
        idx === 0 &&
        Boolean(product.asinES) &&
        Boolean(bundle?.variations && bundle.variations.length > 1);

      return {
        product,
        liveItem,
        liveAlternatives,
        variations: isVarTarget ? bundle?.variations || [] : [],
        dimensions: isVarTarget ? bundle?.dimensions || [] : [],
      };
    });
  }, [products, region, bundle]);

  const anyLivePrice =
    region === "ES" &&
    resolvedRows.some((r) => Boolean(r.liveItem?.price_display));
  const latestFetchedAt = useMemo(() => {
    if (!anyLivePrice) return null;
    const first = resolvedRows.find((r) => r.liveItem?.fetched_at)?.liveItem?.fetched_at;
    return formatFetchedAtEs(first);
  }, [anyLivePrice, resolvedRows]);

  const toggleRegion = (next: AmazonStoreRegion) => {
    setRegion(next);
    setUserAmazonRegion(next);
  };

  if (products.length === 0) return null;

  return (
    <section id="modelos-analizados" className="min-w-0 scroll-mt-24 space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h2 className="break-words font-editorial text-2xl sm:text-3xl font-bold text-[#1a1310]">
            {heading}
          </h2>
          <p className="mt-1 text-xs text-[#6e5f53]">
            {region === "ES"
              ? anyLivePrice
                ? "Mostrando disponibilidad y precios en vivo de Amazon España."
                : "Tienda activa: Amazon España (enlaces directos verificados)."
              : "Tienda activa: Amazon USA / Latam (sin precios estimados; consulta el precio exacto en Amazon)."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {/* Region Switcher Pill */}
          <div
            role="group"
            aria-label="Seleccionar tienda Amazon"
            className="inline-flex rounded-full border border-[#d6c7b2] bg-white p-0.5 text-[11px] font-bold"
          >
            <button
              type="button"
              onClick={() => toggleRegion("ES")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "ES"
                  ? "bg-[#6b1a2c] text-[#efe3cf]"
                  : "text-[#5a4a3f] hover:text-[#1a1310]"
              }`}
            >
              🇪🇸 ES
            </button>
            <button
              type="button"
              onClick={() => toggleRegion("US")}
              className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                region === "US"
                  ? "bg-[#6b1a2c] text-[#efe3cf]"
                  : "text-[#5a4a3f] hover:text-[#1a1310]"
              }`}
            >
              🌎 US/Latam
            </button>
          </div>

          {/* Tarjetas / Tabla Comparativa Toggle */}
          {products.length > 1 && (
            <div
              role="group"
              aria-label="Cambiar vista de productos"
              className="inline-flex rounded-full border border-[#d6c7b2] bg-white p-0.5 text-[11px] font-bold"
            >
              <button
                type="button"
                onClick={() => setViewMode("cards")}
                className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                  viewMode === "cards"
                    ? "bg-[#181210] text-[#efe3cf]"
                    : "text-[#5a4a3f] hover:text-[#1a1310]"
                }`}
              >
                Tarjetas
              </button>
              <button
                type="button"
                onClick={() => setViewMode("table")}
                className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                  viewMode === "table"
                    ? "bg-[#181210] text-[#efe3cf]"
                    : "text-[#5a4a3f] hover:text-[#1a1310]"
                }`}
              >
                Tabla Comparativa
              </button>
            </div>
          )}
        </div>
      </div>

      {viewMode === "cards" ? (
        <div className="space-y-5">
          {resolvedRows.map((row, idx) => (
            <AmazonProductCard
              key={row.product.name}
              product={row.product}
              index={idx}
              region={region}
              liveItem={row.liveItem}
              liveAlternatives={row.liveAlternatives}
              initialVariations={row.variations}
              initialDimensions={row.dimensions}
              bundleLive={Boolean(bundle?.live)}
            />
          ))}
        </div>
      ) : (
        <div className="w-full max-w-full overflow-x-auto overscroll-x-contain rounded-3xl border border-[#dfd2be] bg-white shadow-xs">
          <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
            <thead className="bg-[#181210] text-[#efe3cf]">
              <tr>
                <th className="px-4 py-3.5 font-semibold">Modelo</th>
                <th className="px-4 py-3.5 font-semibold">Ideal para</th>
                <th className="px-4 py-3.5 font-semibold">Clave técnica</th>
                {anyLivePrice && (
                  <th className="px-4 py-3.5 font-semibold">Precio Amazon ES</th>
                )}
                <th className="px-4 py-3.5 text-right font-semibold">Enlace</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#eee5d8]">
              {resolvedRows.map((row, idx) => {
                const live = row.liveItem;
                const img =
                  region === "ES"
                    ? live?.image_medium_url || live?.image_large_url || null
                    : null;
                const showPrice = region === "ES" && Boolean(live?.price_display);
                return (
                  <tr key={row.product.name} className="hover:bg-[#faf6f0]">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {img ? (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#e7dccb] bg-white p-1">
                            <img
                              src={img}
                              alt={row.product.name}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        ) : (
                          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#181210] font-mono text-[11px] font-extrabold text-[#efe3cf]">
                            #{idx + 1}
                          </span>
                        )}
                        <div className="min-w-0">
                          <p className="font-serif font-bold text-[#1a1310]">
                            {row.product.name}
                          </p>
                          {row.product.badge && (
                            <span className="mt-0.5 inline-block rounded-full bg-[#6b1a2c]/10 px-2 py-0.5 text-[10px] font-bold text-[#6b1a2c]">
                              {row.product.badge}
                            </span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#2d231e] max-w-[200px]">
                      {row.product.bestFor}
                    </td>
                    <td className="px-4 py-3.5 text-xs text-[#4c3e35] max-w-[190px]">
                      {row.product.fuelOrPower ||
                        row.product.material ||
                        row.product.keySpecs?.[0] ||
                        "—"}
                    </td>
                    {anyLivePrice && (
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        {showPrice && live ? (
                          <div>
                            <div className="flex items-baseline gap-1.5">
                              <span className="font-mono text-sm font-extrabold text-[#1a1310]">
                                {live.price_display}
                              </span>
                              {typeof live.savings_percentage === "number" &&
                                live.savings_percentage > 0 && (
                                  <span className="rounded-full bg-emerald-600 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                                    -{live.savings_percentage}%
                                  </span>
                                )}
                            </div>
                            {live.list_price_display &&
                              live.list_price_display !== live.price_display && (
                                <span className="block font-mono text-[10px] text-[#8a7c70] line-through">
                                  {live.list_price_display}
                                </span>
                              )}
                            {live.is_out_of_stock ? (
                              <span className="mt-0.5 inline-block font-mono text-[10px] font-bold text-amber-700">
                                Sin stock
                              </span>
                            ) : (
                              live.in_stock && (
                                <span className="mt-0.5 inline-block font-mono text-[10px] font-bold text-emerald-700">
                                  ✓ En stock
                                </span>
                              )
                            )}
                          </div>
                        ) : (
                          <span className="text-[11px] text-[#78685c]">Ver en Amazon</span>
                        )}
                      </td>
                    )}
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      <AmazonButton
                        queryES={row.product.queryES}
                        queryUS={row.product.queryUS}
                        asinES={live?.asin || row.product.asinES}
                        asinUS={row.product.asinUS}
                        directUrl={region === "ES" ? live?.detail_page_url : null}
                        regionOverride={region}
                        compact
                        label="Ver en Amazon"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {latestFetchedAt && (
            <p className="border-t border-[#eee5d8] bg-[#faf6f0] px-4 py-2.5 text-[11px] text-[#78685c]">
              Precios y disponibilidad de Amazon.es actualizados el {latestFetchedAt} (hora
              peninsular). Sujetos a cambios en Amazon.
            </p>
          )}
        </div>
      )}
    </section>
  );
}
