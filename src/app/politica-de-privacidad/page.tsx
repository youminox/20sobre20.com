import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `Política de Privacidad | ${SITE_DOMAIN}`,
  description: `Política de privacidad, tratamiento de datos del chat IA, solicitudes de reserva y cookies de ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PrivacidadPage() {
  return (
    <div className="bg-[#f5efe6] text-[#1a1310] py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-6">
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#6b1a2c]">
          Política de Privacidad
        </h1>
        <div className="rounded-3xl border border-[#dfd2be] bg-white p-5 sm:p-9 space-y-4 break-words text-sm sm:text-base leading-relaxed text-[#2d231e]">
          <p>
            El presente sitio web <strong>{SITE_DOMAIN}</strong> es propiedad de{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold text-[#6b1a2c] underline">
              {LEGAL_OWNER.name}
            </Link>
            , domiciliado en {LEGAL_OWNER.address}, con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
          <h2 className="font-editorial text-xl font-bold text-[#6b1a2c]">
            1. Datos recopilados en el Chat IA y formulario de reservas
          </h2>
          <p>
            Cuando interactúas con El Parrillero IA o completas el formulario de solicitud de mesa
            (nombre, número de comensales, fecha, hora y ocasión), almacenamos esos datos de forma
            segura para responder tus consultas, mejorar la calidad de las recomendaciones y
            facilitar el envío de tu solicitud hacia WhatsApp. No vendemos ni cedemos datos
            personales a terceros ajenos a la operación del servicio.
          </p>
          <h2 className="font-editorial text-xl font-bold text-[#6b1a2c]">
            2. Cookies, publicidad y enlaces de terceros
          </h2>
          <p>
            {SITE_DOMAIN} utiliza almacenamiento local del navegador para recordar tu preferencia de
            tienda Amazon (España o USA/Latam) y el identificador anónimo de sesión del chat.
            Asimismo, el sitio puede mostrar anuncios gestionados por Google AdSense, que emplea
            cookies conforme a las políticas de privacidad de Google.
          </p>
          <h2 className="font-editorial text-xl font-bold text-[#6b1a2c]">
            3. Derechos del usuario
          </h2>
          <p>
            Puedes solicitar el acceso, rectificación o eliminación de cualquier registro asociado a
            tu consulta escribiendo a{" "}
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
