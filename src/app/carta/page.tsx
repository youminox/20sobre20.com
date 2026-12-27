import type { Metadata } from "next";
import Link from "next/link";
import { MENU_SECTIONS } from "@/data/menu";
import { RESTAURANT, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: "Carta Completa y Precios | 20sobre20 Punta Hermosa",
  description:
    "Consulta la carta oficial de 20sobre20 (veinte sobre veinte) en Punta Hermosa: Producción Exclusiva madurada 21 días, Angus Reserva, USDA Prime, Wagyu BMS 8-9, platos de la casa, hamburguesas, postres y bebidas.",
  alternates: {
    canonical: `${SITE_URL}/carta/`,
  },
};

export default function CartaPage() {
  const menuSchema = {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: "Carta Oficial 20sobre20 · veinte sobre veinte",
    url: `${SITE_URL}/carta/`,
    inLanguage: "es",
    hasMenuSection: MENU_SECTIONS.map((sec) => ({
      "@type": "MenuSection",
      name: sec.title,
      description: sec.subtitle || sec.eyebrow,
      hasMenuItem: sec.items.map((item) => ({
        "@type": "MenuItem",
        name: item.name,
        description: item.description || item.weight || sec.title,
        offers: {
          "@type": "Offer",
          price: item.price,
          priceCurrency: "PEN",
        },
      })),
    })),
  };

  return (
    <div className="bg-[#f5efe6] text-[#1a1310] pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuSchema) }}
      />

      {/* Editorial Menu Header */}
      <header className="border-b border-[#dfd2be] bg-[#120d0b] py-14 sm:py-20 text-[#efe3cf]">
        <div className="wrap">
          <nav className="text-xs text-[#958a80] flex items-center gap-2">
            <Link href="/" className="hover:text-[#efe3cf]">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#e09a43]">La Carta</span>
          </nav>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b9803a]">
                veinte sobre veinte · Punta Hermosa
              </p>
              <h1 className="mt-2 font-editorial text-4xl sm:text-6xl font-medium leading-[1.05]">
                Nuestra Carta Completa
              </h1>
              <p className="mt-4 text-sm sm:text-base text-[#a89d92]">
                Origen propio Angus y Hereford desde 2015, trazabilidad por lote y 21 días de
                maduración seca en nuestros cortes nacionales. Precios expresados en Soles (S/).
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <a
                href={RESTAURANT.whatsappReserveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#efe3cf] px-6 py-3 text-xs font-bold text-[#16120f] hover:bg-white transition-colors"
              >
                💬 Reservar mesa
              </a>
              <a
                href={RESTAURANT.menuPdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#efe3cf]/30 px-5 py-3 text-xs font-semibold text-[#efe3cf] hover:border-[#b9803a] transition-colors"
              >
                Abrir carta en PDF ↗
              </a>
            </div>
          </div>

          {/* Quick section jump pills */}
          <div className="mt-8 flex flex-wrap gap-2">
            {MENU_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="rounded-full border border-[#efe3cf]/18 bg-[#1b1512] px-3.5 py-1.5 text-xs font-medium text-[#efe3cf]/85 hover:border-[#b9803a] hover:text-[#e09a43] transition-colors"
              >
                {sec.title}
              </a>
            ))}
          </div>
        </div>
      </header>

      {/* Menu Sections */}
      <div className="wrap mt-12 space-y-14">
        {MENU_SECTIONS.map((sec) => (
          <section
            key={sec.id}
            id={sec.id}
            className="scroll-mt-24 rounded-3xl sm:rounded-[2rem] border border-[#dfd2be] bg-white p-5 sm:p-10 shadow-xs"
          >
            <div className="border-b border-[#e8dece] pb-5">
              <p className="font-caps text-[10px] font-bold uppercase tracking-[0.22em] text-[#b9803a]">
                {sec.eyebrow}
              </p>
              <h2 className="mt-1 break-words font-editorial text-2xl sm:text-4xl font-semibold text-[#6b1a2c]">
                {sec.title}
              </h2>
              {sec.subtitle && (
                <p className="mt-2 max-w-3xl text-sm text-[#5e5248]">{sec.subtitle}</p>
              )}
              {sec.note && (
                <p className="mt-3 inline-block max-w-full break-words rounded-2xl sm:rounded-full bg-[#f5efe6] px-3.5 py-1 font-mono text-[11px] font-bold text-[#6b1a2c]">
                  ★ {sec.note}
                </p>
              )}
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
              {sec.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 border-b border-dashed border-[#e4d9c8] pb-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-editorial text-base sm:text-lg font-bold text-[#1a1310]">
                        {item.name}
                      </h3>
                      {item.badge && (
                        <span className="rounded-full bg-[#6b1a2c] px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#efe3cf]">
                          {item.badge}
                        </span>
                      )}
                    </div>
                    {item.description && (
                      <p className="mt-1 text-xs sm:text-sm text-[#5e5248] leading-relaxed">
                        {item.description}
                      </p>
                    )}
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="font-editorial text-base sm:text-lg font-bold text-[#6b1a2c]">
                      {item.priceDisplay}
                    </span>
                    {item.weight && (
                      <span className="block font-mono text-[10px] text-[#7a6c60]">
                        {item.weight}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        <p className="text-center text-xs text-[#7a6c60]">
          Algunos productos pueden variar según disponibilidad y temporada. Precios referenciales
          basados en la carta oficial de 20sobre20 en Punta Hermosa.
        </p>
      </div>
    </div>
  );
}
