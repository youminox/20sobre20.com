import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto | ${SITE_DOMAIN}`,
  description: `Datos identificativos del titular legal y canal de contacto oficial de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <div className="bg-[#f5efe6] text-[#1a1310] py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#6b1a2c]">
          Aviso Legal y Contacto
        </h1>
        <div className="rounded-3xl border border-[#dfd2be] bg-white p-5 sm:p-9 space-y-4 break-words text-sm sm:text-base leading-relaxed text-[#2d231e]">
          <ul className="space-y-2">
            <li>
              <strong>Dominio:</strong> {SITE_DOMAIN}
            </li>
            <li>
              <strong>Propietario y responsable editorial:</strong>{" "}
              <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#6b1a2c] underline">
                {LEGAL_OWNER.name}
              </Link>
            </li>
            <li>
              <strong>Domicilio:</strong> {LEGAL_OWNER.address}
            </li>
            <li>
              <strong>Correo electrónico de contacto:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#6b1a2c] underline">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>
          <p className="pt-2">
            <strong>Nota de transparencia:</strong> Esta propuesta web ha sido elaborada por{" "}
            {LEGAL_OWNER.name} (Charlie Lingan) y se encuentra próxima a ser aprobada por 20sobre20.
            Para cualquier consulta comercial, legal, de marca o colaboración, escríbenos
            directamente a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold text-[#6b1a2c] underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
