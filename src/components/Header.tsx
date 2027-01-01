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
  { href: "/", label: "Inicio", mobileLabel: "Inicio" },
  { href: "/carta/", label: "La Carta", mobileLabel: "La Carta" },
  { href: "/#historia", label: "Ganadería", mobileLabel: "Ganadería" },
  { href: "/#ubicacion", label: "Ubicación", mobileLabel: "Ubicación" },
  { href: "/guias/", label: "Guías", mobileLabel: "Guías Parrilleras" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [region, setRegion] = useState<AmazonStoreRegion>("ES");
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
          ? "border-b border-[#f6ecdc]/18 bg-[#24150e]/94 backdrop-blur-md"
          : "border-b border-[#f6ecdc]/14 bg-[#281810]/85 backdrop-blur-sm"
      }`}
    >
      <div className="wrap flex h-[78px] sm:h-[84px] items-center justify-between gap-3 xl:grid xl:grid-cols-[1fr_auto_1fr] xl:items-center xl:gap-6">
        {/* Mobile/Tablet left spacer matching the 40x40 hamburger button so the logo stays dead-center */}
        <div aria-hidden="true" className="h-10 w-10 shrink-0 xl:hidden" />

        {/* Desktop Left Navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden xl:flex items-center gap-5 2xl:gap-6 justify-self-start"
        >
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : !item.href.startsWith("/#") && pathname?.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative whitespace-nowrap font-caps text-[11.5px] font-semibold uppercase tracking-[0.14em] transition-colors ${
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

        {/* Centered & Enlarged Brand Logo across Mobile, Tablet & Desktop */}
        <Link
          href="/"
          className="flex items-center justify-center shrink-0 xl:justify-self-center"
          aria-label="20sobre20 Inicio"
        >
          <img
            src="/media/pe-logo-marca.webp"
            alt="veinte sobre veinte"
            width={220}
            height={45}
            className="h-[38px] min-[390px]:h-10 sm:h-11 w-auto max-w-[56vw] object-contain"
          />
        </Link>

        {/* Desktop Right Actions */}
        <div className="hidden xl:flex items-center justify-end gap-2.5 justify-self-end">
          <button
            type="button"
            onClick={toggleRegion}
            title="Cambiar tienda de Amazon (España / USA-Latam)"
            className="rounded-full border border-[#efe3cf]/20 px-2.5 py-1.5 font-mono text-[10px] font-bold text-[#efe3cf]/80 hover:border-[#b9803a] hover:text-[#efe3cf] transition-colors cursor-pointer"
          >
            {region === "ES" ? "🇪🇸 ES" : "🌎 US/PE"}
          </button>

          <button
            type="button"
            onClick={() => openChat()}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#b9803a]/60 bg-[#b9803a]/15 px-3.5 py-2 text-xs font-semibold text-[#efe3cf] hover:bg-[#b9803a]/28 transition-colors cursor-pointer"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Parrillero IA
          </button>

          <a
            href={RESTAURANT.whatsappReserveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#efe3cf] px-4 py-2 font-editorial text-xs font-semibold text-[#16120f] hover:bg-white transition-colors"
          >
            Reservar mesa
          </a>
        </div>

        {/* Mobile/Tablet Hamburger Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Abrir menú"
          className="xl:hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#efe3cf]/25 text-[#efe3cf] cursor-pointer"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="xl:hidden border-t border-[#f6ecdc]/15 bg-[#26170f] px-5 py-5 space-y-3">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="block py-1.5 font-caps text-xs font-semibold uppercase tracking-[0.14em] text-[#efe3cf]/90"
            >
              {item.mobileLabel}
            </Link>
          ))}
          <div className="pt-3 border-t border-[#efe3cf]/10 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={toggleRegion}
              title="Cambiar tienda de Amazon (España / USA-Latam)"
              className="rounded-full border border-[#efe3cf]/25 px-3.5 py-2.5 font-mono text-[11px] font-bold text-[#efe3cf]"
            >
              {region === "ES" ? "🇪🇸 Amazon ES" : "🌎 Amazon US/PE"}
            </button>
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
