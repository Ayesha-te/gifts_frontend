export type Palette = { bg: string; main: string; accent: string; ribbon: string };

export type Gift = {
  slug: string;
  name: string;
  price: number;
  category: CategorySlug;
  occasions: OccasionSlug[];
  short: string;
  description: string;
  includes: string[];
  image: number | string;
  image2: number | string;
  /** All photos for the product page gallery. */
  images?: (number | string)[];
  badge?: string;
  sameDay?: boolean;
};

export type CategorySlug = "apparel" | "drinkware" | "accessories" | "home" | "bags-diaries";
export type OccasionSlug = "new-year" | "birthday" | "love-wedding" | "eid-ramadan" | "family" | "new-year";

export const palettes = {
  blush: { bg: "#F6E4DD", main: "#E8B4A6", accent: "#C9877A", ribbon: "#B8935A" },
  ivory: { bg: "#F4EEE4", main: "#FBF7F0", accent: "#E3D5BF", ribbon: "#B8935A" },
  plum: { bg: "#E9DDE6", main: "#5B3553", accent: "#7E4F74", ribbon: "#D9B77E" },
  sage: { bg: "#E3E8DE", main: "#A9B8A0", accent: "#7F9474", ribbon: "#F2E6D3" },
  rose: { bg: "#F7E1E4", main: "#D9798A", accent: "#B85468", ribbon: "#F3D9A4" },
  sand: { bg: "#F1E7D8", main: "#D8BF98", accent: "#B89A6C", ribbon: "#5B3553" },
  sky: { bg: "#E2E9F0", main: "#AFC4D8", accent: "#7F9CB8", ribbon: "#F4EEE4" },
} satisfies Record<string, Palette>;

export const categories: { slug: CategorySlug; name: string; blurb: string; image: string }[] = [
  { slug: "apparel", name: "Apparel", blurb: "T-shirts, polos and caps", image: "/products/tshirts_v_neck-1.jpg" },
  { slug: "drinkware", name: "Mugs & Coasters", blurb: "For tea and coffee lovers", image: "/products/mugs-1.jpg" },
  { slug: "accessories", name: "Keychains", blurb: "Small keepsakes", image: "/products/keychains-1.jpg" },
  { slug: "home", name: "Name Plates", blurb: "For doors and desks", image: "/products/name_plates-1.jpg" },
  { slug: "bags-diaries", name: "Bags & Diaries", blurb: "Cute totes and diaries", image: "/products/tote_bags-1.jpg" },
];

export function product(id: string, name: string, category: CategorySlug, short: string, price = 0): Gift {
  return {
    slug: id,
    name,
    price,
    category,
    occasions: ["new-year", "birthday", "love-wedding", "eid-ramadan", "family"],
    short,
    description: `${short} Choose the colour, design and font, add a name, or upload your own print, and see a preview before you order.`,
    includes: ["Choice of colours", "Choice of designs and fonts", "Upload your own print"],
    image: `/products/${id}-1.jpg`,
    image2: `/products/${id}-2.jpg`,
    images: Array.from({ length: 8 }, (_, i) => `/products/${id}-${i + 1}.jpg`),
  };
}

// Shown when the backend cannot be reached. Live names and prices come from lib/catalog.ts.
export const gifts: Gift[] = [
  product("tshirts_v_neck", "V-neck T-shirt", "apparel", "Your print and name on a soft V-neck tee."),
  product("tshirts_polo", "Polo Shirt", "apparel", "A smart polo with a small chest design."),
  product("mugs", "Custom Mug", "drinkware", "A mug with their name in the font you choose."),
  product("keychains", "Custom Keychain", "accessories", "A small keepsake with a name or message."),
  product("name_plates", "Name Plate", "home", "A name plate for the door or desk."),
  product("caps", "Custom Cap", "apparel", "A cap with your design and name."),
  product("tea_coasters", "Tea Coaster", "drinkware", "A coaster made personal with a name."),
  product("hoodies", "Custom Hoodie", "apparel", "A cosy hoodie with a cute print and their name on the back."),
  product("tote_bags", "Cute Tote Bag", "bags-diaries", "A cotton tote bag with a cute design and name."),
  product("diaries", "Personalised Diary", "bags-diaries", "A hardcover diary with a cute cover and their name."),
];

export const occasions: {
  slug: OccasionSlug;
  name: string;
  title: string;
  intro: string;
  tint: string;
  image: string;
}[] = [
  {
    slug: "new-year",
    name: "New Year",
    title: "Personalised New Year Gifts in the UAE",
    intro:
      "Start 2027 with a personal gift: New Year prints on T-shirts, mugs, caps, keychains, name plates and coasters, with their name in the font and colour you choose.",
    tint: "#E2E9F0",
    image: "/products/tea_coasters-1.jpg",
  },  {
    slug: "birthday",
    name: "Birthday",
    title: "Personalised Birthday Gifts in the UAE",
    intro:
      "Make birthday gifts personal: add their name to a T-shirt, mug, cap, keychain, name plate or coaster, in the colour and font you choose.",
    tint: "#F6E4DD",
    image: "/products/tshirts_v_neck-1.jpg",
  },  {
    slug: "love-wedding",
    name: "Love & Wedding",
    title: "Personalised Wedding and Anniversary Gifts in the UAE",
    intro:
      "Make Wedding and Anniversary gifts personal: add their name to a T-shirt, mug, cap, keychain, name plate or coaster, in the colour and font you choose.",
    tint: "#F7E1E4",
    image: "/products/keychains-1.jpg",
  },  {
    slug: "eid-ramadan",
    name: "Eid & Ramadan",
    title: "Personalised Eid and Ramadan Gifts in the UAE",
    intro:
      "Make Eid and Ramadan gifts personal: add their name to a T-shirt, mug, cap, keychain, name plate or coaster, in the colour and font you choose.",
    tint: "#F1E7D8",
    image: "/products/mugs-1.jpg",
  },  {
    slug: "family",
    name: "Family",
    title: "Personalised Family Gifts in the UAE",
    intro:
      "Make family gifts personal: add their name to a T-shirt, mug, cap, keychain, name plate or coaster, in the colour and font you choose.",
    tint: "#F4EEE4",
    image: "/products/name_plates-1.jpg",
  },
];

export type City = {
  slug: string;
  name: string;
  arabic: string;
  sameDay: boolean;
  cutoff: string;
  fee: string;
  areas: string[];
  intro: string;
};

export const cities: City[] = [
  {
    slug: "dubai",
    name: "Dubai",
    arabic: "دبي",
    sameDay: true,
    cutoff: "4:00 pm",
    fee: "Free over AED 250",
    areas: ["Downtown Dubai", "Dubai Marina", "JBR", "Palm Jumeirah", "Jumeirah", "Business Bay", "Al Barsha", "Arabian Ranches", "Mirdif", "Deira", "JLT", "Dubai Hills"],
    intro:
      "Our home city. We hand-deliver personalised gifts to every community in Dubai, from Downtown and the Marina to Mirdif and Arabian Ranches, with same-day delivery when you order by 4 pm.",
  },
  {
    slug: "sharjah",
    name: "Sharjah",
    arabic: "الشارقة",
    sameDay: true,
    cutoff: "3:00 pm",
    fee: "Free over AED 300",
    areas: ["Al Majaz", "Al Nahda", "Al Khan", "Muwaileh", "University City", "Al Taawun", "Aljada", "Al Qasimia"],
    intro:
      "Same-day gift delivery in Sharjah for birthdays, New Year and Eid. We deliver to Al Majaz, Al Nahda, Muwaileh, University City and beyond, beautifully wrapped and on time.",
  },
  {
    slug: "abu-dhabi",
    name: "Abu Dhabi",
    arabic: "أبوظبي",
    sameDay: true,
    cutoff: "1:00 pm",
    fee: "AED 35, free over AED 450",
    areas: ["Al Reem Island", "Saadiyat Island", "Yas Island", "Khalifa City", "Al Raha", "Corniche", "Al Reef", "Mohammed Bin Zayed City"],
    intro:
      "Send gifts to the capital with same-day delivery on orders placed by 1 pm. Personalised gifts delivered across Reem, Saadiyat, Yas and Khalifa City.",
  },
  {
    slug: "ajman",
    name: "Ajman",
    arabic: "عجمان",
    sameDay: true,
    cutoff: "2:00 pm",
    fee: "AED 25, free over AED 300",
    areas: ["Al Nuaimiya", "Al Rashidiya", "Al Jurf", "Ajman Corniche", "Al Rawda", "Emirates City"],
    intro:
      "Personalised gifts delivered in Ajman the same day when you order by 2 pm. We cover Al Nuaimiya, Al Rashidiya, Al Jurf and the Corniche.",
  },
  {
    slug: "ras-al-khaimah",
    name: "Ras Al Khaimah",
    arabic: "رأس الخيمة",
    sameDay: false,
    cutoff: "Next day",
    fee: "AED 45, free over AED 500",
    areas: ["Al Hamra", "Al Marjan Island", "Al Nakheel", "Mina Al Arab", "Khuzam"],
    intro:
      "Next-day gift delivery across Ras Al Khaimah, including Al Hamra, Al Marjan Island and Mina Al Arab. Perfect for planned birthdays, anniversaries and Eid gifting.",
  },
  {
    slug: "umm-al-quwain",
    name: "Umm Al Quwain",
    arabic: "أم القيوين",
    sameDay: false,
    cutoff: "Next day",
    fee: "AED 40, free over AED 500",
    areas: ["Al Salamah", "Al Raas", "UAQ Marina", "Al Humrah"],
    intro:
      "Thoughtful gifts delivered next day in Umm Al Quwain, from printed mugs to personalised keepsakes, all packed in Dubai.",
  },
  {
    slug: "fujairah",
    name: "Fujairah",
    arabic: "الفجيرة",
    sameDay: false,
    cutoff: "Next day",
    fee: "AED 55, free over AED 600",
    areas: ["Fujairah City", "Dibba", "Al Faseel", "Merashid"],
    intro:
      "Next-day delivery of personalised gifts and keepsakes to Fujairah City, Dibba and the east coast. Order on WhatsApp and we will plan the perfect arrival.",
  },
  {
    slug: "al-ain",
    name: "Al Ain",
    arabic: "العين",
    sameDay: false,
    cutoff: "Next day",
    fee: "AED 50, free over AED 500",
    areas: ["Al Jimi", "Al Muwaiji", "Al Towayya", "Zakher", "Al Hili"],
    intro:
      "Gift delivery to the Garden City, next day across Al Jimi, Al Muwaiji, Al Towayya and Zakher. T-shirts, mugs and keepsakes made with care.",
  },
];

export const faqs = [
  {
    q: "Do you offer same-day gift delivery in Dubai?",
    a: "Yes. Order by 4 pm for same-day delivery anywhere in Dubai, by 3 pm for Sharjah, by 2 pm for Ajman and by 1 pm for Abu Dhabi. Other Emirates receive next-day delivery.",
  },
  {
    q: "How do I place an order?",
    a: "Design your item on the Customise page and place the order, or message us on WhatsApp. We will confirm the details, delivery date and payment.",
  },
  {
    q: "Can I add a personal message or photo?",
    a: "Yes. You can add a name or message, choose a font, or upload your own print.",
  },
  {
    q: "Which payment methods do you accept?",
    a: "We send a secure payment link that accepts all major cards, Apple Pay and Google Pay. Cash on delivery is available in Dubai and Sharjah.",
  },
  {
    q: "Can you deliver a surprise without calling the recipient?",
    a: "Of course. Let us know it is a surprise and our courier will coordinate with you, or with the building reception, rather than the recipient.",
  },
];

export function giftsFor(filter: { category?: CategorySlug; occasion?: OccasionSlug }) {
  return gifts.filter(
    (g) => (!filter.category || g.category === filter.category) && (!filter.occasion || g.occasions.includes(filter.occasion)),
  );
}

export const formatPrice = (n: number) => (n > 0 ? `AED ${n.toLocaleString("en-US")}` : "Price on request");

/** Pexels photo (free for commercial use, https://www.pexels.com/license/). */
export const photo = (id: number | string) => (typeof id === "string" ? id : `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`);

export const imagery = {
  hero: 30399676,
  heroAlt: 34972176,
  story: 6765742,
  gallery: [29873585, 34972176, 5410146, 4273364, 5740551, 3905884],
};
