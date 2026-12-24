// Central site configuration. Update the contact details before going live.
const host = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL; // set by Vercel; becomes the custom domain once added

export const site = {
  name: "NaamCraft",
  legalName: "NaamCraft",
  tagline: "Personalised gifts, delivered across Pakistan",
  description:
    "Personalised T-shirts, hoodies, mugs, caps, keychains, name plates, tote bags and diaries with your name and design, delivered across Pakistan.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || (host ? `https://${host}` : "http://localhost:3000")).replace(/\/$/, ""),
  // International format without "+" or spaces, used for wa.me and tel links.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "923144217577",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "0314 4217577",
  // Hidden on the website until a real mailbox is set.
  email: process.env.NEXT_PUBLIC_EMAIL || "",
  country: "PK",
  hours: "Every day, 9:00 am – 11:00 pm",
  currency: "PKR",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Share image for pages that set their own openGraph block (which replaces the site-wide one). */
export const ogImages = ["/opengraph-image.png"];
