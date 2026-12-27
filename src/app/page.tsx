import type { Metadata } from "next";
import HeroSkilletSeoul from "@/components/home/HeroSkilletSeoul";
import CurvedMarqueeDivider from "@/components/home/CurvedMarqueeDivider";
import InteractiveFlipMenuSection from "@/components/home/InteractiveFlipMenuSection";
import RanchTimelineSection from "@/components/home/RanchTimelineSection";
import OurCriteriaStickySection from "@/components/home/OurCriteriaStickySection";
import KitchenMenuShowcase from "@/components/home/KitchenMenuShowcase";
import ReelsAndGallerySection from "@/components/home/ReelsAndGallerySection";
import AiSommelierShowcase from "@/components/home/AiSommelierShowcase";
import LocationAndChannelsSection from "@/components/home/LocationAndChannelsSection";
import DiscreetBlogSection from "@/components/home/DiscreetBlogSection";
import { getFeaturedTransactionalArticlesWithImages } from "@/lib/articles";
import { RESTAURANT, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_NAME} | Carnes Angus & Hereford de Ganadería Propia en Punta Hermosa`,
  description:
    "20sobre20 (veinte sobre veinte): el único restaurante en el Perú que produce su propia carne Angus y Hereford en Punta Hermosa. Maduración seca 21 días, Wagyu BMS 8-9, El Parrillero IA y reservas por WhatsApp.",
  alternates: {
    canonical: `${SITE_URL}/`,
  },
  openGraph: {
    title: `${SITE_NAME} — De la crianza a la parrilla`,
    description:
      "Ganadería propia Angus y Hereford desde 2015, maduración seca 21 días, Wagyu BMS 8-9 y cocina de fuego en Punta Hermosa, Lima.",
    url: `${SITE_URL}/`,
    siteName: SITE_DOMAIN,
    images: [{ url: `${SITE_URL}/media/ig-07-ribeye-risotto.webp` }],
  },
};

export default function HomePage() {
  const featuredFour = getFeaturedTransactionalArticlesWithImages(4);

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/media/pe-logo-marca.webp`,
        sameAs: [RESTAURANT.instagramUrl, RESTAURANT.tiktokUrl, RESTAURANT.facebookUrl],
      },
      {
        "@type": "Restaurant",
        "@id": `${SITE_URL}/#restaurant`,
        name: "20sobre20 · veinte sobre veinte",
        description:
          "El único restaurante en el Perú que produce su propia carne Angus y Hereford. Maduración seca 21 días, trazabilidad por lote y cocina de fuego en Punta Hermosa.",
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/media/ig-07-ribeye-risotto.webp`,
        telephone: "+51980930321",
        servesCuisine: ["Parrilla", "Carnes", "Steakhouse", "Peruana"],
        priceRange: "S/S/S/",
        acceptsReservations: RESTAURANT.whatsappReserveUrl,
        hasMenu: `${SITE_URL}/carta/`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "C. Isla Ballesta MZ U lote 1",
          addressLocality: "Punta Hermosa",
          addressRegion: "Lima",
          postalCode: "15846",
          addressCountry: "PE",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: RESTAURANT.lat,
          longitude: RESTAURANT.lng,
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            opens: "12:30",
            closes: "23:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Sunday", "Monday"],
            opens: "12:30",
            closes: "21:00",
          },
        ],
        sameAs: [RESTAURANT.instagramUrl, RESTAURANT.tiktokUrl, RESTAURANT.storeUrl],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />
      <HeroSkilletSeoul />
      <CurvedMarqueeDivider />
      <InteractiveFlipMenuSection />
      <RanchTimelineSection />
      <OurCriteriaStickySection />
      <ReelsAndGallerySection />
      <AiSommelierShowcase />
      <LocationAndChannelsSection />
      <KitchenMenuShowcase />
      <DiscreetBlogSection articles={featuredFour} />
    </>
  );
}
