import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `CARLOS EDEN LINGAN BORJA — Propietario Editorial de ${SITE_DOMAIN}`,
  description: `Información oficial sobre ${LEGAL_OWNER.name} (Charlie Lingan), propietario legal, fundador y responsable editorial de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/carlos-eden-lingan-borja/` },
};

export default function CarlosEdenLinganBorjaPage() {
  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/carlos-eden-lingan-borja/#profilepage`,
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        name: `${LEGAL_OWNER.name} — Propietario Editorial de ${SITE_DOMAIN}`,
        inLanguage: "es",
        mainEntity: { "@id": `${SITE_URL}/carlos-eden-lingan-borja/#person` },
      },
      {
        "@type": "Person",
        "@id": `${SITE_URL}/carlos-eden-lingan-borja/#person`,
        name: LEGAL_OWNER.name,
        alternateName: "Charlie Lingan",
        jobTitle: "Propietario, Fundador y Responsable Editorial",
        email: `mailto:${LEGAL_OWNER.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lima",
          addressCountry: "PE",
        },
        url: "https://charlielingan.com",
        sameAs: ["https://charlielingan.com"],
      },
    ],
  };

  return (
    <div className="bg-[#f5efe6] text-[#1a1310] py-12 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-3xl sm:rounded-[2.25rem] bg-[#140e0c] border border-[#b9803a]/35 p-5 sm:p-12 text-[#efe3cf]">
          <span className="inline-block max-w-full break-words rounded-2xl sm:rounded-full bg-[#6b1a2c] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#efe3cf]">
            Titularidad Legal y Transparencia Editorial
          </span>
          <h1 className="mt-4 break-words font-editorial text-2xl sm:text-5xl font-medium leading-[1.08]">
            {LEGAL_OWNER.name}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#b8aca0]">
            Propietario legal, fundador y responsable editorial de <strong>{SITE_DOMAIN}</strong>{" "}
            ({SITE_NAME}) · Domiciliado en {LEGAL_OWNER.address}.
          </p>
        </header>

        <section className="v20-card rounded-3xl border border-[#dfd2be] bg-white p-5 sm:p-9 space-y-4 break-words">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#6b1a2c]">
            Por qué creamos {SITE_DOMAIN}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#2d231e]">
            Creamos <strong>{SITE_DOMAIN}</strong> con una doble vocación muy clara: ofrecer una
            experiencia digital moderna, rápida e interactiva —equipada con inteligencia artificial
            y carta en vivo— inspirada en la propuesta gastronómica de carnes Angus y Hereford de
            20sobre20 en Punta Hermosa (proyecto web elaborado y próximo a ser aprobado por
            20sobre20), y al mismo tiempo brindar a los amantes de la parrilla en español guías
            honestas, claras y bien documentadas sobre cortes, maduración, puntos de cocción y
            equipamiento real disponible en Amazon.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-[#2d231e]">
            Cada comparativa y guía publicada en este dominio busca resolver dudas concretas antes
            de encender el carbón o comprar una parrilla, sartén de hierro fundido, termómetro o
            cuchillo: priorizamos especificaciones verificables, durabilidad real y transparencia
            total sobre las ventajas y límites de cada producto.
          </p>
        </section>

        <section className="v20-card rounded-3xl border border-[#dfd2be] bg-white p-5 sm:p-9 space-y-4 break-words">
          <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#6b1a2c]">
            Trayectoria Empresarial y Respaldo de Charlie Lingan
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#2d231e]">
            Soy <strong>{LEGAL_OWNER.name}</strong>, conocido profesionalmente como{" "}
            <strong>Charlie Lingan</strong>, emprendedor digital e ingeniero enfocado en comercio
            electrónico, medios especializados y soluciones web con inteligencia artificial desde
            Lima, Perú.
          </p>
          <div className="grid gap-4 sm:grid-cols-3 pt-2">
            <div className="rounded-2xl border border-[#e6dac8] bg-[#faf6f0] p-4">
              <p className="font-editorial text-lg font-bold text-[#1a1310]">You Minox</p>
              <p className="mt-1 text-xs leading-relaxed text-[#5e5248]">
                Marca de cuidado personal y comercio electrónico con presencia regional y gestión
                directa de clientes.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e6dac8] bg-[#faf6f0] p-4">
              <p className="font-editorial text-lg font-bold text-[#1a1310]">Venzzio</p>
              <p className="mt-1 text-xs leading-relaxed text-[#5e5248]">
                Iniciativa comercial de retail digital enfocada en catálogo seleccionado y
                experiencia de compra directa.
              </p>
            </div>
            <div className="rounded-2xl border border-[#e6dac8] bg-[#faf6f0] p-4">
              <p className="font-editorial text-lg font-bold text-[#1a1310]">Proflimsa</p>
              <p className="mt-1 text-xs leading-relaxed text-[#5e5248]">
                Respaldo empresarial en soluciones y suministros profesionales con operación
                consolidada en el Perú.
              </p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-[#2d231e] pt-2">
            Puedes conocer más sobre mis proyectos, publicaciones y trayectoria profesional en mi
            sitio web oficial:{" "}
            <a
              href="https://charlielingan.com"
              className="font-bold text-[#6b1a2c] underline underline-offset-4 hover:text-[#1a1310]"
            >
              charlielingan.com
            </a>
            .
          </p>
        </section>

        <section className="v20-card rounded-3xl border border-[#d6c7b2] bg-[#fffaf2] p-5 sm:p-9 space-y-4 break-words">
          <h2 className="font-editorial text-2xl font-bold text-[#6b1a2c]">
            Contacto Directo y Compromiso de Transparencia
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#2d231e]">
            Si tienes alguna consulta sobre nuestras guías parrilleras, deseas proponer una mejora,
            ejercer tus derechos de privacidad o conversar sobre la aprobación y transferencia
            oficial de este proyecto web para 20sobre20, puedes escribirme directamente a{" "}
            <a
              href={`mailto:${LEGAL_OWNER.email}`}
              className="font-bold text-[#6b1a2c] underline underline-offset-4"
            >
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
          <p className="text-xs text-[#5e5248]">
            Cumplimos de forma transparente con las políticas del Programa de Afiliados de Amazon y
            Google AdSense. Consulta también nuestra{" "}
            <Link href="/sobre-nosotros/" className="font-semibold underline">
              metodología editorial
            </Link>{" "}
            y{" "}
            <Link href="/aviso-afiliados-amazon/" className="font-semibold underline">
              aviso de afiliados
            </Link>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
