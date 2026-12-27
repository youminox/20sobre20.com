import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio HTML | ${SITE_DOMAIN}`,
  description: `Mapa completo de secciones, carta, categorías y publicaciones activas indexables de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();
  const byCluster = new Map<string, typeof published>();
  for (const a of published) {
    const arr = byCluster.get(a.cluster) || [];
    arr.push(a);
    byCluster.set(a.cluster, arr);
  }

  return (
    <div className="bg-[#f5efe6] text-[#1a1310] py-12 sm:py-16">
      <div className="wrap space-y-10">
        <header className="rounded-[2rem] bg-[#140e0c] p-7 sm:p-10 text-[#efe3cf]">
          <p className="font-caps text-[10px] font-bold uppercase tracking-[0.22em] text-[#e09a43]">
            Arquitectura Rastreada · {SITE_DOMAIN}
          </p>
          <h1 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium">Mapa del Sitio</h1>
          <p className="mt-3 text-sm text-[#a89d92]">
            Índice HTML directo de la Home, carta oficial, páginas institucionales, 17 categorías y{" "}
            {published.length} artículos actualmente publicados e indexables.
          </p>
        </header>

        <section className="rounded-3xl border border-[#dfd2be] bg-white p-6 sm:p-8">
          <h2 className="font-editorial text-2xl font-bold text-[#6b1a2c]">Secciones Principales</h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-sm">
            {[
              { href: "/", label: "Inicio — 20sobre20 Restaurante" },
              { href: "/carta/", label: "Carta Completa y Precios" },
              { href: "/guias/", label: "Guías y Comparativas de Parrilla" },
              { href: "/sobre-nosotros/", label: "Sobre Nosotros y Metodología" },
              { href: "/carlos-eden-lingan-borja/", label: "Propietario Editorial — Carlos Eden Lingan Borja" },
              { href: "/aviso-afiliados-amazon/", label: "Aviso de Afiliados de Amazon" },
              { href: "/politica-de-privacidad/", label: "Política de Privacidad" },
              { href: "/terminos-y-condiciones/", label: "Términos y Condiciones" },
              { href: "/aviso-legal/", label: "Aviso Legal y Contacto" },
            ].map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="font-semibold text-[#1a1310] hover:text-[#6b1a2c] underline underline-offset-4 decoration-[#d6c7b2]">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {CLUSTERS.map((cluster) => {
            const items = byCluster.get(cluster.id) || [];
            return (
              <section
                key={cluster.id}
                className="min-w-0 rounded-3xl border border-[#dfd2be] bg-white p-5 sm:p-6 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#eee5d8] pb-3">
                  <Link
                    href={`/categoria/${cluster.id}/`}
                    className="min-w-0 break-words font-editorial text-lg font-bold text-[#6b1a2c] hover:underline"
                  >
                    {cluster.icon} {cluster.name}
                  </Link>
                  <span className="shrink-0 font-mono text-xs text-[#7a6c60]">{items.length} activas</span>
                </div>
                <ul className="space-y-1.5 text-xs">
                  {items.map((a) => (
                    <li key={a.slug}>
                      <Link
                        href={`/${a.slug}/`}
                        className="break-words text-[#2d231e] hover:text-[#6b1a2c] hover:underline"
                      >
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>
    </div>
  );
}
