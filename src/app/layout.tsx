import type { Metadata, Viewport } from "next";
import { Inter, Montserrat, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});
const montserrat = Montserrat({
  subsets: ["latin", "cyrillic"],
  variable: "--font-montserrat",
  display: "swap",
});
const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-playfair",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kranika.ru";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Краника — премиальная сантехника для вашего дома",
    template: "%s — Краника",
  },
  description:
    "Премиальный интернет-магазин сантехники «Краника»: смесители, раковины, ванны, душевые системы, унитазы и аксессуары. Гарантия качества, доставка по всей России.",
  keywords: [
    "сантехника",
    "премиальная сантехника",
    "смесители",
    "раковины",
    "ванны",
    "душевые системы",
    "унитазы",
    "Краника",
  ],
  authors: [{ name: "Краника" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: siteUrl,
    siteName: "Краника",
    title: "Краника — премиальная сантехника для вашего дома",
    description:
      "Смесители, раковины, ванны, душевые системы и аксессуары премиум-класса. Гарантия качества и доставка по России.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "Краника",
    description: "Премиальный интернет-магазин сантехники",
    url: siteUrl,
    telephone: "+7 (495) 123-45-67",
    email: "info@kranika.ru",
    address: {
      "@type": "PostalAddress",
      streetAddress: "ул. Сантехническая, 12",
      addressLocality: "Москва",
      addressCountry: "RU",
    },
  };

  return (
    <html lang="ru" className={`${inter.variable} ${montserrat.variable} ${playfair.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
