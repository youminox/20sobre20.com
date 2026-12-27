import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Términos y Condiciones | ${SITE_DOMAIN}`,
  description: `Condiciones de uso, propiedad intelectual y limitación de responsabilidad de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosPage() {
  return (
    <div className="bg-[#f5efe6] text-[#1a1310] py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#6b1a2c]">
          Términos y Condiciones de Uso
        </h1>
        <div className="rounded-3xl border border-[#dfd2be] bg-white p-5 sm:p-9 space-y-4 break-words text-sm sm:text-base leading-relaxed text-[#2d231e]">
          <p>
            El acceso y navegación en <strong>{SITE_DOMAIN}</strong> implica la aceptación de estos
            Términos y Condiciones. El titular y propietario del dominio es{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#6b1a2c] underline">
              {LEGAL_OWNER.name}
            </Link>
            , domiciliado en {LEGAL_OWNER.address} ({LEGAL_OWNER.email}).
          </p>
          <h2 className="font-editorial text-xl font-bold text-[#6b1a2c]">
            1. Contenido informativo, carta referencial y asistente IA
          </h2>
          <p>
            La carta, precios y horarios publicados tienen carácter informativo y referencial, y
            pueden variar según temporada o disponibilidad del establecimiento. Las respuestas de El
            Parrillero IA son orientativas; en caso de alergias o restricciones alimentarias graves,
            confirma siempre directamente con el personal de sala.
          </p>
          <h2 className="font-editorial text-xl font-bold text-[#6b1a2c]">
            2. Enlaces externos y afiliación
          </h2>
          <p>
            Nuestras guías parrilleras incluyen enlaces de afiliado hacia Amazon España y Amazon USA.
            Las compras, garantías, facturación y entregas son gestionadas íntegramente por los
            comercios de destino.
          </p>
        </div>
      </div>
    </div>
  );
}
