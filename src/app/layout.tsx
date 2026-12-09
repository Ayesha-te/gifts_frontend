import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Amiri } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import JsonLd from "@/components/JsonLd";
import { site, absoluteUrl } from "@/lib/site";
import { cities } from "@/lib/data";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});
const jost = Jost({ variable: "--font-jost", subsets: ["latin"], display: "swap" });
const amiri = Amiri({ variable: "--font-amiri", subsets: ["arabic"], weight: ["400", "700"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Hadiya | Birthday Gifts & Same-Day Gift Delivery in Dubai, Sharjah & UAE",
    template: "%s | Hadiya Gifts UAE",
  },
  description: site.description,
  keywords: [
    "birthday gifts Dubai",
    "gift delivery Dubai",
    "gift delivery Sharjah",
    "same day gift delivery UAE",
    "flowers delivery Dubai",
    "gift hampers Dubai",
    "personalised gifts UAE",
    "gifts for her Dubai",
  ],
  applicationName: site.legalName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AE",
    url: "/",
    siteName: site.legalName,
    title: "Hadiya | Thoughtful Gifts Delivered Across the UAE",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Hadiya | Thoughtful Gifts Delivered Across the UAE",
    description: site.description,
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  category: "shopping",
};

export const viewport: Viewport = {
  themeColor: "#FBF7F2",
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Store",
  "@id": absoluteUrl("/#store"),
  name: site.legalName,
  alternateName: "هدية",
  url: site.url,
  description: site.description,
  telephone: site.phoneDisplay,
  email: site.email,
  image: absoluteUrl("/opengraph-image"),
  priceRange: "AED 150 – AED 1,500",
  currenciesAccepted: "AED",
  address: {
    "@type": "PostalAddress",
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.country,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "09:00",
    closes: "23:00",
  },
  areaServed: cities.map((c) => ({ "@type": "City", name: c.name })),
  sameAs: [site.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AE" className={`${cormorant.variable} ${jost.variable} ${amiri.variable}`}>
      <body className="flex min-h-screen flex-col">
        <JsonLd data={orgSchema} />
        <Header />
        <main className="flex-1 pb-24">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
