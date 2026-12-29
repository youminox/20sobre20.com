import type { Metadata } from "next";
import { Gelasio, Montserrat, Inter, Antonio, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import ClientEffects from "@/components/ClientEffects";
import ViewportFireFrame from "@/components/ViewportFireFrame";
import ChatWidget from "@/components/ChatWidget";
import {
  ADSENSE_CLIENT,
  SITE_DOMAIN,
  SITE_NAME,
  SITE_TAGLINE,
  SITE_URL,
} from "@/lib/site";
import AmazonClickTracker from "./AmazonClickTracker";

const gelasio = Gelasio({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-gelasio",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-antonio",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
    template: `%s | ${SITE_DOMAIN}`,
  },
  description:
    "Restaurante de carnes Angus y Hereford con ganadería propia en Punta Hermosa (maduración seca 21 días y Wagyu BMS 8-9), asistente El Parrillero IA, carta completa y guías expertas de parrilla.",
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: SITE_DOMAIN,
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${gelasio.variable} ${montserrat.variable} ${inter.variable} ${antonio.variable} ${mono.variable}`}
    >
      <head>
        <Script
          id="adsense-auto-ads"
          async
          src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`}
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </head>
      <body className="min-h-screen bg-[#2b1a11] text-[#f6ecdc] antialiased">
        <SmoothScroll />
        <ClientEffects />
        <Header />
        <main>{children}</main>
        <Footer />
        <ViewportFireFrame />
        <ChatWidget />
              <AmazonClickTracker />
      </body>
    </html>
  );
}
