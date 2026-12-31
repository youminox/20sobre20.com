"use client";

import { useEffect, useState } from "react";
import type { ArticleProduct } from "@/lib/types";
import {
  AMAZON_TAG_ES,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";
import {
  fetchAmazonAlternatives,
  fetchAmazonVariations,
  formatFetchedAtEs,
  type AmazonLiveProduct,
  type AmazonLiveVariation,
} from "@/lib/amazon-creators-client";
import AmazonButton from "@/components/AmazonButton";

export interface AmazonProductCardProps {
  product: ArticleProduct;
  index?: number;
  region?: AmazonStoreRegion;
  liveItem?: AmazonLiveProduct | null;
  liveAlternatives?: AmazonLiveProduct[];
  initialVariations?: AmazonLiveVariation[];
  initialDimensions?: string[];
  bundleLive?: boolean;
}

export default function AmazonProductCard({
  product,
  index,
  region: regionProp,
  liveItem = null,
  liveAlternatives = [],
  initialVariations = [],
  initialDimensions = [],
  bundleLive = false,
}: AmazonProductCardProps) {
  const [detectedRegion, setDetectedRegion] = useState<AmazonStoreRegion>("US");
  const [imgFailed, setImgFailed] = useState(false);
  const [variations, setVariations] = useState<AmazonLiveVariation[]>(initialVariations);
  const [dimensions, setDimensions] = useState<string[]>(initialDimensions);
  const [selectedVarAsin, setSelectedVarAsin] = useState<string | null>(null);
  const [alternatives, setAlternatives] = useState<AmazonLiveProduct[]>(liveAlternatives);
  const [loadingAlts, setLoadingAlts] = useState(false);

  const region = regionProp || detectedRegion;

  useEffect(() => {
    if (regionProp) return;
    setDetectedRegion(detectUserAmazonRegion());
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent<AmazonStoreRegion>).detail;
      if (detail === "ES" || detail === "US") setDetectedRegion(detail);
    };
    window.addEventListener("v20-region-change", onChange);
    return () => window.removeEventListener("v20-region-change", onChange);
  }, [regionProp]);

  useEffect(() => {
    setVariations(initialVariations);
    setDimensions(initialDimensions);
    setSelectedVarAsin(null);
  }, [initialVariations, initialDimensions]);

  useEffect(() => {
    setAlternatives(liveAlternatives);
  }, [liveAlternatives]);

  useEffect(() => {
    setImgFailed(false);
  }, [liveItem?.image_large_url, liveItem?.image_medium_url, selectedVarAsin]);

  // If ES live item has an ASIN and we don't have variations yet, opportunistically load GetVariations
  useEffect(() => {
    if (region !== "ES" || !bundleLive) return;
    const targetAsin = liveItem?.asin || product.asinES;
    if (!targetAsin || initialVariations.length > 0) return;

    let cancelled = false;
    fetchAmazonVariations(targetAsin, AMAZON_TAG_ES).then((res) => {
      if (cancelled) return;
      if (res.variations.length > 1) {
        setVariations(res.variations);
        setDimensions(res.dimensions);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [region, bundleLive, liveItem?.asin, product.asinES, initialVariations.length]);

  const selectedVariation =
    region === "ES" && selectedVarAsin
      ? variations.find((v) => v.asin === selectedVarAsin) || null
      : null;

  const isEsLive = region === "ES" && Boolean(liveItem);
  const activeImage =
    isEsLive && !imgFailed
      ? selectedVariation?.image_url ||
        liveItem?.image_large_url ||
        liveItem?.image_medium_url ||
        null
      : null;

  const activePriceDisplay = isEsLive
    ? selectedVariation?.price_display ?? liveItem?.price_display ?? null
    : null;
  const activeListPrice = isEsLive
    ? selectedVariation?.list_price_display ?? liveItem?.list_price_display ?? null
    : null;
  const activeSavingsPct = isEsLive
    ? selectedVariation?.savings_percentage ?? liveItem?.savings_percentage ?? null
    : null;
  const activeInStock = isEsLive
    ? Boolean(selectedVariation ? selectedVariation.in_stock : liveItem?.in_stock)
    : false;
  const activeOutOfStock = isEsLive
    ? Boolean(selectedVariation ? selectedVariation.is_out_of_stock : liveItem?.is_out_of_stock)
    : false;
  const activeDirectUrl = isEsLive
    ? selectedVariation?.detail_page_url || liveItem?.detail_page_url || null
    : null;

  const showLivePriceBlock = region === "ES" && isEsLive && Boolean(activePriceDisplay);
  const fetchedLabel = showLivePriceBlock ? formatFetchedAtEs(liveItem?.fetched_at) : null;

  // Automatic in-stock alternatives via SearchItems when out of stock in ES
  useEffect(() => {
    if (region !== "ES" || !activeOutOfStock) return;
    const currentAsin = selectedVariation?.asin || liveItem?.asin || product.asinES || "";
    const existingInStock = liveAlternatives.filter(
      (a) => a.in_stock && !a.is_out_of_stock && a.asin !== currentAsin
    );
    if (existingInStock.length > 0) {
      setAlternatives(existingInStock.slice(0, 3));
      return;
    }

    let cancelled = false;
    setLoadingAlts(true);
    fetchAmazonAlternatives(product.queryES || product.name, AMAZON_TAG_ES)
      .then((res) => {
        if (cancelled) return;
        const filtered = res
          .filter((a) => a.in_stock && !a.is_out_of_stock && a.asin !== currentAsin)
          .slice(0, 3);
        setAlternatives(filtered);
      })
      .finally(() => {
        if (!cancelled) setLoadingAlts(false);
      });

    return () => {
      cancelled = true;
    };
  }, [region, activeOutOfStock, selectedVariation?.asin, liveItem?.asin, product.asinES, product.queryES, product.name, liveAlternatives]);

  const inStockAlternatives = alternatives
    .filter(
      (a) =>
        a.in_stock &&
        !a.is_out_of_stock &&
        a.asin !== (selectedVariation?.asin || liveItem?.asin || "")
    )
    .slice(0, 3);

  return (
    <article className="v20-card min-w-0 overflow-hidden rounded-3xl border border-[#dfd4c4] bg-white p-4 sm:p-6 shadow-xs">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        {/* White-Framed HD Product Photo when live ES image arrives */}
        {activeImage && (
          <a
            href={activeDirectUrl || undefined}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="flex h-36 w-full sm:h-40 sm:w-40 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#e7dccb] bg-white p-3 transition-transform duration-200 hover:scale-[1.02]"
          >
            <img
              src={activeImage}
              alt={selectedVariation?.title || liveItem?.title || product.name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="max-h-full max-w-full object-contain"
            />
          </a>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                {typeof index === "number" && (
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#181210] font-mono text-xs font-extrabold text-[#efe3cf]">
                    #{index + 1}
                  </span>
                )}
                {product.badge && (
                  <span className="inline-block max-w-full break-words rounded-2xl sm:rounded-full bg-[#6b1a2c]/10 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wide text-[#6b1a2c]">
                    {product.badge}
                  </span>
                )}
                {showLivePriceBlock && activeInStock && !activeOutOfStock && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 font-mono text-[11px] font-bold text-emerald-800">
                    ✓ En stock
                  </span>
                )}
              </div>

              <h3 className="mt-2.5 break-words font-serif text-xl font-bold tracking-tight text-[#1a1310]">
                {product.name}
              </h3>
              <p className="mt-1 break-words text-xs font-semibold text-[#8a5d25]">
                Ideal para: <span className="text-[#1a1310]">{product.bestFor}</span>
              </p>

              {/* Strict Hybrid Mode: Live EUR price + strikethrough + green discount badge ONLY in ES with live price_display */}
              {showLivePriceBlock && (
                <div className="mt-3 flex flex-wrap items-baseline gap-2">
                  <span className="font-mono text-2xl font-extrabold text-[#1a1310]">
                    {activePriceDisplay}
                  </span>
                  {activeListPrice && activeListPrice !== activePriceDisplay && (
                    <span className="font-mono text-xs text-[#8a7c70] line-through">
                      {activeListPrice}
                    </span>
                  )}
                  {typeof activeSavingsPct === "number" && activeSavingsPct > 0 && (
                    <span className="rounded-full bg-emerald-600 px-2 py-0.5 font-mono text-[11px] font-extrabold text-white">
                      -{activeSavingsPct}%
                    </span>
                  )}
                </div>
              )}
            </div>

            <AmazonButton
              queryES={product.queryES}
              queryUS={product.queryUS}
              asinES={selectedVariation?.asin || liveItem?.asin || product.asinES}
              asinUS={product.asinUS}
              directUrl={activeDirectUrl}
              regionOverride={region}
              label={
                showLivePriceBlock
                  ? "Ver oferta en Amazon ES"
                  : region === "ES"
                    ? "Ver precio en Amazon España"
                    : "Ver precio en Amazon USA/Latam"
              }
              className="w-full sm:w-auto shrink-0"
            />
          </div>

          {/* Interactive GetVariations Selector (only in ES when >1 variation) */}
          {region === "ES" && variations.length > 1 && (
            <div className="mt-4 rounded-2xl border border-[#e7dccb] bg-[#faf6f0] p-3">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#6b1a2c]">
                Opciones disponibles{dimensions.length > 0 ? ` (${dimensions.join(" / ")})` : ""}:
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {variations.slice(0, 8).map((v) => {
                  const isActive =
                    (selectedVariation?.asin || liveItem?.asin) === v.asin;
                  return (
                    <button
                      key={v.asin}
                      type="button"
                      onClick={() => setSelectedVarAsin(v.asin)}
                      className={`rounded-xl border px-2.5 py-1.5 text-left text-[11px] font-semibold transition-colors cursor-pointer ${
                        isActive
                          ? "border-[#6b1a2c] bg-[#6b1a2c] text-[#efe3cf]"
                          : v.is_out_of_stock
                            ? "border-[#dfd4c4] bg-white/60 text-[#8a7c70] line-through hover:border-[#b9803a]"
                            : "border-[#dfd4c4] bg-white text-[#1a1310] hover:border-[#6b1a2c]"
                      }`}
                    >
                      <span>{v.label}</span>
                      {v.price_display && !v.is_out_of_stock && (
                        <span
                          className={`ml-1.5 font-mono text-[10px] ${
                            isActive ? "text-[#f6d59f]" : "text-[#6b1a2c]"
                          }`}
                        >
                          {v.price_display}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Out-of-Stock Amber Alert + Automatic In-Stock Alternatives via SearchItems */}
          {region === "ES" && activeOutOfStock && (
            <div className="mt-4 rounded-2xl border border-amber-400/60 bg-amber-50 p-3.5 text-amber-950">
              <div className="flex items-center gap-2 font-mono text-xs font-extrabold text-amber-900">
                <span>⚠️</span>
                <span>Temporalmente sin stock en Amazon España</span>
              </div>
              {loadingAlts && (
                <p className="mt-1.5 text-xs text-amber-800">
                  Buscando alternativas disponibles en stock...
                </p>
              )}
              {!loadingAlts && inStockAlternatives.length > 0 && (
                <div className="mt-2.5 space-y-2">
                  <p className="text-[11px] font-semibold text-amber-900">
                    Alternativas similares disponibles ahora en stock:
                  </p>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {inStockAlternatives.map((alt) => (
                      <a
                        key={alt.asin}
                        href={
                          alt.detail_page_url ||
                          `https://www.amazon.es/dp/${alt.asin}?tag=${AMAZON_TAG_ES}`
                        }
                        target="_blank"
                        rel="nofollow sponsored noopener noreferrer"
                        className="flex items-center gap-2.5 rounded-xl border border-amber-200 bg-white p-2 hover:border-[#6b1a2c] transition-colors"
                      >
                        {(alt.image_medium_url || alt.image_large_url) && (
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-white p-1 border border-[#eee5d8]">
                            <img
                              src={alt.image_medium_url || alt.image_large_url || ""}
                              alt={alt.title || "Alternativa en stock"}
                              loading="lazy"
                              className="max-h-full max-w-full object-contain"
                            />
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="line-clamp-2 text-[11px] font-bold leading-snug text-[#1a1310]">
                            {alt.title || "Ver alternativa en Amazon"}
                          </p>
                          <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                            {alt.price_display && (
                              <span className="font-mono text-[11px] font-extrabold text-[#6b1a2c]">
                                {alt.price_display}
                              </span>
                            )}
                            <span className="font-mono text-[9.5px] font-bold text-emerald-700">
                              ✓ En stock
                            </span>
                          </div>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {(product.material || product.fuelOrPower || product.dimensionsOrWeight) && (
        <div className="mt-4 grid grid-cols-1 gap-2.5 rounded-2xl bg-[#faf6f0] p-3.5 sm:grid-cols-3">
          {product.material && (
            <div className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#78685c]">
                Material / Construcción
              </span>
              <span className="break-words text-xs font-bold text-[#1a1310]">
                {product.material}
              </span>
            </div>
          )}
          {product.fuelOrPower && (
            <div className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#78685c]">
                Fuente / Tecnología
              </span>
              <span className="break-words text-xs font-bold text-[#1a1310]">
                {product.fuelOrPower}
              </span>
            </div>
          )}
          {product.dimensionsOrWeight && (
            <div className="min-w-0">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-[#78685c]">
                Capacidad / Medidas
              </span>
              <span className="break-words text-xs font-bold text-[#1a1310]">
                {product.dimensionsOrWeight}
              </span>
            </div>
          )}
        </div>
      )}

      <p className="mt-4 break-words text-sm leading-relaxed text-[#2d231e]">{product.analysis}</p>

      {product.keySpecs && product.keySpecs.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {product.keySpecs.map((spec) => (
            <span
              key={spec}
              className="inline-block max-w-full break-words rounded-2xl sm:rounded-full border border-[#e3d9ca] bg-[#faf6f0] px-3 py-1 font-mono text-[11px] font-semibold text-[#4c3e35]"
            >
              {spec}
            </span>
          ))}
        </div>
      )}

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 rounded-2xl border border-emerald-900/10 bg-emerald-50/70 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-emerald-900">
            ✓ Puntos Fuertes
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-emerald-950">
            {product.pros.map((pro) => (
              <li key={pro} className="flex gap-2 min-w-0">
                <span className="shrink-0 font-bold text-emerald-700">+</span>
                <span className="min-w-0 break-words">{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 rounded-2xl border border-amber-900/10 bg-amber-50/70 p-3.5">
          <p className="font-mono text-[11px] font-extrabold uppercase tracking-wider text-amber-900">
            ✕ A Tener en Cuenta
          </p>
          <ul className="mt-2 space-y-1.5 text-xs text-amber-950">
            {product.cons.map((con) => (
              <li key={con} className="flex gap-2 min-w-0">
                <span className="shrink-0 font-bold text-amber-700">−</span>
                <span className="min-w-0 break-words">{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-t border-[#eee5d8] pt-4">
        <span className="text-[11px] text-[#78685c]">
          {fetchedLabel
            ? `Precio y disponibilidad en Amazon.es a fecha ${fetchedLabel} (hora peninsular). Sujetos a cambios.`
            : "Enlace de afiliado Amazon con detección automática España / USA-Latam"}
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={selectedVariation?.asin || liveItem?.asin || product.asinES}
          asinUS={product.asinUS}
          directUrl={activeDirectUrl}
          regionOverride={region}
          compact
          className="w-full sm:w-auto shrink-0"
        />
      </div>
    </article>
  );
}
