// Central site configuration. Update the contact details before going live.
export const site = {
  name: "Luxury Gifts Dubai",
  legalName: "Luxury Gifts Dubai",
  tagline: "Thoughtful gifts, beautifully delivered across the UAE",
  description:
    "A Dubai gift boutique for birthday gifts, flowers, cakes, luxury hampers and personalised presents, with same-day delivery in Dubai, Sharjah, Abu Dhabi, Ajman and across the UAE.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://hadiya-gifts.vercel.app").replace(/\/$/, ""),
  // International format without "+" or spaces, used for wa.me links.
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "971500000000",
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+971 50 000 0000",
  email: process.env.NEXT_PUBLIC_EMAIL || "hello@yourdomain.ae",
  instagram: "https://instagram.com/",
  address: {
    locality: "Dubai",
    region: "Dubai",
    country: "AE",
  },
  hours: "Every day, 9:00 am – 11:00 pm",
  currency: "AED",
};

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

export function absoluteUrl(path = "/") {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
