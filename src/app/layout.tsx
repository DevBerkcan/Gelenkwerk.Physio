import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";
import { LanguageProvider } from "@/context/LanguageContext";
import CookieBanner from "@/components/CookieBanner";
import AnalyticsLoader from "@/components/AnalyticsLoader";
import {
  buildOrganizationSchema,
  buildWebSiteSchema,
  buildPersonSchema,
} from "@/lib/schema";
import { Playfair_Display, Nunito_Sans } from "next/font/google";
import "@/styles/globals.css";

// Schriften werden selbst gehostet: schneller und ohne Datenübertragung an Google
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display",
});

const nunito = Nunito_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-body",
});

const OG_IMAGE = {
  url: `${SITE_CONFIG.url}/office.jpeg`,
  width: 1200,
  height: 630,
  alt: "Gelenkwerk Physiotherapie — Praxis Elisabethen, Basel",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "Physiotherapie Basel nahe Bahnhof SBB | Gelenkwerk Physiotherapie",
    template: "%s | Gelenkwerk Basel",
  },
  description:
    "Physiotherapie, manuelle Lymphdrainage & Massage in Basel, nahe Bahnhof SBB. Kyriaki Chatzidimitriadou, dipl. Physiotherapeutin – krankenkassen-anerkannt, Elisabethenstrasse 41, 4051 Basel. Jetzt online Termin buchen.",
  keywords: [
    "Physiotherapie Basel",
    "Physiotherapie Bahnhof SBB Basel",
    "Physiotherapeutin Basel",
    "Massage Basel",
    "Lymphdrainage Basel",
    "Rückenschmerzen Basel",
    "Praxis Elisabethen Basel",
    "Gelenkwerk",
    "Physiotherapy Basel",
    "Manuelle Lymphdrainage Basel",
    "Domizilbehandlung Basel",
    "Krankenkasse Physiotherapie Basel",
  ],
  authors: [{ name: "Kyriaki Chatzidimitriadou", url: `${SITE_CONFIG.url}/about` }],
  creator: "Kyriaki Chatzidimitriadou",
  publisher: "Gelenkwerk Physiotherapie",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [
      { url: "/logoo_transparent.png", type: "image/png" },
    ],
    shortcut: "/logoo_transparent.png",
    apple: "/logoo_transparent.png",
  },
  alternates: {
    canonical: SITE_CONFIG.url,
  },
  openGraph: {
    title: "Gelenkwerk Physiotherapie – Ihre Physiotherapie in Basel nahe Bahnhof SBB",
    description:
      "Individuelle Behandlungen mit einem vielseitigen physiotherapeutischen Angebot und manueller Lymphdrainage. Elisabethenstrasse 41, 4051 Basel – jetzt online Termin buchen.",
    url: SITE_CONFIG.url,
    siteName: "Gelenkwerk Physiotherapie Basel",
    locale: "de_CH",
    type: "website",
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gelenkwerk Physiotherapie – Basel, nahe Bahnhof SBB",
    description:
      "Physiotherapie, manuelle Lymphdrainage & Massage in Basel. Jetzt online Termin buchen.",
    images: [OG_IMAGE.url],
  },
  category: "health",
  classification: "Medical Practice",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schemas = [
    buildOrganizationSchema(),
    buildWebSiteSchema(),
    buildPersonSchema(),
  ];

  return (
    <html lang="de-CH" className={`scroll-smooth ${playfair.variable} ${nunito.variable}`}>
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="AI-readable site summary" />
        {schemas.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body className="antialiased">
        <LanguageProvider>
          {children}
          <CookieBanner />
          <AnalyticsLoader />
        </LanguageProvider>
      </body>
    </html>
  );
}
