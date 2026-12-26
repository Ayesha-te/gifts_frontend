import type { Metadata, Viewport } from "next";
import { Baloo_Bhaijaan_2, Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TabBar from "@/components/TabBar";
import WhatsAppFab from "@/components/WhatsAppFab";
import JsonLd from "@/components/JsonLd";
import { site, absoluteUrl } from "@/lib/site";

const baloo = Baloo_Bhaijaan_2({ variable: "--font-baloo", subsets: ["latin", "arabic"], weight: ["700", "800"], display: "swap" });
const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" });
const instrument = Instrument_Sans({ variable: "--font-instrument", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Personalised Gifts in Pakistan | Custom Name Gifts Online | NaamCraft",
    template: "%s | NaamCraft",
  },
  description: site.description,
  applicationName: site.legalName,
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: "/",
    siteName: site.legalName,
    title: "NaamCraft | Personalised Gifts Across Pakistan",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "NaamCraft | Personalised Gifts Across Pakistan",
    description: site.description,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  category: "shopping",
  // Paste the code from Google Search Console into this Vercel variable.
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION || undefined },
};

export const viewport: Viewport = {
  themeColor: "#1733C1",
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "OnlineStore",
  "@id": absoluteUrl("/#store"),
  name: site.legalName,
  url: site.url,
  description: site.description,
  telephone: `+${site.whatsapp}`,
  ...(site.email && { email: site.email }),
  image: absoluteUrl("/opengraph-image.png"),
  logo: absoluteUrl("/icon.svg"),
  address: {
    "@type": "PostalAddress",
    addressCountry: site.country,
  },
  areaServed: { "@type": "Country", name: "Pakistan" },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  inLanguage: "en-PK",
  publisher: { "@id": absoluteUrl("/#store") },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-PK" className={`${baloo.variable} ${bricolage.variable} ${instrument.variable}`}>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={[orgSchema, websiteSchema]} />
        <Header />
        <main className="flex-1 pb-20">{children}</main>
        <Footer />
        <TabBar />
        <WhatsAppFab />
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <clipPath id="arch" clipPathUnits="objectBoundingBox">
            <path d="M0 1V.36C0 .33 .03 .32 .05 .3C.04 .22 .12 .17 .19 .17C.21 .1 .31 .07 .38 .09C.42 .07 .47 .04 .5 0C.53 .04 .58 .07 .62 .09C.69 .07 .79 .1 .81 .17C.88 .17 .96 .22 .95 .3C.97 .32 1 .33 1 .36V1Z" />
          </clipPath>
        </svg>
      </body>
    </html>
  );
}
