"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { RESTAURANT } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";
import {
  detectUserAmazonRegion,
  setUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/carta/", label: "La Carta" },
  { href: "/#historia", label: "Ganadería" },
  { href: "/#ubicacion", label: "Ubicación" },
  { href: "/guias/", label: "Guías Parrilleras" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [region, setRegion] = useState<AmazonStoreRegion>("US");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleRegion = () => {
    const next: AmazonStoreRegion = region === "ES" ? "US" : "ES";
    setRegion(next);
    setUserAmazonRegion(next);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled
          ? "border-b border-[#efe3cf]/15 bg-[#0c0b0b]/92 backdrop-blur-md"
          : "border-b border-[#efe3cf]/12 bg-[#0c0b0b]/80 backdrop-blur-sm"
      }`}
    >
      <div className="wrap flex h-[74px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 shrink-0" aria-label="20sobre20 Inicio">
          <img
            src="/media/pe-logo-marca.webp"
            alt="veinte sobre veinte"
            width={154}
            height={36}
            className="h-7 w-auto sm:h-8 object-contain"
          />
        </Link>

        <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : !item.href.startsWith("/#") && pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative font-caps text-[12px] font-semibold uppercase tracking-[0.15em] transition-colors ${
                  active ? "text-[#efe3cf]" : "text-[#efe3cf]/75 hover:text-[#efe3cf]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-[#b9803a]" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="hidden sm:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleRegion}
            title="Cambiar tienda de Amazon (España / USA-Latam)"
            className="rounded-full border border-[#efe3cf]/20 px-2.5 py-1.5 font-mono text-[10px] font-bold text-[#efe3cf]/80 hover:border-[#b9803a] hover:text-[#efe3cf] transition-colors"
          >
            {region === "ES" ? "🇪🇸 ES" : "🌎 US/PE"}
          </button>

          <button
            type="button"
            onClick={() => openChat()}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#b9803a]/60 bg-[#b9803a]/15 px-3.5 py-2 text-xs font-semibold text-[#efe3cf] hover:bg-[#b9803a]/28 transition-colors cursor-pointer"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Parrillero IA
          </button>

          <a
            href={RESTAURANT.whatsappReserveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#efe3cf] px-4 py-2 font-editorial text-xs font-semibold text-[#16120f] hover:bg-white transition-colors"
          >
            Reservar mesa
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Abrir menú"
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#efe3cf]/25 text-[#efe3cf]"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-[#efe3cf]/15 bg-[#0c0b0b] px-5 py-5 space-y-3">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-1.5 font-caps text-xs font-semibold uppercase tracking-[0.14em] text-[#efe3cf]/90"
            >
              {item.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-[#efe3cf]/10 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openChat();
              }}
              className="flex-1 rounded-full border border-[#b9803a] bg-[#b9803a]/20 px-4 py-2.5 text-xs font-bold text-[#efe3cf]"
            >
              🔥 Preguntar al Parrillero IA
            </button>
            <a
              href={RESTAURANT.whatsappReserveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 rounded-full bg-[#efe3cf] px-4 py-2.5 text-center text-xs font-bold text-[#16120f]"
            >
              Reservar WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
