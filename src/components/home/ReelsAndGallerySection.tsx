import { RESTAURANT } from "@/lib/site";

const REELS = [
  {
    title: "Cortes marmoleados frente a la brasa",
    platform: "Instagram Reel",
    poster: "/media/ig-01-cortes-fuego.webp",
    url: "https://www.instagram.com/israel.laura/reel/DhaRlNmSHmG/",
    tag: "Parrilla viva",
  },
  {
    title: "Ganado Angus Bos taurus en nuestro establo",
    platform: "TikTok · 5.4K vistas",
    poster: "/media/tt-02-establo.webp",
    url: "https://www.tiktok.com/@20sobre20.restaurante/video/7548592392497089799",
    tag: "Desde 2015",
  },
  {
    title: "Por qué nuestra carne Angus es única en el país",
    platform: "TikTok · 20.6K vistas",
    poster: "/media/tt-05-angus-peru.webp",
    url: "https://www.tiktok.com/@20sobre20.restaurante/video/7527861350777867525",
    tag: "Origen propio",
  },
  {
    title: "Disfrutando el salón de Punta Hermosa",
    platform: "Instagram Reel",
    poster: "/media/ig-05-salon-interior.webp",
    url: "https://www.instagram.com/20sobre20.restaurante/reel/DRSZNeNkSiD/",
    tag: "Hospitalidad",
  },
  {
    title: "Experiencias corporativas y mesas largas",
    platform: "TikTok · 2.4K vistas",
    poster: "/media/tt-01-corporativo.webp",
    url: "https://www.tiktok.com/@20sobre20.restaurante/video/7574868850701880584",
    tag: "Grupos",
  },
];

const GALLERY_PHOTOS = [
  { src: "/media/ig-07-ribeye-risotto.webp", caption: "Ribeye Angus sobre risotto de setas", tall: true },
  { src: "/media/pe-corte-dsc9960.webp", caption: "Marmoleo Producción Exclusiva", tall: false },
  { src: "/media/ig-09-corte-mesa.webp", caption: "Bife de Chorizo al punto en mesa", tall: true },
  { src: "/media/ig-12-fachada-noche.webp", caption: "Noche en Punta Hermosa", tall: false },
  { src: "/media/ig-02-ganado-angus.webp", caption: "Crianza propia Angus — lote 061", tall: false },
  { src: "/media/pe-corte-dsc9918.webp", caption: "Selección en madera y vacío", tall: true },
  { src: "/media/ig-03-equipo-fachada.webp", caption: "Nuestro equipo de cocina y sala", tall: false },
  { src: "/media/ig-08-ganadero-0572.webp", caption: "Trazabilidad real · arete 0572", tall: false },
];

export default function ReelsAndGallerySection() {
  return (
    <section className="border-t border-[#efe3cf]/10 bg-[#0d0b0a] py-20 sm:py-28 text-[#efe3cf]">
      <div className="wrap space-y-20">
        {/* Reels & TikTok Strip */}
        <div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b9803a]">
                Instagram Reels & TikTok · En Vivo Desde la Parrilla
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-5xl font-medium">
                El fuego en movimiento.
              </h2>
            </div>
            <div className="flex gap-3">
              <a
                href={RESTAURANT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#efe3cf]/25 px-4 py-2 text-xs font-semibold hover:border-[#b9803a] hover:text-[#e09a43] transition-colors"
              >
                {RESTAURANT.instagramHandle}
              </a>
              <a
                href={RESTAURANT.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#efe3cf]/25 px-4 py-2 text-xs font-semibold hover:border-[#b9803a] hover:text-[#e09a43] transition-colors"
              >
                TikTok ↗
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
            {REELS.map((reel) => (
              <a
                key={reel.url}
                href={reel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="v20-card group relative overflow-hidden rounded-3xl border border-[#efe3cf]/12 bg-[#161210] aspect-[9/15] block"
              >
                <img
                  src={reel.poster}
                  alt={reel.title}
                  width={420}
                  height={700}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0b0b] via-[#0c0b0b]/20 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-[#0c0b0b]/75 px-2.5 py-1 font-mono text-[10px] font-bold text-[#e09a43] backdrop-blur-xs">
                  {reel.tag}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-12 w-12 items-center justify-center rounded-full border border-[#efe3cf]/40 bg-[#0c0b0b]/60 text-[#efe3cf] backdrop-blur-xs transition-transform duration-300 group-hover:scale-110 group-hover:bg-[#6b1a2c]"
                >
                  ▶
                </span>
                <div className="absolute inset-x-0 bottom-0 p-3.5">
                  <p className="font-mono text-[10px] text-[#e09a43]">{reel.platform}</p>
                  <p className="mt-1 text-xs font-semibold leading-snug text-[#efe3cf]">
                    {reel.title}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Instagram Masonry Photo Gallery */}
        <div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-caps text-[11px] font-semibold uppercase tracking-[0.22em] text-[#b9803a]">
                Galería Oficial · @20sobre20.restaurante
              </p>
              <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-medium">
                Cada veta, cada plato, cada noche en el sur.
              </h2>
            </div>
            <p className="text-xs text-[#958a80]">13.3K seguidores en Instagram · Punta Hermosa</p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GALLERY_PHOTOS.map((photo) => (
              <figure
                key={photo.src}
                className="group relative overflow-hidden rounded-3xl border border-[#efe3cf]/10 bg-[#171210] aspect-square"
              >
                <img
                  src={photo.src}
                  alt={photo.caption}
                  width={640}
                  height={640}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-[#0c0b0b]/95 via-[#0c0b0b]/60 to-transparent p-4 opacity-90 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  <span className="text-xs font-medium text-[#efe3cf]">{photo.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
