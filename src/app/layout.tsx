import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ClientLenis from "../components/ClientLenis"; // justera sökväg vid behov
import SEOOptimizedSecurity from "../components/SEOOptimizedSecurity";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kod&Co. - Webbutveckling & Hemsidor i Göteborg, Kungsbacka & Varberg",
  description: "Kod&Co. skapar snabba, snygga och skräddarsydda hemsidor i Västra Götaland och Halland. Vi bygger hemsidor som imponerar i Göteborg, Kungsbacka och Varberg - snabbt, snyggt och skräddarsytt. Boka gratis rådgivning idag!",
  keywords: ["webbutveckling", "hemsidor", "design", "Göteborg", "Kungsbacka", "Varberg", "Västra Götaland", "Halland", "kodkompaniet", "hemsida", "webbdesign", "utveckling", "digital strategi", "Stockholm"],
  authors: [{ name: "Kodkompaniet" }],
  robots: "index, follow",
  metadataBase: new URL('https://kodkompaniet.se'),
  openGraph: {
    title: "Kod&Co. - Webbutveckling & Hemsidor i Göteborg, Kungsbacka & Varberg",
    description: "Kod&Co. skapar snabba, snygga och skräddarsydda hemsidor i Västra Götaland och Halland. Vi bygger hemsidor som imponerar i Göteborg, Kungsbacka och Varberg - snabbt, snyggt och skräddarsytt.",
    type: "website",
    locale: "sv_SE",
    siteName: "Kodkompaniet",
    images: [
      {
        url: "/favicon.svg",
        width: 32,
        height: 32,
        alt: "Kodkompaniet - Raket-ikon",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kod&Co. - Webbutveckling & Hemsidor i Göteborg, Kungsbacka & Varberg",
    description: "Kod&Co. skapar snabba, snygga och skräddarsydda hemsidor i Västra Götaland och Halland. Vi bygger hemsidor som imponerar i Göteborg, Kungsbacka och Varberg - snabbt, snyggt och skräddarsytt.",
    images: ["/favicon.svg"],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#22c55e',
  colorScheme: 'dark',
};

// Strukturerad data för bättre SEO
const structuredData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Kod&Co.",
  "description": "Webbutveckling och hemsidor i Göteborg, Kungsbacka och Varberg. Vi skapar snabba, snygga och skräddarsydda hemsidor i Västra Götaland och Halland.",
  "url": "https://kodkompaniet.se",
  "telephone": "+46701234567",
  "email": "hej@kodkompaniet.se",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Göteborg",
    "addressRegion": "Västra Götaland",
    "addressCountry": "SE"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": "57.7089",
    "longitude": "11.9746"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Göteborg"
    },
    {
      "@type": "City", 
      "name": "Kungsbacka"
    },
    {
      "@type": "City",
      "name": "Varberg"
    },
    {
      "@type": "State",
      "name": "Västra Götaland"
    },
    {
      "@type": "State",
      "name": "Halland"
    }
  ],
  "serviceArea": {
    "@type": "GeoCircle",
    "geoMidpoint": {
      "@type": "GeoCoordinates",
      "latitude": "57.7089",
      "longitude": "11.9746"
    },
    "geoRadius": "100000"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Webbutvecklingstjänster",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Mallbaserad hemsida",
          "description": "Färdig mall med din logga & färger, mobilanpassad & optimerad"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Flexpaket hemsida",
          "description": "Mall + anpassad design med animationer & effekter"
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Skräddarsydd hemsida",
          "description": "Design från grunden, kod helt utan mallar"
        }
      }
    ]
  },
  "sameAs": [
    "https://www.linkedin.com/company/kodkompaniet",
    "https://github.com/kodkompaniet"
  ]
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv">
      <head>
        <link rel="icon" type="image/svg+xml" href="/favicon.svg?v=2" />
        <link rel="shortcut icon" href="/favicon.svg?v=2" />
        <link rel="apple-touch-icon" href="/favicon.svg?v=2" />
        <meta name="msapplication-TileImage" content="/favicon.svg?v=2" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased overflow-x-hidden`}
      >
        <ClientLenis />
        <SEOOptimizedSecurity />
        {children}
      </body>
    </html>
  );
}
