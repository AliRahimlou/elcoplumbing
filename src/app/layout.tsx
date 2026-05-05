import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import MobileCtaBar from "@/components/MobileCtaBar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://elcoplumbing.com"),
  title: {
    default: "ELCO Plumbing | Marietta GA | Licensed Plumber Near You",
    template: "%s | ELCO Plumbing Marietta GA",
  },
  description:
    "ELCO Plumbing provides expert plumbing repair, emergency plumbing, drain cleaning, water heater installation, and plumbing services in Marietta, GA and surrounding areas within 50 miles. Licensed & insured. Call now for fast service!",
  keywords: [
    "plumbing repair Marietta GA",
    "plumber near me",
    "emergency plumber Marietta",
    "drain cleaning Marietta GA",
    "water heater repair Marietta",
    "plumbing service 30066",
    "ELCO Plumbing",
    "licensed plumber Marietta GA",
    "plumbing contractor Marietta",
    "sewer repair Marietta GA",
    "toilet repair Marietta",
    "pipe repair Marietta GA",
    "faucet repair Marietta",
    "garbage disposal repair Marietta GA",
    "plumbing inspection Marietta",
    "residential plumbing Marietta GA",
    "commercial plumbing Marietta",
    "24 hour plumber Marietta GA",
    "affordable plumber Marietta",
    "best plumber Marietta GA",
  ],
  openGraph: {
    title: "ELCO Plumbing | #1 Plumber in Marietta GA",
    description:
      "Expert plumbing repair & service in Marietta, GA. Emergency plumbing, drain cleaning, water heater installation. Licensed & insured. Serving 50-mile radius.",
    type: "website",
    locale: "en_US",
    siteName: "ELCO Plumbing",
    url: "https://elcoplumbing.com",
    images: [
      {
        url: "/images/elco-cover.png",
        width: 1040,
        height: 1040,
        alt: "ELCO Plumbing plumbers badge with phone number",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ELCO Plumbing | #1 Plumber in Marietta GA",
    description:
      "Expert plumbing repair & service in Marietta, GA. Emergency plumbing, drain cleaning, water heater installation. Licensed & insured.",
    images: ["/images/elco-cover.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://elcoplumbing.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Plumber",
    name: "ELCO Plumbing",
    description:
      "Expert plumbing repair, emergency plumbing service, drain cleaning, water heater installation, and all plumbing services in Marietta, GA and surrounding areas.",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2520 Ruger Dr NE",
      addressLocality: "Marietta",
      addressRegion: "GA",
      postalCode: "30066",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 33.9762,
      longitude: -84.4888,
    },
    telephone: "+16787721218",
    url: "https://elcoplumbing.com",
    areaServed: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 33.9762,
        longitude: -84.4888,
      },
      geoRadius: "80467",
    },
    serviceArea: {
      "@type": "GeoCircle",
      geoMidpoint: {
        "@type": "GeoCoordinates",
        latitude: 33.9762,
        longitude: -84.4888,
      },
      geoRadius: "80467",
    },
    priceRange: "$$",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "19:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: "Saturday",
        opens: "08:00",
        closes: "17:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Plumbing Services",
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Emergency Plumbing Repair" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Drain Cleaning" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Water Heater Installation & Repair" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sewer Line Repair" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Pipe Repair & Replacement" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Toilet Repair & Installation" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Faucet Repair & Installation" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Garbage Disposal Repair" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Plumbing Inspection" } },
      ],
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "247",
    },
  };

  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <MobileCtaBar />
      </body>
    </html>
  );
}
