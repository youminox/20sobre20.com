import Link from "next/link";
import { ITEMS_PER_HUB_PAGE } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function ClusterHubView({
  title,
  subtitle,
  badge,
  articles,
  currentPage,
  basePath,
}: {
  title: string;
  subtitle: string;
  badge?: string;
  articles: ArticleCardDTO[];
  currentPage: number;
  basePath: string;
}) {
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  const safePage = Math.min(Math.max(1, currentPage), totalPages);
  const start = (safePage - 1) * ITEMS_PER_HUB_PAGE;
  const pageItems = articles.slice(start, start + ITEMS_PER_HUB_PAGE);

  const pageHref = (p: number) => (p <= 1 ? `${basePath}/` : `${basePath}/pagina/${p}/`);

  return (
    <section className="bg-[#f5efe6] text-[#1a1310] py-12 sm:py-16">
      <div className="wrap">
        <div className="rounded-3xl sm:rounded-[2.25rem] bg-[#140e0c] border border-[#b9803a]/30 p-5 sm:p-10 text-[#efe3cf]">
          {badge && (
            <span className="inline-block max-w-full break-words rounded-2xl sm:rounded-full bg-[#6b1a2c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#efe3cf]">
              {badge}
            </span>
          )}
          <h1 className="mt-3 break-words font-editorial text-2xl sm:text-5xl font-medium tracking-tight">
            {title}
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-[#b8aca0]">
            {subtitle}
          </p>
          <p className="mt-4 font-mono text-xs font-bold text-[#e09a43]">
            {articles.length} publicaciones activas · Página {safePage} de {totalPages}
          </p>
        </div>

        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pageItems.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}/`}
              className="v20-card group min-w-0 flex flex-col overflow-hidden rounded-3xl border border-[#dfd2be] bg-white shadow-xs"
            >
              {item.requiresImage && item.image && (
                <div className="overflow-hidden border-b border-[#eee5d8] bg-[#181210]">
                  <img
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    width={item.imageWidth || 840}
                    height={item.imageHeight || 560}
                    loading="lazy"
                    className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#f5efe6] px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[#6b1a2c]">
                      {item.type === "transactional" && item.transactionalSubtype
                        ? SUBTYPE_LABELS[item.transactionalSubtype]
                        : "Guía Parrillera"}
                    </span>
                    <span className="font-mono text-[10px] text-[#7a6c60]">{item.readTime}</span>
                  </div>
                  <h2 className="mt-2.5 font-editorial text-lg font-bold leading-snug text-[#1a1310] group-hover:text-[#6b1a2c] transition-colors">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-xs leading-relaxed text-[#4c3e35] line-clamp-3">
                    {item.metaDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-[#6b1a2c]">
                  Leer guía completa →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {totalPages > 1 && (
          <nav
            aria-label="Paginación"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            {safePage > 1 && (
              <Link
                href={pageHref(safePage - 1)}
                className="rounded-full border border-[#1a1310]/20 bg-white px-4 py-2 text-xs font-bold text-[#1a1310] hover:border-[#6b1a2c]"
              >
                ← Anterior
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Link
                key={p}
                href={pageHref(p)}
                aria-current={p === safePage ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-xs font-extrabold ${
                  p === safePage
                    ? "bg-[#6b1a2c] text-[#efe3cf]"
                    : "border border-[#dfd2be] bg-white text-[#4c3e35] hover:border-[#6b1a2c]"
                }`}
              >
                {p}
              </Link>
            ))}
            {safePage < totalPages && (
              <Link
                href={pageHref(safePage + 1)}
                className="rounded-full border border-[#1a1310]/20 bg-white px-4 py-2 text-xs font-bold text-[#1a1310] hover:border-[#6b1a2c]"
              >
                Siguiente →
              </Link>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}
