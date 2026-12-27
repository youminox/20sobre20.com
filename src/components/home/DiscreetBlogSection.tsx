import Link from "next/link";
import type { ArticleCardDTO } from "@/lib/types";
import { getClusterById } from "@/lib/site";

/**
 * Super discreet editorial section at the very bottom of the Home page:
 * displays ONLY 4 featured transactional photo articles (per user instruction)
 * while linking cleanly to the full 20-photo visual gallery at /guias/.
 */
export default function DiscreetBlogSection({ articles }: { articles: ArticleCardDTO[] }) {
  const four = articles.slice(0, 4);
  if (four.length === 0) return null;

  return (
    <section className="border-t border-[#f6ecdc]/12 bg-[#24150e] py-14 sm:py-16 text-[#f6ecdc]">
      <div className="wrap">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-caps text-[10px] font-semibold uppercase tracking-[0.22em] text-[#958a80]">
              Cuaderno del Parrillero · Lecturas Seleccionadas
            </p>
            <h2 className="mt-1 font-editorial text-xl sm:text-2xl font-medium text-[#efe3cf]/90">
              Guías de parrilla y equipamiento para casa
            </h2>
          </div>
          <Link
            href="/guias/"
            className="text-xs font-semibold text-[#b9803a] hover:text-[#efe3cf] transition-colors"
          >
            Ver todas las guías →
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {four.map((art) => {
            const cluster = getClusterById(art.cluster);
            return (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="group overflow-hidden rounded-2xl border border-[#f6ecdc]/14 bg-[#352015] transition-colors hover:border-[#e09a43]/55"
              >
                {art.image && (
                  <div className="aspect-[3/2] overflow-hidden bg-[#1a1512]">
                    <img
                      src={art.image}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 840}
                      height={art.imageHeight || 560}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105 group-hover:opacity-100"
                    />
                  </div>
                )}
                <div className="p-4">
                  <p className="font-mono text-[10px] text-[#b9803a]">
                    {cluster ? cluster.shortName : "Guía de Parrilla"}
                  </p>
                  <h3 className="mt-1.5 font-editorial text-sm font-medium leading-snug text-[#efe3cf] line-clamp-2 group-hover:text-[#e09a43] transition-colors">
                    {art.title}
                  </h3>
                  <p className="mt-2 font-mono text-[10px] text-[#958a80]">{art.readTime}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
