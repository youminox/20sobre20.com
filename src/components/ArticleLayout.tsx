import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterById, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO, type ArticleData } from "@/lib/types";

function slugifyId(text: string, idx: number): string {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base || `seccion-${idx + 1}`;
}

export default function ArticleLayout({
  article,
  related,
  isPublished,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
  isPublished: boolean;
}) {
  const cluster = getClusterById(article.cluster);
  const showImage = Boolean(
    article.type === "transactional" && article.requiresImage && article.image
  );

  const tocItems: { id: string; label: string }[] = [];
  if (article.comparisonTable?.rows?.length) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.type === "transactional"
          ? article.transactionalSubtype === "single-product"
            ? "Análisis del modelo y alternativas"
            : "Modelos recomendados en Amazon"
          : "Equipamiento recomendado en Amazon",
    });
  }
  article.sections.forEach((sec, idx) => {
    tocItems.push({ id: sec.id || slugifyId(sec.heading, idx), label: sec.heading });
  });
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const schemaGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        ...(cluster
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: cluster.shortName,
                item: `${SITE_URL}/categoria/${cluster.id}/`,
              },
              { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
            ]
          : [{ "@type": "ListItem", position: 2, name: article.title, item: canonicalUrl }]),
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "es",
      datePublished: article.publishedAt || article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      mainEntityOfPage: canonicalUrl,
      ...(showImage && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.name,
        alternateName: "Charlie Lingan",
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  ];

  if (
    article.type === "transactional" &&
    article.products &&
    article.products.length > 1 &&
    (article.transactionalSubtype === "top-ranking" ||
      article.transactionalSubtype === "product-type" ||
      article.transactionalSubtype === "brand" ||
      article.transactionalSubtype === "vs-comparison")
  ) {
    schemaGraph.push({
      "@type": "ItemList",
      name: article.title,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
      })),
    });
  }

  return (
    <div className="bg-[#f5efe6] text-[#1a1310]">
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": schemaGraph }),
        }}
      />

      <article className="pb-20">
        {/* Dual-Variant Editorial Header (With Photo vs Clean Typographic Charcoal/Ember Banner) */}
        <header className="relative overflow-hidden border-b border-[#dfd2be] bg-[#140e0c] pt-10 pb-12 sm:pt-14 sm:pb-16 text-[#efe3cf]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(60% 70% at 85% 15%, rgba(185,128,58,0.18), transparent 68%), radial-gradient(45% 60% at 10% 90%, rgba(107,26,44,0.28), transparent 70%)",
            }}
          />
          <div className="wrap relative z-10">
            <nav
              aria-label="Migas de pan"
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#958a80]"
            >
              <Link href="/" className="hover:text-[#efe3cf]">
                Inicio
              </Link>
              <span>/</span>
              <Link href="/guias/" className="hover:text-[#efe3cf]">
                Guías
              </Link>
              <span>/</span>
              {cluster && (
                <>
                  <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#efe3cf]">
                    {cluster.shortName}
                  </Link>
                  <span>/</span>
                </>
              )}
              <span className="text-[#e09a43] line-clamp-1">{article.title}</span>
            </nav>

            <div
              className={`mt-6 grid grid-cols-1 gap-8 ${
                showImage ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"
              }`}
            >
              <div className={`min-w-0 ${showImage ? "lg:col-span-7" : ""}`}>
                <div className="flex flex-wrap items-center gap-2">
                  {cluster && (
                    <Link
                      href={`/categoria/${cluster.id}/`}
                      className="max-w-full break-words rounded-2xl sm:rounded-full bg-[#6b1a2c] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#efe3cf]"
                    >
                      {cluster.icon} {cluster.shortName}
                    </Link>
                  )}
                  <span className="max-w-full break-words rounded-2xl sm:rounded-full border border-[#efe3cf]/20 bg-[#1e1714] px-3 py-1 text-[11px] font-bold text-[#e09a43]">
                    {article.type === "transactional" && article.transactionalSubtype
                      ? SUBTYPE_LABELS[article.transactionalSubtype]
                      : "Guía Parrillera"}
                  </span>
                  <span className="font-mono text-[11px] text-[#958a80]">
                    {article.readTime} · {article.releaseAt}
                  </span>
                  {!isPublished && (
                    <span className="rounded-full bg-amber-900 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-100">
                      Programado ({article.releaseAt})
                    </span>
                  )}
                </div>

                <h1 className="mt-4 break-words font-editorial text-2xl font-medium leading-[1.1] tracking-tight text-[#efe3cf] sm:text-5xl">
                  {article.title}
                </h1>
                <p className="mt-3.5 text-sm sm:text-base leading-relaxed text-[#b8aca0]">
                  {article.metaDescription}
                </p>

                {article.grillSpecBadge && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {article.grillSpecBadge.categoryFocus && (
                      <span className="inline-block max-w-full break-words rounded-2xl sm:rounded-full border border-[#efe3cf]/18 bg-[#1e1815] px-3 py-1 font-mono text-[11px] text-[#efe3cf]">
                        Enfoque: {article.grillSpecBadge.categoryFocus}
                      </span>
                    )}
                    {article.grillSpecBadge.fuelOrMaterial && (
                      <span className="inline-block max-w-full break-words rounded-2xl sm:rounded-full border border-[#efe3cf]/18 bg-[#1e1815] px-3 py-1 font-mono text-[11px] text-[#efe3cf]">
                        Material/Fuego: {article.grillSpecBadge.fuelOrMaterial}
                      </span>
                    )}
                    {article.grillSpecBadge.idealTemp && (
                      <span className="inline-block max-w-full break-words rounded-2xl sm:rounded-full border border-[#b9803a]/40 bg-[#b9803a]/15 px-3 py-1 font-mono text-[11px] text-[#e09a43]">
                        Temp: {article.grillSpecBadge.idealTemp}
                      </span>
                    )}
                  </div>
                )}

                <p className="mt-5 text-[11px] text-[#958a80]">
                  Transparencia: en calidad de Afiliado de Amazon, {SITE_NAME} puede obtener
                  ingresos por las compras adscritas que cumplen los requisitos aplicables sin coste
                  extra para ti.{" "}
                  <Link
                    href="/aviso-afiliados-amazon/"
                    className="font-semibold text-[#e09a43] underline"
                  >
                    Ver aviso completo
                  </Link>
                  .
                </p>
              </div>

              {showImage && article.image && (
                <div className="min-w-0 lg:col-span-5">
                  <div className="overflow-hidden rounded-3xl sm:rounded-[2rem] border-2 border-[#b9803a]/35 bg-[#1e1714] shadow-2xl">
                    <img
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      width={article.imageWidth || 840}
                      height={article.imageHeight || 560}
                      className="aspect-[3/2] w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Body + Sticky Sidebar (grid-cols-1 + min-w-0 prevents wide tables from blowing out mobile viewport) */}
        <div className="wrap mt-8 sm:mt-10 grid grid-cols-1 gap-8 lg:gap-10 lg:grid-cols-12">
          <div className="min-w-0 space-y-8 sm:space-y-10 lg:col-span-8">
            {/* Direct Answer / Quick Verdict Box */}
            <section className="rounded-3xl border border-[#d6c7b2] bg-[#fffaf2] p-5 sm:p-7 shadow-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[#6b1a2c] px-3 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[#efe3cf]">
                  {article.type === "transactional" ? "Veredicto Rápido" : "Respuesta Directa"}
                </span>
                <span className="font-mono text-[11px] font-bold text-[#8a5d25]">
                  Criterio Editorial 20sobre20
                </span>
              </div>
              <p className="mt-3 break-words text-sm sm:text-base font-medium leading-relaxed text-[#1a1310]">
                {article.directAnswer}
              </p>
              {article.grillSpecBadge?.keyAlert && (
                <div className="mt-4 break-words rounded-2xl border border-amber-800/20 bg-amber-50 p-3.5 text-xs text-amber-950">
                  <strong className="font-bold">⚠️ Clave práctica: </strong>
                  {article.grillSpecBadge.keyAlert}
                </div>
              )}
            </section>

            {/* Quick Comparison Table */}
            {article.comparisonTable && article.comparisonTable.rows.length > 0 && (
              <section id="tabla-comparativa" className="min-w-0 scroll-mt-24">
                <h2 className="break-words font-editorial text-xl sm:text-2xl font-bold text-[#1a1310]">
                  {article.comparisonTable.caption || "Tabla Comparativa Rápida"}
                </h2>
                <p className="mt-1.5 font-mono text-[10.5px] text-[#78685c] sm:hidden">
                  ← Desliza la tabla lateralmente para ver todas las columnas →
                </p>
                <div className="mt-3 sm:mt-4 w-full max-w-full overflow-x-auto overscroll-x-contain rounded-2xl sm:rounded-3xl border border-[#dfd2be] bg-white shadow-xs">
                  <table className="w-full min-w-[540px] text-left text-xs sm:text-sm">
                    <thead className="bg-[#181210] text-[#efe3cf]">
                      <tr>
                        {article.comparisonTable.headers.map((h) => (
                          <th key={h} className="px-3 py-3 sm:px-4 sm:py-3.5 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#eee5d8]">
                      {article.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-[#faf6f0]">
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3 py-2.5 sm:px-4 sm:py-3 ${
                                cIdx === 0 ? "font-bold text-[#6b1a2c]" : "text-[#2d231e]"
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Products Analyzed / Recommended */}
            {article.products && article.products.length > 0 && (
              <section id="modelos-analizados" className="min-w-0 scroll-mt-24 space-y-5">
                <h2 className="break-words font-editorial text-2xl sm:text-3xl font-bold text-[#1a1310]">
                  {article.type === "transactional"
                    ? article.transactionalSubtype === "single-product"
                      ? "Análisis Detallado y Alternativas en Amazon"
                      : "Modelos Recomendados y Comparativa Real"
                    : "Equipamiento Recomendado en Amazon"}
                </h2>
                <div className="space-y-5">
                  {article.products.map((prod, idx) => (
                    <AmazonProductCard key={prod.name} product={prod} index={idx} />
                  ))}
                </div>
              </section>
            )}

            {/* Deep Editorial Sections */}
            <div className="min-w-0 space-y-7 sm:space-y-9">
              {article.sections.map((sec, idx) => {
                const secId = sec.id || slugifyId(sec.heading, idx);
                return (
                  <section
                    key={secId}
                    id={secId}
                    className="min-w-0 scroll-mt-24 rounded-3xl border border-[#e3d7c6] bg-white p-5 sm:p-8 shadow-xs space-y-4"
                  >
                    {sec.level === 3 ? (
                      <h3 className="break-words font-editorial text-xl sm:text-2xl font-bold text-[#1a1310]">
                        {sec.heading}
                      </h3>
                    ) : (
                      <h2 className="break-words font-editorial text-2xl sm:text-3xl font-bold text-[#1a1310]">
                        {sec.heading}
                      </h2>
                    )}

                    {(sec.paragraphs || []).map((p, pIdx) => (
                      <p
                        key={pIdx}
                        className="break-words text-sm sm:text-[15px] leading-relaxed text-[#2d231e]"
                      >
                        {p}
                      </p>
                    ))}

                    {sec.bullets && sec.bullets.length > 0 && (
                      <ul className="space-y-2 rounded-2xl bg-[#faf6f0] p-4 sm:p-5 text-sm text-[#2d231e]">
                        {sec.bullets.map((b, bIdx) => (
                          <li key={bIdx} className="flex gap-2.5 min-w-0">
                            <span className="shrink-0 font-bold text-[#6b1a2c]">•</span>
                            <span className="min-w-0 break-words">{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {sec.callout && (
                      <div className="rounded-2xl border-l-4 border-[#6b1a2c] bg-[#f5efe6] p-4 text-sm text-[#1a1310]">
                        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#6b1a2c]">
                          {sec.callout.label}
                        </p>
                        <p className="mt-1 break-words leading-relaxed">{sec.callout.text}</p>
                      </div>
                    )}

                    {sec.table && sec.table.rows.length > 0 && (
                      <div className="w-full max-w-full overflow-x-auto overscroll-x-contain rounded-2xl border border-[#dfd2be]">
                        <table className="w-full min-w-[480px] text-left text-xs sm:text-sm">
                          <thead className="bg-[#181210] text-[#efe3cf]">
                            <tr>
                              {sec.table.headers.map((h) => (
                                <th key={h} className="px-3 py-2.5 sm:px-3.5 font-semibold">
                                  {h}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[#eee5d8]">
                            {sec.table.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} className="px-3 py-2.5 sm:px-3.5 text-[#2d231e]">
                                    {cell}
                                  </td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </section>
                );
              })}
            </div>

            {/* Buyers Guide */}
            {article.buyersGuide && (
              <section
                id="guia-de-compra"
                className="min-w-0 scroll-mt-24 rounded-3xl border border-[#d6c7b2] bg-[#fffaf2] p-5 sm:p-8 space-y-4"
              >
                <span className="inline-block rounded-full bg-[#6b1a2c]/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#6b1a2c]">
                  Guía de Compra Experta
                </span>
                <h2 className="break-words font-editorial text-2xl sm:text-3xl font-bold text-[#1a1310]">
                  {article.buyersGuide.heading}
                </h2>
                {article.buyersGuide.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="break-words text-sm sm:text-[15px] leading-relaxed text-[#2d231e]"
                  >
                    {p}
                  </p>
                ))}
              </section>
            )}

            {/* FAQs Accordion */}
            {article.faqs && article.faqs.length > 0 && (
              <section id="preguntas-frecuentes" className="min-w-0 scroll-mt-24 space-y-4">
                <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#1a1310]">
                  Preguntas Frecuentes
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((f) => (
                    <details
                      key={f.question}
                      className="group rounded-2xl border border-[#dfd2be] bg-white p-4 sm:p-5"
                    >
                      <summary className="cursor-pointer list-none font-editorial text-base font-bold text-[#1a1310] flex items-center justify-between gap-4">
                        <span className="min-w-0 break-words">{f.question}</span>
                        <span className="shrink-0 text-[#6b1a2c] transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 break-words text-sm leading-relaxed text-[#42352e]">
                        {f.answer}
                      </p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* Author / E-E-A-T Box */}
            <section className="rounded-3xl border border-[#dfd2be] bg-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#6b1a2c] font-editorial text-lg font-bold text-[#efe3cf]">
                CL
              </div>
              <div className="min-w-0 text-xs leading-relaxed text-[#4c3e35]">
                <p className="break-words font-bold text-[#1a1310]">
                  Revisado por el Equipo Editorial de {SITE_NAME} · Responsable:{" "}
                  <Link
                    href="/carlos-eden-lingan-borja/"
                    className="text-[#6b1a2c] underline underline-offset-2"
                  >
                    {LEGAL_OWNER.name}
                  </Link>
                </p>
                <p className="mt-1 break-words">
                  Contrastamos especificaciones de fabricante, retención térmica, materiales de
                  construcción y experiencia real en parrilla.{" "}
                  <Link href="/sobre-nosotros/" className="font-semibold underline">
                    Conoce nuestra metodología
                  </Link>
                  .
                </p>
              </div>
            </section>
          </div>

          {/* Sticky Right Sidebar: TOC + Restaurant CTA + Related */}
          <aside className="min-w-0 space-y-6 lg:col-span-4">
            <div className="lg:sticky lg:top-24 space-y-6">
              {tocItems.length > 0 && (
                <nav
                  aria-label="Tabla de contenidos"
                  className="rounded-3xl border border-[#dfd2be] bg-white p-5 shadow-xs"
                >
                  <p className="font-caps text-[10px] font-bold uppercase tracking-[0.2em] text-[#6b1a2c]">
                    En esta guía
                  </p>
                  <ol className="mt-3 space-y-2 text-xs text-[#3b2f28]">
                    {tocItems.map((t, i) => (
                      <li key={t.id}>
                        <a
                          href={`#${t.id}`}
                          className="flex gap-2 hover:text-[#6b1a2c] transition-colors"
                        >
                          <span className="font-mono font-bold text-[#b9803a]">
                            {String(i + 1).padStart(2, "0")}.
                          </span>
                          <span>{t.label}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              )}

              {/* Subtle 20sobre20 Restaurant Card */}
              <div className="rounded-3xl bg-[#140e0c] p-6 text-[#efe3cf] border border-[#b9803a]/30">
                <p className="font-caps text-[10px] font-bold uppercase tracking-[0.2em] text-[#e09a43]">
                  20sobre20 · Punta Hermosa
                </p>
                <p className="mt-2 font-editorial text-xl font-medium">
                  ¿Prefieres vivir la brasa en mesa?
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#a89d92]">
                  Prueba nuestros cortes Angus y Hereford madurados 21 días en seco o el Wagyu BMS
                  8-9 en nuestro salón del Sur Chico.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <Link
                    href="/carta/"
                    className="rounded-xl bg-[#efe3cf] py-2.5 text-center text-xs font-bold text-[#16120f] hover:bg-white transition-colors"
                  >
                    Ver Carta y Precios
                  </Link>
                  <Link
                    href="/"
                    className="rounded-xl border border-[#efe3cf]/25 py-2.5 text-center text-xs font-semibold text-[#efe3cf] hover:border-[#b9803a] transition-colors"
                  >
                    Ir al Restaurante →
                  </Link>
                </div>
              </div>

              {related.length > 0 && (
                <div className="rounded-3xl border border-[#dfd2be] bg-white p-5 shadow-xs">
                  <p className="font-caps text-[10px] font-bold uppercase tracking-[0.2em] text-[#6b1a2c]">
                    Guías Relacionadas
                  </p>
                  <ul className="mt-3 space-y-3">
                    {related.map((r) => (
                      <li key={r.slug} className="border-b border-[#efe7dc] pb-2.5 last:border-0 last:pb-0">
                        <Link
                          href={`/${r.slug}/`}
                          className="block text-xs font-bold leading-snug text-[#1a1310] hover:text-[#6b1a2c]"
                        >
                          {r.title}
                        </Link>
                        <span className="font-mono text-[10px] text-[#7a6c60]">{r.readTime}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
