import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon | ${SITE_DOMAIN}`,
  description: `Declaración oficial de participación en el Programa de Afiliados de Amazon ES y Amazon USA en ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <div className="bg-[#f5efe6] text-[#1a1310] py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#6b1a2c]">
          Aviso de Afiliados de Amazon
        </h1>
        <div className="rounded-3xl border border-[#dfd2be] bg-white p-5 sm:p-9 space-y-4 break-words text-sm sm:text-base leading-relaxed text-[#2d231e]">
          <p>
            <strong>{SITE_DOMAIN}</strong>, propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#6b1a2c] underline">
              {LEGAL_OWNER.name}
            </Link>{" "}
            (domiciliado en {LEGAL_OWNER.address}, correo{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
              {LEGAL_OWNER.email}
            </a>
            ), participa en el Programa de Afiliados de Amazon EU (España, identificador{" "}
            <code>charlielingan-21</code>) y en el Programa de Afiliados de Amazon Services LLC
            (Estados Unidos y Latinoamérica, identificador <code>charlielingan-20</code>).
          </p>
          <p className="rounded-2xl bg-[#faf6f0] border border-[#e3d7c6] p-4 font-semibold">
            En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que
            cumplen los requisitos aplicables. Esto no representa ningún costo adicional para el
            comprador.
          </p>
          <p>
            Todos los enlaces comerciales hacia Amazon se identifican con los atributos técnicos{" "}
            <code>rel=&quot;nofollow sponsored&quot;</code> y se abren en una nueva pestaña para
            garantizar la máxima transparencia. Los precios, disponibilidad y condiciones de envío
            son responsabilidad exclusiva de Amazon y pueden variar en cualquier momento.
          </p>
          <p>
            Amazon y el logotipo de Amazon son marcas comerciales de Amazon.com, Inc. o de sus
            filiales.
          </p>
        </div>
      </div>
    </div>
  );
}
