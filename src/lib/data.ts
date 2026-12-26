import readyGifts from "./readyGifts.json";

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
};

export type CategorySlug = "clothing" | "mugs-coasters" | "home-desk" | "bags-keychains";
export type OccasionSlug = "new-year" | "birthday" | "love-wedding" | "eid-ramadan";

export const categories: { slug: CategorySlug; name: string; blurb: string; image: string }[] = [
  { slug: "mugs-coasters", name: "Mugs & Coasters", blurb: "Name mugs and tea coasters", image: "/shop/pehle-chai-mug.webp" },
  { slug: "clothing", name: "Clothing", blurb: "T-shirts, polos, hoodies and caps", image: "/shop/scene-on-hai-tshirt.webp" },
  { slug: "home-desk", name: "Home & Desk", blurb: "Name plates and diaries", image: "/shop/truck-art-name-plate.webp" },
  { slug: "bags-keychains", name: "Bags & Keychains", blurb: "Tote bags and name keychains", image: "/shop/truck-art-dil-tote.webp" },
];

const shopImages = (id: string) => readyGifts.gifts.filter((g) => g.product === id).map((g) => `/shop/${g.slug}.webp`);

export function product(id: string, name: string, category: CategorySlug, short: string, price = 0): Gift {
  const images = shopImages(id);
  return {
    slug: id,
    name,
    price,
    category,
    occasions: ["new-year", "birthday", "love-wedding", "eid-ramadan"],
    short,
    description: `${short} Choose the colour, design and font, add a name, or upload your own print, and see a preview before you order.`,
    includes: [id === "mugs" ? "Classic white mug" : "Choice of colours", "Choice of designs and fonts", "Upload your own print"],
    image: images[0] ?? "/opengraph-image.png",
    image2: images[1] ?? images[0] ?? "/opengraph-image.png",
    images,
  };
}

// Shown when the backend cannot be reached. Live names and prices come from lib/catalog.ts.
export const gifts: Gift[] = [
  product("tshirts_v_neck", "V-neck T-shirt", "clothing", "Your print and name on a soft V-neck tee."),
  product("tshirts_polo", "Polo Shirt", "clothing", "A smart polo with a small chest design."),
  product("mugs", "Custom Mug", "mugs-coasters", "A mug with their name in the font you choose."),
  product("keychains", "Custom Keychain", "bags-keychains", "A small keepsake with a name or message."),
  product("name_plates", "Name Plate", "home-desk", "A name plate for the door or desk."),
  product("caps", "Custom Cap", "clothing", "A cap with your design and name."),
  product("tea_coasters", "Tea Coaster", "mugs-coasters", "A coaster made personal with a name."),
  product("hoodies", "Custom Hoodie", "clothing", "A cosy hoodie with a cute print and their name on the back."),
  product("tote_bags", "Cute Tote Bag", "bags-keychains", "A cotton tote bag with a cute design and name."),
  product("diaries", "Personalised Diary", "home-desk", "A hardcover diary with a cute cover and their name."),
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
    intro: "Naya saal, new diary. Pick a 2027 print, add their name and start January with something they will actually use.",
    tint: "#C9DEFB",
    image: "/shop/naya-saal-mug.webp",
  },  {
    slug: "birthday",
    name: "Birthday",
    title: "Personalised Birthday Gifts in Pakistan",
    intro: "Skip the perfume set. Give them something with their name, their joke or their favourite food on it.",
    tint: "#FFC9DA",
    image: "/shop/happy-birthday-name-mug.webp",
  },  {
    slug: "love-wedding",
    name: "Weddings & Anniversaries",
    title: "Wedding, Nikah & Anniversary Gifts in Pakistan",
    intro: "Mugs with both their names, a name plate for the new home, and matching shirts for the whole shaadi squad.",
    tint: "#C3EADB",
    image: "/shop/nikah-mubarak-mug.webp",
  },  {
    slug: "eid-ramadan",
    name: "Eid & Ramzan",
    title: "Personalised Eid Gifts in Pakistan",
    intro: "Eid Mubarak mugs for the table, a name plate for the family home, and a tote big enough for all the Eidi.",
    tint: "#FFDD8F",
    image: "/shop/eid-mubarak-mug.webp",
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
  { q: "How do I order?", a: "Open a gift, type the name you want on it and press Order on WhatsApp. We reply with the price and delivery charge, and show you the final design. Once you say yes, we print it." },
  { q: "How long does delivery take?", a: "Usually 3 to 7 working days after you approve the design, depending on your city. If you need it by a certain date, tell us before you order." },
  { q: "Can you print in Urdu?", a: "Yes. Type the name or message in Urdu and you will see it on the gift straight away. You can also send it to us on WhatsApp." },
  { q: "Can I use my own photo or design?", a: "Yes. Open Design your own and upload a PNG or JPG. The original photo prints better than a screenshot or a forwarded picture." },
  { q: "How do I pay?", a: "We agree the payment method with you on WhatsApp when we confirm the order. This website never asks for your card details." },
  { q: "What if something is wrong with my order?", a: "Send us a photo within 7 days. If the gift is damaged, faulty or different from the design you approved, we will replace it or refund you. We cannot take back personalised gifts for a change of mind." },
];

export function giftsFor(filter: { category?: CategorySlug; occasion?: OccasionSlug }) {
  return gifts.filter(
    (g) => (!filter.category || g.category === filter.category) && (!filter.occasion || g.occasions.includes(filter.occasion)),
  );
}

export const formatPrice = (n: number) => (n > 0 ? `Rs ${n.toLocaleString("en-US")}` : "Ask us for the price");

/** Pexels photo (free for commercial use, https://www.pexels.com/license/). */
export const photo = (id: number | string) => (typeof id === "string" ? id : `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`);

