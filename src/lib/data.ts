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
    title: "Personalised New Year Gifts in Pakistan",
    intro:
      "Start 2027 with a personal gift: New Year prints on T-shirts, mugs, caps, keychains, name plates and coasters, with their name in the font and colour you choose.",
    tint: "#E2E9F0",
    image: "/products/tea_coasters-1.jpg",
  },  {
    slug: "birthday",
    name: "Birthday",
    title: "Personalised Birthday Gifts in Pakistan",
    intro:
      "Make birthday gifts personal: add their name to a T-shirt, mug, cap, keychain, name plate or coaster, in the colour and font you choose.",
    tint: "#F6E4DD",
    image: "/products/tshirts_v_neck-1.jpg",
  },  {
    slug: "love-wedding",
    name: "Love & Wedding",
    title: "Personalised Wedding and Anniversary Gifts in Pakistan",
    intro:
      "Make Wedding and Anniversary gifts personal: add their name to a T-shirt, mug, cap, keychain, name plate or coaster, in the colour and font you choose.",
    tint: "#F7E1E4",
    image: "/products/keychains-1.jpg",
  },  {
    slug: "eid-ramadan",
    name: "Eid & Ramadan",
    title: "Personalised Eid and Ramadan Gifts in Pakistan",
    intro:
      "Make Eid and Ramadan gifts personal: add their name to a T-shirt, mug, cap, keychain, name plate or coaster, in the colour and font you choose.",
    tint: "#F1E7D8",
    image: "/products/mugs-1.jpg",
  },  {
    slug: "family",
    name: "Family",
    title: "Personalised Family Gifts in Pakistan",
    intro:
      "Make family gifts personal: add their name to a T-shirt, mug, cap, keychain, name plate or coaster, in the colour and font you choose.",
    tint: "#F4EEE4",
    image: "/products/name_plates-1.jpg",
  },
];

export type City = {
  slug: string;
  name: string;
  urdu: string;
  /** Estimated working days after the design is approved. */
  days: string;
  areas: string[];
  intro: string;
};

export const cities: City[] = [
  {
    slug: "lahore",
    name: "Lahore",
    urdu: "لاہور",
    days: "3–5",
    areas: ["Gulberg", "DHA", "Johar Town", "Model Town", "Bahria Town", "Wapda Town"],
    intro: "Order personalised gifts for Lahore online. Add a name, pick a design or upload your own print, and we will send it to Gulberg, DHA, Johar Town and the rest of the city.",
  },
  {
    slug: "karachi",
    name: "Karachi",
    urdu: "کراچی",
    days: "3–5",
    areas: ["Clifton", "DHA", "Gulshan-e-Iqbal", "North Nazimabad", "PECHS", "Malir"],
    intro: "Order personalised gifts for Karachi online. Add a name, pick a design or upload your own print, and we will send it to Clifton, DHA, Gulshan-e-Iqbal and the rest of the city.",
  },
  {
    slug: "islamabad",
    name: "Islamabad",
    urdu: "اسلام آباد",
    days: "3–5",
    areas: ["F-6", "F-7", "F-10", "G-11", "E-11", "DHA"],
    intro: "Order personalised gifts for Islamabad online. Add a name, pick a design or upload your own print, and we will send it to F-6, F-7, F-10 and the rest of the city.",
  },
  {
    slug: "rawalpindi",
    name: "Rawalpindi",
    urdu: "راولپنڈی",
    days: "3–5",
    areas: ["Saddar", "Satellite Town", "Bahria Town", "Chaklala", "Westridge"],
    intro: "Order personalised gifts for Rawalpindi online. Add a name, pick a design or upload your own print, and we will send it to Saddar, Satellite Town, Bahria Town and the rest of the city.",
  },
  {
    slug: "faisalabad",
    name: "Faisalabad",
    urdu: "فیصل آباد",
    days: "3–5",
    areas: ["D Ground", "Madina Town", "Peoples Colony", "Canal Road", "Samanabad"],
    intro: "Order personalised gifts for Faisalabad online. Add a name, pick a design or upload your own print, and we will send it to D Ground, Madina Town, Peoples Colony and the rest of the city.",
  },
  {
    slug: "multan",
    name: "Multan",
    urdu: "ملتان",
    days: "3–6",
    areas: ["Multan Cantt", "Gulgasht Colony", "Bosan Road", "Shah Rukn-e-Alam"],
    intro: "Order personalised gifts for Multan online. Add a name, pick a design or upload your own print, and we will send it to Multan Cantt, Gulgasht Colony, Bosan Road and the rest of the city.",
  },
  {
    slug: "peshawar",
    name: "Peshawar",
    urdu: "پشاور",
    days: "4–6",
    areas: ["Hayatabad", "University Town", "Peshawar Saddar", "Warsak Road"],
    intro: "Order personalised gifts for Peshawar online. Add a name, pick a design or upload your own print, and we will send it to Hayatabad, University Town, Peshawar Saddar and the rest of the city.",
  },
  {
    slug: "quetta",
    name: "Quetta",
    urdu: "کوئٹہ",
    days: "4–7",
    areas: ["Quetta Cantt", "Jinnah Town", "Satellite Town", "Samungli Road"],
    intro: "Order personalised gifts for Quetta online. Add a name, pick a design or upload your own print, and we will send it to Quetta Cantt, Jinnah Town, Satellite Town and the rest of the city.",
  },
];

export const faqs = [
  {
    q: "Do you deliver across Pakistan?",
    a: "Yes. We send orders to Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta and other cities. Delivery usually takes 3 to 7 working days after you approve the design.",
  },
  {
    q: "How do I place an order?",
    a: "Design your item on the Customise page and place the order, or message us on WhatsApp. We will confirm the design, price, delivery date and payment with you before printing.",
  },
  {
    q: "Can I add a name, message or my own picture?",
    a: "Yes. You can add a name or message in the font you like, choose a ready design, or upload your own print.",
  },
  {
    q: "How do I pay?",
    a: "We agree the payment method with you on WhatsApp when we confirm your order. We never ask for card details on this website.",
  },
  {
    q: "Can I return a personalised gift?",
    a: "Personalised items are made only for you, so we cannot take them back for a change of mind. If your item arrives damaged, faulty or different from the approved design, we will replace or refund it.",
  },
];

export function giftsFor(filter: { category?: CategorySlug; occasion?: OccasionSlug }) {
  return gifts.filter(
    (g) => (!filter.category || g.category === filter.category) && (!filter.occasion || g.occasions.includes(filter.occasion)),
  );
}

export const formatPrice = (n: number) => (n > 0 ? `Rs ${n.toLocaleString("en-US")}` : "Price on request");

/** Pexels photo (free for commercial use, https://www.pexels.com/license/). */
export const photo = (id: number | string) => (typeof id === "string" ? id : `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`);

export const imagery = {
  hero: 30399676,
  heroAlt: 34972176,
  story: 6765742,
  gallery: [29873585, 34972176, 5410146, 4273364, 5740551, 3905884],
};
