// layout.tsx — główny "wrapper" dla całej aplikacji.
// Wszystko co tu wstawiasz pojawia się na każdej stronie.

import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getServicesForPricing } from "@/lib/sanity/queries";

export const metadata: Metadata = {
  title: {
    default: "Centrum Przebudzenie — Psychoterapia i Psychiatria Katowice",
    template: "%s | Centrum Przebudzenie Katowice",
  },
  description:
    "Centrum psychoterapii i psychiatrii w Katowicach. Psychoterapia indywidualna, psychiatra, diagnoza ADHD, terapia dzieci i młodzieży, MBSR. Umów wizytę online.",
  keywords: [
    "psychoterapia Katowice",
    "psycholog Katowice",
    "psychiatra Katowice",
    "diagnoza ADHD Katowice",
    "terapia dzieci Katowice",
    "centrum zdrowia psychicznego Katowice",
    "MBSR Katowice",
    "Centrum Przebudzenie",
  ],
  openGraph: {
    siteName: "Centrum Przebudzenie",
    locale: "pl_PL",
    type: "website",
    url: "https://www.przebudzeniecentrum.pl",
  },
  alternates: {
    canonical: "https://www.przebudzeniecentrum.pl",
  },
};

// JSON-LD — dane strukturalne dla Google (LocalBusiness)
// Pomaga Google wyświetlić centrum w wynikach lokalnych (Google Maps, Knowledge Panel)
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  "@id": "https://www.przebudzeniecentrum.pl",
  name: "Centrum Przebudzenie",
  alternateName: "Centrum Psychoterapii i Wsparcia Pedagogicznego Przebudzenie",
  description:
    "Centrum psychoterapii i psychiatrii w Katowicach. Oferujemy psychoterapię indywidualną, psychiatrię, diagnozę ADHD, terapię dzieci i młodzieży oraz warsztaty MBSR.",
  url: "https://www.przebudzeniecentrum.pl",
  telephone: "+48-575-072-425",
  email: "przebudzenie.kontakt@gmail.com",
  openingHours: "Mo-Fr 09:00-21:00",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ul. Dobrego Urobku 13",
    addressLocality: "Katowice",
    postalCode: "40-810",
    addressCountry: "PL",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 50.2649, // TODO: zaktualizuj dokładne współrzędne
    longitude: 19.0238,
  },
  medicalSpecialty: [
    "Psychiatry",
    "Psychology",
    "MentalHealth",
  ],
  hasMap: "https://maps.google.com/?q=ul.+Dobrego+Urobku+13,+Katowice",
  sameAs: [
    // TODO: dodaj linki do FB/Instagram gdy będą w Site Settings
  ],
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pricingServices = await getServicesForPricing();

  return (
    <html lang="pl">
      <body suppressHydrationWarning>
        {/* JSON-LD dla Google — LocalBusiness */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
        <Nav pricingServices={pricingServices} />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
