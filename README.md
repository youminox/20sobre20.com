# 20sobre20.com — Restaurante veinte sobre veinte (Punta Hermosa) & Guías Parrilleras

Sitio web oficial de propuesta digital para **20sobre20** (*veinte sobre veinte*), el único restaurante en el Perú que produce su propia carne Angus y Hereford en Punta Hermosa (C. Isla Ballesta MZ U lote 1 · Km 41.5 Antigua Panamericana Sur), combinado con **El Parrillero IA**, carta completa interactiva y una biblioteca SEO especializada en equipamiento y cultura parrillera.

## Experiencia de Restaurante e IA
- **Hero "La Sartén" (estilo Seoul Street):** escenario oscuro con pestañas deslizables (`Producción Exclusiva`, `Angus Reserva`, `Wagyu BMS 8-9`), sartén de hierro fundido con animación GSAP de impacto y llamas/brasas/vapor en Canvas a 60 fps, y CTA directo a reservas por WhatsApp (`+51 980 930 321`).
- **Carta en Movimiento (estilo Tagine / Kitchen-Menu):** carrusel orbital de 5 platos insignia con tipografía editorial de dos niveles y enlace a la carta completa indexable en `/carta/` (con Schema `Menu` y precios reales en soles).
- **El Parrillero IA (`veintesobreveinte-chat`):** asistente conectado a Supabase (`ehwjvuhbimqakvzqbvvg`, modelo `gpt-4o-mini`) entrenado con toda la carta, maduración seca de 21 días, escala Wagyu BMS 8-9, horarios y captura de **leads de reserva** (`veintesobreveinte_reservation_leads`) gestionables desde `charlielingan.com/admin`.
- **Ubicación, Reels y Tienda:** Google Maps con carga bajo demanda (sin penalizar LCP), enlaces a Waze, PedidosYa, tienda de cortes al vacío `20sobre20.pe`, Instagram Reels y TikTok.

## Arquitectura SEO, Bóveda ISR y Afiliados
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + GSAP + Lenis + Vercel ISR (`revalidate = 86400`, capa `server-only`).
- **Volumen total de artículos:** **320** (150 transaccionales en 9 categorías + 170 informativos en 8 categorías, 0% canibalización, 0 enlaces a futuro, 0 páginas huérfanas).
- **Imágenes WebP:** exactamente **20 fotografías realistas `< 100 KB`** generadas vía `veintesobreveinte-images` (`gpt-image-2.5-flare`, `quality: "low"`, `output_format: "webp"`), asignadas exclusivamente a los 20 artículos transaccionales destacados de la Ola Inicial (4 discretos en el pie de la Home, 20 en la galería de `/guias/`).
- **Bóveda ISR (`revalidate = 86400`):** **64 artículos activos el Día 1 (20%)** + **256 artículos en bóveda (80%)** liberados automáticamente día a día al ritmo del **20% mensual (~64/mes durante 120 días)** en orden Round-Robin entre clusters.
- **Amazon Afiliados & AdSense:** geolocalización automática España (`charlielingan-21`, `amazon.es`) y USA/Latinoamérica (`charlielingan-20`, `amazon.com`) con `rel="nofollow sponsored"`, más Google AdSense Auto Ads (`ca-pub-1070738569472471`) y `public/ads.txt`.

## Comandos Útiles
- `node scripts/manage_vault.mjs status` — Ver artículos activos, en bóveda y calendario mensual.
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente artículos de la bóveda.
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización del mapa de 320 artículos.
- `node scripts/validate-articles.mjs` — Validación SEO, extensión de palabras y enlaces de los 320 artículos.
- `node scripts/audit-site.mjs` — Auditoría técnica completa (320 artículos, 20 imágenes WebP, AdSense, Amazon, `/carta/`, `/mapa-del-sitio/`, Footer y `/carlos-eden-lingan-borja/`).
- `node scripts/generate-image.mjs --all-required` — Pipeline de imágenes con tope estricto de 20.

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Perú — `info@charlielingan.com`). Elaborada por **Charlie Lingan** (`https://charlielingan.com`), próxima a ser aprobada por 20sobre20.
