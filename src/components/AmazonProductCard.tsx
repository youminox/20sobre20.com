"use client";

import type { ArticleProduct } from "@/lib/types";
import AmazonButton from "@/components/AmazonButton";

export default function AmazonProductCard({
  product,
  index,
}: {
  product: ArticleProduct;
  index?: number;
}) {
  return (
    <article className="v20-card min-w-0 overflow-hidden rounded-3xl border border-[#dfd4c4] bg-white p-4 sm:p-6 shadow-xs">
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3.5">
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
            {product.priceRange && (
              <span className="inline-block max-w-full break-words rounded-2xl sm:rounded-full border border-[#dfd4c4] bg-[#faf6f0] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#5a4a3f]">
                {product.priceRange}
              </span>
            )}
          </div>
          <h3 className="mt-2.5 break-words font-serif text-xl font-bold tracking-tight text-[#1a1310]">
            {product.name}
          </h3>
          <p className="mt-1 break-words text-xs font-semibold text-[#8a5d25]">
            Ideal para: <span className="text-[#1a1310]">{product.bestFor}</span>
          </p>
        </div>

        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          className="w-full sm:w-auto shrink-0"
        />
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
          Enlace de afiliado Amazon con detección automática España / USA-Latam
        </span>
        <AmazonButton
          queryES={product.queryES}
          queryUS={product.queryUS}
          asinES={product.asinES}
          asinUS={product.asinUS}
          compact
          className="w-full sm:w-auto shrink-0"
        />
      </div>
    </article>
  );
}
