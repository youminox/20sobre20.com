import Link from "next/link";
import { LEGAL_OWNER, RESTAURANT, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-[#f6ecdc]/14 bg-[#1d110b] text-[#f6ecdc]/85">
      <div className="wrap py-8 sm:py-10">
        <div className="grid gap-7 md:grid-cols-2 md:items-start">
          <div>
            <Link href="/" className="inline-block">
              <img
                src="/media/pe-logo-marca.webp"
                alt="veinte sobre veinte"
                width={170}
                height={40}
                className="h-7 w-auto object-contain"
              />
            </Link>
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#958a80]">
              {RESTAURANT.tagline}. Ganadería propia Angus y Hereford desde{" "}
              {RESTAURANT.foundedRanchYear}, maduración seca de {RESTAURANT.dryAgingDays} días y
              cocina de fuego en Punta Hermosa, Lima.
            </p>
            <div className="mt-3 space-y-1 text-xs text-[#efe3cf]/80">
              <p>📍 {RESTAURANT.address}</p>
              <p>📞 Reservas WhatsApp: {RESTAURANT.phoneDisplay}</p>
              <p>🕒 Mar–Sáb 12:30–23:00 · Dom–Lun 12:30–21:00</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-[#b9803a]">
              <a
                href={RESTAURANT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#efe3cf]"
              >
                Instagram
              </a>
              <span>·</span>
              <a
                href={RESTAURANT.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#efe3cf]"
              >
                TikTok
              </a>
              <span>·</span>
              <a
                href={RESTAURANT.storeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#efe3cf]"
              >
                Tienda 20sobre20.pe
              </a>
            </div>
          </div>

          <div>
            <p className="font-caps text-[11px] font-bold uppercase tracking-[0.16em] text-[#b9803a]">
              Transparencia y Legal
            </p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#efe3cf]/80">
              <li>
                <Link href="/sobre-nosotros/" className="hover:text-[#b9803a] transition-colors">
                  Sobre Nosotros y Metodología
                </Link>
              </li>
              <li>
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="hover:text-[#b9803a] transition-colors"
                >
                  Propietario Editorial
                </Link>
              </li>
              <li>
                <Link
                  href="/aviso-afiliados-amazon/"
                  className="hover:text-[#b9803a] transition-colors"
                >
                  Aviso de Afiliados de Amazon
                </Link>
              </li>
              <li>
                <Link
                  href="/politica-de-privacidad/"
                  className="hover:text-[#b9803a] transition-colors"
                >
                  Política de Privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/terminos-y-condiciones/"
                  className="hover:text-[#b9803a] transition-colors"
                >
                  Términos y Condiciones
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal/" className="hover:text-[#b9803a] transition-colors">
                  Aviso Legal y Contacto
                </Link>
              </li>
              <li>
                <Link href="/guias/" className="hover:text-[#b9803a] transition-colors">
                  Artículos de Interés
                </Link>
              </li>
              <li>
                <Link href="/mapa-del-sitio/" className="hover:text-[#b9803a] transition-colors">
                  Mapa del Sitio
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-7 border-t border-[#efe3cf]/10 pt-4 space-y-2 text-xs text-[#958a80]">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[#efe3cf]/85">
              Esta web es Propiedad de{" "}
              <Link
                href="/carlos-eden-lingan-borja/"
                className="font-bold text-[#b9803a] underline decoration-[#b9803a]/50 underline-offset-4 hover:text-[#efe3cf]"
              >
                {LEGAL_OWNER.name}
              </Link>
              .
            </p>
            <p>
              © {new Date().getFullYear()} {SITE_DOMAIN} · {LEGAL_OWNER.address} ·{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="underline hover:text-[#efe3cf]">
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>
          <p className="text-[11px] text-[#efe3cf]/70">
            Página elaborada por{" "}
            <a
              href="https://charlielingan.com"
              target="_blank"
              rel="noopener"
              className="font-semibold text-[#b9803a] underline underline-offset-4 hover:text-[#efe3cf]"
            >
              Charlie Lingan
            </a>
            , próxima a ser aprobada por 20sobre20.
          </p>
        </div>
      </div>
    </footer>
  );
}
