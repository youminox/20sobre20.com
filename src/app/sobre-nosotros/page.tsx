import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial | ${SITE_DOMAIN}`,
  description: `Cómo investigamos, evaluamos parrillas, cuchillos, termómetros y cortes de carne en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <div className="bg-[#f5efe6] text-[#1a1310] py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <header className="rounded-3xl sm:rounded-[2rem] bg-[#140e0c] p-5 sm:p-10 text-[#efe3cf]">
          <p className="font-caps text-[10px] font-bold uppercase tracking-[0.22em] text-[#e09a43]">
            Identidad y Metodología · {SITE_DOMAIN}
          </p>
          <h1 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium">
            Sobre Nosotros y Cómo Evaluamos
          </h1>
          <p className="mt-3 text-sm text-[#a89d92]">
            Transparencia total sobre nuestra propuesta digital para 20sobre20 y el rigor técnico de
            nuestras guías de parrilla.
          </p>
        </header>

        <section className="rounded-3xl border border-[#dfd2be] bg-white p-5 sm:p-9 space-y-4 break-words text-sm sm:text-base leading-relaxed text-[#2d231e]">
          <h2 className="font-editorial text-2xl font-bold text-[#6b1a2c]">
            Sobre este proyecto web
          </h2>
          <p>
            <strong>{SITE_DOMAIN}</strong> ({SITE_NAME}) es un portal digital elaborado por{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#6b1a2c] underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            (Charlie Lingan), domiciliado en {LEGAL_OWNER.address}, próximo a ser aprobado por el
            restaurante 20sobre20 en Punta Hermosa. Combina una vitrina gastronómica interactiva con
            asistente de inteligencia artificial y un cuaderno editorial especializado en cultura de
            parrilla, cortes de carne y equipamiento disponible en Amazon España y USA/Latinoamérica.
          </p>

          <h2 className="pt-2 font-editorial text-2xl font-bold text-[#6b1a2c]">
            Cómo investigamos y evaluamos los productos
          </h2>
          <ul className="space-y-2.5 list-disc pl-5">
            <li>
              <strong>Verificación de catálogo real:</strong> Solo analizamos marcas y modelos
              comercializados realmente en Amazon (`amazon.es` y `amazon.com`), contrastando fichas
              de fabricante (espesor del acero o hierro fundido, precisión de sondas en °C, tipo de
              acero en cuchillos y estabilidad térmica).
            </li>
            <li>
              <strong>Comparación honesta de pros y contras:</strong> Ningún producto es perfecto
              para todos los usuarios. Indicamos siempre para qué perfil conviene cada modelo y qué
              limitaciones presenta antes de comprar.
            </li>
            <li>
              <strong>Cobertura hispana unificada:</strong> Adaptamos términos entre España y
              Latinoamérica (parrilla/barbacoa/asador, bife/chuletón, picaña/picanha) y ofrecemos
              enlaces geolocalizados hacia Amazon España y Amazon USA/Latam.
            </li>
          </ul>

          <p className="pt-2 text-xs text-[#5e5248]">
            Contacto editorial:{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#6b1a2c] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
