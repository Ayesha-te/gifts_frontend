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
  /** Transparent cutouts [front, hover] shown on a flat tile. */
  card?: [string, string];
  tile?: string;
};

export type CategorySlug = "apparel" | "drinkware" | "accessories" | "home" | "bags-diaries";
export type OccasionSlug = "new-year" | "birthday" | "love-wedding" | "eid-ramadan" | "family";

export const categories: { slug: CategorySlug; name: string; blurb: string; image: string; tile: string }[] = [
  { slug: "apparel", name: "T-shirts, Hoodies & Caps", blurb: "Wear the name", image: "/cut/tshirts_v_neck-4.webp", tile: "#FFC9DA" },
  { slug: "drinkware", name: "Mugs & Coasters", blurb: "For chai people", image: "/cut/mugs-5.webp", tile: "#C9DEFB" },
  { slug: "accessories", name: "Keychains", blurb: "Small and personal", image: "/cut/keychains-6.webp", tile: "#C3EADB" },
  { slug: "home", name: "Name Plates", blurb: "For doors and desks", image: "/cut/name_plates-7.webp", tile: "#FFDD8F" },
  { slug: "bags-diaries", name: "Totes & Diaries", blurb: "For busy days", image: "/cut/tote_bags-4.webp", tile: "#D9D3F7" },
];

const cards: Record<string, [string, string, string]> = {
  tshirts_v_neck: ["4", "2", "#FFC9DA"],
  tshirts_polo: ["3", "8", "#C9DEFB"],
  mugs: ["5", "1", "#C3EADB"],
  keychains: ["6", "3", "#FFDD8F"],
  name_plates: ["7", "2", "#D9D3F7"],
  caps: ["8", "4", "#FFDD8F"],
  tea_coasters: ["2", "6", "#FFC9DA"],
  hoodies: ["6", "3", "#D9D3F7"],
  tote_bags: ["4", "8", "#C9DEFB"],
  diaries: ["7", "6", "#C3EADB"],
};

export function product(id: string, name: string, category: CategorySlug, short: string, price = 0): Gift {
  const c = cards[id];
  return {
    ...(c && { card: [`/cut/${id}-${c[0]}.webp`, `/cut/${id}-${c[1]}.webp`] as [string, string], tile: c[2] }),
    slug: id,
    name,
    price,
    category,
    occasions: ["new-year", "birthday", "love-wedding", "eid-ramadan", "family"],
    short,
    description: `${short} Choose the colour, design and font, add a name, or upload your own print, and see a preview before you order.`,
    includes: [id === "mugs" ? "Classic white mug" : "Choice of colours", "Choice of designs and fonts", "Upload your own print"],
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
    intro: "Start 2027 with something personal. Put a name on a diary for the year ahead, or choose a New Year print for a mug, T-shirt, cap or coaster.",
    tint: "#C9DEFB",
    image: "/cut/mugs-1.webp",
  },  {
    slug: "birthday",
    name: "Birthday",
    title: "Personalised Birthday Gifts in Pakistan",
    intro: "A birthday gift means more when it could only belong to them. Add a name, an age or a private joke to a T-shirt, hoodie, mug or tote.",
    tint: "#FFC9DA",
    image: "/cut/tshirts_v_neck-2.webp",
  },  {
    slug: "love-wedding",
    name: "Love & Wedding",
    title: "Personalised Wedding and Anniversary Gifts in Pakistan",
    intro: "Print both names and the date on something they will keep. Matching mugs for the couple, a name plate for the new home, or keychains for the guests.",
    tint: "#C3EADB",
    image: "/cut/keychains-3.webp",
  },  {
    slug: "eid-ramadan",
    name: "Eid & Ramadan",
    title: "Personalised Eid and Ramadan Gifts in Pakistan",
    intro: "Eid gifts with moon and lantern designs and the name you choose. Mugs for the family, name plates for the home, and small keychains to go with the Eidi.",
    tint: "#FFDD8F",
    image: "/cut/mugs-eid.webp",
  },  {
    slug: "family",
    name: "Family",
    title: "Personalised Family Gifts in Pakistan",
    intro: "For Ammi, Abbu, nani, dada and everyone in between. Put their name or your name for them on something they use every day.",
    tint: "#D9D3F7",
    image: "/cut/name_plates-2.webp",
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

