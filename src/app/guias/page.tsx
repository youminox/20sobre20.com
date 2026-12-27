import type { Metadata } from "next";
import Link from "next/link";
import ClusterHubView from "@/components/ClusterHubView";
import {
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Guías de Parrilla, Cortes y Equipamiento | ${SITE_NAME}`,
  description:
    "Explora nuestras guías completas de parrillas de carbón, kamados, hierro fundido, cuchillos, termómetros, cortes de carne, maduración seca y cocina de fuego.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasPage() {
  const articles = getPublishedArticleIndex();
  const photoArticles = getFeaturedTransactionalArticlesWithImages(20);

  return (
    <div className="bg-[#f5efe6] text-[#1a1310]">
      {/* Complete 20-Photo Featured Gallery of Transactional Guides */}
      {photoArticles.length > 0 && (
        <section className="border-b border-[#dfd2be] bg-[#120d0b] py-14 text-[#efe3cf]">
          <div className="wrap">
            <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e09a43]">
              Galería Visual de Comparativas Destacadas ({photoArticles.length})
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium">
              Rankings y análisis estrella para tu parrilla en casa
            </h2>
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {photoArticles.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  className="v20-card group overflow-hidden rounded-2xl border border-[#efe3cf]/15 bg-[#1a1411]"
                >
                  {art.image && (
                    <div className="aspect-[3/2] overflow-hidden">
                      <img
                        src={art.image}
                        alt={art.imageAlt || art.title}
                        width={art.imageWidth || 840}
                        height={art.imageHeight || 560}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <div className="p-4">
                    <h3 className="font-editorial text-sm font-medium leading-snug text-[#efe3cf] line-clamp-2 group-hover:text-[#e09a43]">
                      {art.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[10px] text-[#958a80]">{art.readTime}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 17 Topic Clusters Quick Bar */}
      <div className="wrap pt-10">
        <div className="flex flex-wrap gap-2">
          {CLUSTERS.map((c) => (
            <Link
              key={c.id}
              href={`/categoria/${c.id}/`}
              className="rounded-full border border-[#d6c7b2] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#1a1310] hover:border-[#6b1a2c] hover:text-[#6b1a2c] transition-colors"
            >
              {c.icon} {c.shortName}
            </Link>
          ))}
        </div>
      </div>

      <ClusterHubView
        title="Todas las Guías y Comparativas de Parrilla"
        subtitle="Índice completo de análisis de parrillas, sartenes de hierro fundido, cuchillos, termómetros, cortes de carne, puntos de cocción, maduración y cocina peruana de fuego."
        badge="Cuaderno del Parrillero · 20sobre20.com"
        articles={articles}
        currentPage={1}
        basePath="/guias"
      />
    </div>
  );
}
