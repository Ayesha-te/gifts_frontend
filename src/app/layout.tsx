import type { Metadata, Viewport } from "next";
import { Baloo_Bhaijaan_2, Figtree } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import JsonLd from "@/components/JsonLd";
import { site, absoluteUrl } from "@/lib/site";

const baloo = Baloo_Bhaijaan_2({ variable: "--font-baloo", subsets: ["latin", "arabic"], weight: ["700", "800"], display: "swap" });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"], display: "swap" });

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
  themeColor: "#FFBE2E",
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
    <html lang="en-PK" className={`${baloo.variable} ${figtree.variable}`}>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={[orgSchema, websiteSchema]} />
        <Header />
        <main className="flex-1 pb-24">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
