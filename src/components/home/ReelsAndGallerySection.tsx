"use client";

import { useRef, useState } from "react";
import { RESTAURANT } from "@/lib/site";

interface ReelItem {
  title: string;
  platform: string;
  network: "Instagram" | "TikTok";
  poster: string;
  url: string;
  embedUrl: string;
  tag: string;
}

const REELS: ReelItem[] = [
  {
    title: "Cortes marmoleados frente a la brasa",
    platform: "Instagram Reel",
    network: "Instagram",
    poster: "/media/ig-01-cortes-fuego.webp",
    url: "https://www.instagram.com/israel.laura/reel/DhaRlNmSHmG/",
    embedUrl: "https://www.instagram.com/reel/DhaRlNmSHmG/embed/",
    tag: "Parrilla viva",
  },
  {
    title: "Por qué nuestra carne Angus es única en el país",
    platform: "TikTok · 20.6K vistas",
    network: "TikTok",
    poster: "/media/tt-05-angus-peru.webp",
    url: "https://www.tiktok.com/@20sobre20.restaurante/video/7527861350777867525",
    embedUrl: "https://www.tiktok.com/player/v1/7527861350777867525?autoplay=1&rel=0",
    tag: "Origen propio",
  },
  {
    title: "Ganado Angus Bos taurus en nuestro establo",
    platform: "TikTok · 5.4K vistas",
    network: "TikTok",
    poster: "/media/tt-02-establo.webp",
    url: "https://www.tiktok.com/@20sobre20.restaurante/video/7548592392497089799",
    embedUrl: "https://www.tiktok.com/player/v1/7548592392497089799?autoplay=1&rel=0",
    tag: "Desde 2015",
  },
  {
    title: "Disfrutando el salón de Punta Hermosa",
    platform: "Instagram Reel",
    network: "Instagram",
    poster: "/media/ig-05-salon-interior.webp",
    url: "https://www.instagram.com/20sobre20.restaurante/reel/DRSZNeNkSiD/",
    embedUrl: "https://www.instagram.com/reel/DRSZNeNkSiD/embed/",
    tag: "Hospitalidad",
  },
  {
    title: "Experiencias corporativas y mesas largas",
    platform: "TikTok · 2.4K vistas",
    network: "TikTok",
    poster: "/media/tt-01-corporativo.webp",
    url: "https://www.tiktok.com/@20sobre20.restaurante/video/7574868850701880584",
    embedUrl: "https://www.tiktok.com/player/v1/7574868850701880584?autoplay=1&rel=0",
    tag: "Grupos",
  },
];

const GALLERY_PHOTOS = [
  { src: "/media/ig-07-ribeye-risotto.webp", caption: "Ribeye Angus sobre risotto de setas" },
  { src: "/media/pe-corte-dsc9960.webp", caption: "Marmoleo Producción Exclusiva" },
  { src: "/media/ig-09-corte-mesa.webp", caption: "Bife de Chorizo al punto en mesa" },
  { src: "/media/ig-12-fachada-noche.webp", caption: "Noche en Punta Hermosa" },
  { src: "/media/ig-02-ganado-angus.webp", caption: "Crianza propia Angus — lote 061" },
  { src: "/media/pe-corte-dsc9918.webp", caption: "Selección en madera y vacío" },
  { src: "/media/ig-03-equipo-fachada.webp", caption: "Nuestro equipo de cocina y sala" },
  { src: "/media/ig-08-ganadero-0572.webp", caption: "Trazabilidad real · arete 0572" },
];

export default function ReelsAndGallerySection() {
  const reelsTrackRef = useRef<HTMLDivElement | null>(null);
  const galleryTrackRef = useRef<HTMLDivElement | null>(null);

  const [playingUrl, setPlayingUrl] = useState<string | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const scrollTrack = (ref: React.RefObject<HTMLDivElement | null>, delta: number) => {
    ref.current?.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section className="v20-wood-surface border-t border-[#f6ecdc]/12 py-16 sm:py-24 text-[#f6ecdc]">
      <div className="wrap space-y-16 sm:space-y-20">
        {/* ================= REELS & TIKTOK HORIZONTAL CAROUSEL (INLINE PLAY) ================= */}
        <div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e09a43]">
                Instagram Reels & TikTok · Reproduce Aquí Mismo
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium text-[#f6ecdc]">
                El fuego en movimiento.
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollTrack(reelsTrackRef, -280)}
                  aria-label="Videos anteriores"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f6ecdc]/25 bg-[#3b2418]/80 text-sm text-[#f6ecdc] hover:border-[#e09a43] hover:text-[#e09a43] transition-colors cursor-pointer"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(reelsTrackRef, 280)}
                  aria-label="Siguientes videos"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#f6ecdc]/25 bg-[#3b2418]/80 text-sm text-[#f6ecdc] hover:border-[#e09a43] hover:text-[#e09a43] transition-colors cursor-pointer"
                >
                  ›
                </button>
              </div>
              <a
                href={RESTAURANT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#f6ecdc]/25 px-3.5 py-2 text-xs font-semibold hover:border-[#e09a43] hover:text-[#e09a43] transition-colors"
              >
                {RESTAURANT.instagramHandle}
              </a>
              <a
                href={RESTAURANT.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#f6ecdc]/25 px-3.5 py-2 text-xs font-semibold hover:border-[#e09a43] hover:text-[#e09a43] transition-colors"
              >
                TikTok ↗
              </a>
            </div>
          </div>

          {/* Horizontal Touch-Snap Carousel */}
          <div
            ref={reelsTrackRef}
            data-testid="reels-carousel"
            className="v20-no-scrollbar mt-7 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2"
          >
            {REELS.map((reel) => {
              const isPlaying = playingUrl === reel.url;
              return (
                <div
                  key={reel.url}
                  className="v20-wood-card group relative w-[72vw] max-w-[265px] sm:w-[248px] lg:w-[238px] shrink-0 snap-center sm:snap-start overflow-hidden rounded-3xl border shadow-[0_18px_40px_rgba(16,8,4,0.45)]"
                >
                  <div className="relative aspect-[9/15] w-full bg-[#1a100b]">
                    {isPlaying ? (
                      <>
                        <iframe
                          src={reel.embedUrl}
                          title={reel.title}
                          className="h-full w-full border-0 bg-black"
                          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                          allowFullScreen
                        />
                        <button
                          type="button"
                          onClick={() => setPlayingUrl(null)}
                          aria-label="Cerrar reproductor de video"
                          className="absolute right-2.5 top-2.5 z-20 flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/75 text-xs font-bold text-white hover:bg-[#6b1a2c] transition-colors cursor-pointer"
                        >
                          ✕
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setPlayingUrl(reel.url)}
                        aria-label={`Reproducir ${reel.title} aquí`}
                        className="relative block h-full w-full text-left cursor-pointer"
                      >
                        <img
                          src={reel.poster}
                          alt={reel.title}
                          width={420}
                          height={700}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f09] via-[#1a0f09]/25 to-transparent" />
                        <span className="absolute left-3 top-3 rounded-full bg-[#1f120b]/80 px-2.5 py-1 font-mono text-[10px] font-bold text-[#f0b45d] backdrop-blur-xs">
                          {reel.tag}
                        </span>
                        <span
                          aria-hidden="true"
                          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-13 w-13 items-center justify-center rounded-full border border-[#f6ecdc]/55 bg-[#6b1a2c]/85 text-base text-[#f6ecdc] shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-xs transition-transform duration-300 group-hover:scale-110"
                        >
                          ▶
                        </span>
                        <div className="absolute inset-x-0 bottom-0 p-3.5">
                          <p className="font-mono text-[10px] text-[#f0b45d]">{reel.platform}</p>
                          <p className="mt-1 text-xs font-semibold leading-snug text-[#f6ecdc]">
                            {reel.title}
                          </p>
                        </div>
                      </button>
                    )}
                  </div>

                  {/* Subtle fallback link below each card */}
                  <div className="flex items-center justify-between border-t border-[#f6ecdc]/12 bg-[#26160e] px-3.5 py-2 text-[10.5px]">
                    <span className="font-mono text-[#cbb8a3]">
                      {isPlaying ? "Reproduciendo aquí" : "Toca ▶ para ver aquí"}
                    </span>
                    <a
                      href={reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#e09a43] hover:text-[#f6ecdc] transition-colors"
                    >
                      Ver en {reel.network} ↗
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ================= COMPACT GALLERY FILMSTRIP ON MOBILE + 4x2 GRID ON DESKTOP ================= */}
        <div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e09a43]">
                Galería Oficial · @20sobre20.restaurante
              </p>
              <h2 className="mt-2 font-editorial text-2xl sm:text-4xl font-medium text-[#f6ecdc]">
                Cada veta, cada plato, cada noche en el sur.
              </h2>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-3">
              <p className="font-mono text-[11px] text-[#cbb8a3]">
                8 fotos · Toca para ampliar
              </p>
              <div className="flex lg:hidden items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollTrack(galleryTrackRef, -230)}
                  aria-label="Fotos anteriores"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f6ecdc]/25 bg-[#3b2418]/80 text-xs text-[#f6ecdc] cursor-pointer"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => scrollTrack(galleryTrackRef, 230)}
                  aria-label="Siguientes fotos"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f6ecdc]/25 bg-[#3b2418]/80 text-xs text-[#f6ecdc] cursor-pointer"
                >
                  ›
                </button>
              </div>
            </div>
          </div>

          <div
            ref={galleryTrackRef}
            data-testid="gallery-strip"
            className="v20-no-scrollbar mt-6 flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 lg:grid lg:grid-cols-4 lg:gap-4 lg:overflow-visible lg:pb-0"
          >
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.src}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative w-[215px] sm:w-[245px] lg:w-auto shrink-0 snap-start overflow-hidden rounded-2xl border border-[#f6ecdc]/14 bg-[#352015] aspect-[4/3] text-left cursor-pointer"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  width={640}
                  height={480}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1a0f09]/95 via-[#1a0f09]/55 to-transparent p-3">
                  <span className="block text-[11px] sm:text-xs font-medium text-[#f6ecdc] line-clamp-1">
                    {photo.caption}
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lightweight Photo Lightbox Modal */}
      {lightboxIdx !== null && (
        <div
          role="dialog"
          aria-label="Visor de galería 20sobre20"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="relative max-w-3xl w-full overflow-hidden rounded-3xl border border-[#f6ecdc]/20 bg-[#23150e] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={GALLERY_PHOTOS[lightboxIdx].src}
              alt={GALLERY_PHOTOS[lightboxIdx].caption}
              className="max-h-[72vh] w-full object-contain bg-[#160d09]"
            />
            <div className="flex items-center justify-between gap-3 px-5 py-3.5">
              <p className="text-xs sm:text-sm font-medium text-[#f6ecdc]">
                {GALLERY_PHOTOS[lightboxIdx].caption}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIdx(
                      (lightboxIdx - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
                    )
                  }
                  aria-label="Foto anterior"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f6ecdc]/25 text-sm text-[#f6ecdc] hover:border-[#e09a43] cursor-pointer"
                >
                  ‹
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx((lightboxIdx + 1) % GALLERY_PHOTOS.length)}
                  aria-label="Siguiente foto"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#f6ecdc]/25 text-sm text-[#f6ecdc] hover:border-[#e09a43] cursor-pointer"
                >
                  ›
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxIdx(null)}
                  aria-label="Cerrar foto"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6b1a2c] text-xs font-bold text-[#f6ecdc] hover:bg-[#8e243c] cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
