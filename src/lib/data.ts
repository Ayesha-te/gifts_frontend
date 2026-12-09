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
  image: number;
  image2: number;
  badge?: string;
  sameDay?: boolean;
};

export type CategorySlug = "flowers" | "hampers" | "cakes" | "personalised" | "luxury" | "kids";
export type OccasionSlug = "birthday" | "anniversary" | "eid-ramadan" | "new-baby" | "thank-you" | "graduation";

export const palettes = {
  blush: { bg: "#F6E4DD", main: "#E8B4A6", accent: "#C9877A", ribbon: "#B8935A" },
  ivory: { bg: "#F4EEE4", main: "#FBF7F0", accent: "#E3D5BF", ribbon: "#B8935A" },
  plum: { bg: "#E9DDE6", main: "#5B3553", accent: "#7E4F74", ribbon: "#D9B77E" },
  sage: { bg: "#E3E8DE", main: "#A9B8A0", accent: "#7F9474", ribbon: "#F2E6D3" },
  rose: { bg: "#F7E1E4", main: "#D9798A", accent: "#B85468", ribbon: "#F3D9A4" },
  sand: { bg: "#F1E7D8", main: "#D8BF98", accent: "#B89A6C", ribbon: "#5B3553" },
  sky: { bg: "#E2E9F0", main: "#AFC4D8", accent: "#7F9CB8", ribbon: "#F4EEE4" },
} satisfies Record<string, Palette>;

export const categories: { slug: CategorySlug; name: string; blurb: string; image: number }[] = [
  { slug: "flowers", name: "Flowers", blurb: "Hand-tied bouquets and boxed blooms", image: 36656677 },
  { slug: "hampers", name: "Hampers", blurb: "Curated boxes of treats and keepsakes", image: 12080065 },
  { slug: "cakes", name: "Cakes", blurb: "Freshly baked celebration cakes", image: 7810980 },
  { slug: "personalised", name: "Personalised", blurb: "Names, initials and handwritten notes", image: 34444063 },
  { slug: "luxury", name: "Luxury", blurb: "Fine fragrance, gold and statement gifts", image: 1961792 },
  { slug: "kids", name: "For Little Ones", blurb: "Soft toys, balloons and baby boxes", image: 1264919 },
];

export const gifts: Gift[] = [
  {
    slug: "blush-birthday-bloom-box",
    name: "Blush Birthday Bloom Box",
    price: 345,
    category: "flowers",
    occasions: ["birthday", "thank-you", "anniversary"],
    short: "Garden roses and lisianthus in a keepsake hat box.",
    description:
      "Soft blush garden roses, white lisianthus and eucalyptus arranged by hand in a round velvet hat box. A birthday favourite that lasts for days and keeps its box for years.",
    includes: ["25–30 fresh stems", "Velvet keepsake hat box", "Handwritten message card"],
    image: 1447367,
    image2: 36656677,
    badge: "Bestseller",
    sameDay: true,
  },
  {
    slug: "golden-celebration-hamper",
    name: "Golden Celebration Hamper",
    price: 590,
    category: "hampers",
    occasions: ["birthday", "eid-ramadan", "thank-you"],
    short: "Premium dates, chocolates, oud candle and roses.",
    description:
      "Our signature hamper: Medjool dates filled with nuts, Belgian pralines, a hand-poured oud and amber candle and a posy of ivory roses, packed in a gold-trimmed linen box.",
    includes: ["500 g filled Medjool dates", "16 Belgian pralines", "Oud & amber candle", "Mini rose posy"],
    image: 34972174,
    image2: 12080065,
    badge: "Signature",
    sameDay: true,
  },
  {
    slug: "pistachio-rose-cake",
    name: "Pistachio & Rose Cake",
    price: 260,
    category: "cakes",
    occasions: ["birthday", "anniversary", "graduation"],
    short: "Pistachio sponge, rose cream and dried petals.",
    description:
      "Three layers of pistachio sponge with rose-water cream, finished with crushed pistachio and dried rose petals. Serves 10–12 and arrives with candles and a cake topper of your choice.",
    includes: ["1.5 kg cake, serves 10–12", "Candles and custom topper", "Chilled same-day delivery"],
    image: 9319090,
    image2: 7810980,
    sameDay: true,
  },
  {
    slug: "her-name-in-gold-necklace",
    name: "Her Name in Gold",
    price: 790,
    category: "personalised",
    occasions: ["birthday", "anniversary", "graduation"],
    short: "18k gold-plated name necklace in English or Arabic.",
    description:
      "A delicate name necklace crafted in 18k gold-plated sterling silver, written in English or Arabic calligraphy. Presented in a suede box with a ribbon and a card in your words.",
    includes: ["18k gold-plated sterling silver", "English or Arabic script", "Suede gift box"],
    image: 4735892,
    image2: 34444063,
    badge: "Personalised",
  },
  {
    slug: "midnight-oud-luxury-box",
    name: "Midnight Oud Luxury Box",
    price: 1250,
    category: "luxury",
    occasions: ["anniversary", "eid-ramadan", "birthday"],
    short: "Oud perfume, bakhoor burner and red roses.",
    description:
      "An evening-inspired gift for someone unforgettable: a 50 ml oud eau de parfum, a brass bakhoor burner with premium bakhoor, and a dozen deep red roses in a plum lacquered box.",
    includes: ["50 ml oud eau de parfum", "Brass bakhoor burner", "Premium bakhoor", "12 red roses"],
    image: 16239693,
    image2: 35449223,
    badge: "Luxury",
  },
  {
    slug: "welcome-little-one-box",
    name: "Welcome Little One Box",
    price: 420,
    category: "kids",
    occasions: ["new-baby"],
    short: "Organic cotton set, soft bunny and a keepsake frame.",
    description:
      "A gentle welcome for a new baby: an organic cotton swaddle and hat, a hand-knitted bunny, a wooden keepsake frame and a chocolate box for the tired, happy parents.",
    includes: ["Organic cotton swaddle & hat", "Hand-knitted bunny", "Keepsake frame", "Chocolates for parents"],
    image: 7738663,
    image2: 1264919,
    sameDay: true,
  },
  {
    slug: "scented-candle-trio",
    name: "Scented Candle Trio",
    price: 225,
    category: "luxury",
    occasions: ["thank-you", "birthday"],
    short: "Jasmine, saffron and white musk soy candles.",
    description:
      "Three hand-poured soy candles inspired by the Emirates: Arabian jasmine, saffron & rose, and white musk. Each burns for around 35 hours and comes in a reusable ceramic vessel.",
    includes: ["3 × 180 g soy candles", "Reusable ceramic vessels", "Linen gift wrap"],
    image: 7004676,
    image2: 5816995,
  },
  {
    slug: "birthday-balloon-bundle",
    name: "Birthday Balloon Bundle",
    price: 185,
    category: "kids",
    occasions: ["birthday", "graduation"],
    short: "Helium balloon bouquet with a personalised bubble.",
    description:
      "A cloud of pastel helium balloons with a large clear bubble balloon printed with their name and age. Delivered inflated and ready to make an entrance.",
    includes: ["7 latex balloons", "Personalised bubble balloon", "Weighted ribbon base"],
    image: 4684169,
    image2: 3905885,
    sameDay: true,
  },
  {
    slug: "ramadan-kareem-hamper",
    name: "Ramadan Kareem Hamper",
    price: 450,
    category: "hampers",
    occasions: ["eid-ramadan", "thank-you"],
    short: "Dates, Arabic coffee, maamoul and a brass lantern.",
    description:
      "A warm gift for Ramadan and Eid: premium Khalas dates, Arabic coffee with cardamom, fresh maamoul and a small brass lantern, packed in a sage linen box.",
    includes: ["Khalas dates", "Arabic coffee with cardamom", "Fresh maamoul", "Brass lantern"],
    image: 20488301,
    image2: 7249766,
    badge: "Seasonal",
  },
  {
    slug: "forever-roses-heart",
    name: "Forever Roses Heart",
    price: 680,
    category: "flowers",
    occasions: ["anniversary", "birthday"],
    short: "Preserved roses in a heart box that last a year.",
    description:
      "Real roses, preserved to last up to a year without water, arranged in a heart-shaped box. Choose blush, red or ivory and add initials on the lid.",
    includes: ["Preserved real roses", "Heart-shaped box", "Optional initials on lid"],
    image: 10772718,
    image2: 1233442,
  },
  {
    slug: "monogram-leather-set",
    name: "Monogram Leather Set",
    price: 520,
    category: "personalised",
    occasions: ["graduation", "thank-you", "birthday"],
    short: "Leather notebook, card holder and pen, monogrammed.",
    description:
      "A refined set for a new chapter: an A5 leather notebook, a card holder and a brass pen, each embossed with initials in gold foil. Perfect for graduations and new jobs.",
    includes: ["A5 leather notebook", "Leather card holder", "Brass pen", "Gold-foil monogram"],
    image: 749344,
    image2: 5872188,
  },
  {
    slug: "thank-you-sweet-box",
    name: "Thank You Sweet Box",
    price: 165,
    category: "hampers",
    occasions: ["thank-you", "birthday"],
    short: "Macarons, chocolate bark and a mini bouquet.",
    description:
      "A small box with a big thank you: a dozen French macarons, pistachio chocolate bark and a mini bouquet of seasonal flowers. Lovely for teachers, hosts and friends.",
    includes: ["12 French macarons", "Pistachio chocolate bark", "Mini seasonal bouquet"],
    image: 7440175,
    image2: 15779773,
    sameDay: true,
  },
];

export const occasions: {
  slug: OccasionSlug;
  name: string;
  title: string;
  intro: string;
  tint: string;
  image: number;
}[] = [
  {
    slug: "birthday",
    name: "Birthday",
    title: "Birthday Gifts Delivered in Dubai & the UAE",
    intro:
      "From blush bloom boxes to pistachio rose cakes and balloons with their name on it, our birthday gifts are chosen to make the day feel personal. Order by 4 pm for same-day delivery in Dubai and Sharjah.",
    tint: palettes.blush.bg,
    image: 15211704,
  },
  {
    slug: "anniversary",
    name: "Anniversary",
    title: "Anniversary Gifts for Her & Him in the UAE",
    intro:
      "Celebrate your story with forever roses, name necklaces in gold and our Midnight Oud box. Every anniversary gift is wrapped by hand and delivered with your own words.",
    tint: palettes.rose.bg,
    image: 1233442,
  },
  {
    slug: "eid-ramadan",
    name: "Eid & Ramadan",
    title: "Eid & Ramadan Gift Hampers in Dubai",
    intro:
      "Share the spirit of the season with hampers of premium dates, Arabic coffee, maamoul and oud. Ideal for family, neighbours and corporate gifting across the Emirates.",
    tint: palettes.sage.bg,
    image: 7469433,
  },
  {
    slug: "new-baby",
    name: "New Baby",
    title: "New Baby Gifts & Hospital Delivery in Dubai",
    intro:
      "Welcome the newest arrival with soft organic cotton, hand-knitted toys and a little something for the parents. We deliver to homes and hospitals across Dubai, Sharjah and Abu Dhabi.",
    tint: palettes.sky.bg,
    image: 7738663,
  },
  {
    slug: "thank-you",
    name: "Thank You",
    title: "Thank You Gifts Delivered Across the UAE",
    intro:
      "For teachers, hosts, colleagues and friends who went the extra mile. Sweet boxes, candles and flowers that say thank you beautifully.",
    tint: palettes.ivory.bg,
    image: 239325,
  },
  {
    slug: "graduation",
    name: "Graduation",
    title: "Graduation Gifts in Dubai & Sharjah",
    intro:
      "Mark the milestone with monogrammed leather sets, name necklaces and celebration cakes. Delivered to campuses, homes and offices across the UAE.",
    tint: palettes.sand.bg,
    image: 5872188,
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
      "Our home city. We hand-deliver birthday gifts, flowers, cakes and hampers to every community in Dubai, from Downtown and the Marina to Mirdif and Arabian Ranches, with same-day delivery when you order by 4 pm.",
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
      "Same-day gift delivery in Sharjah for birthdays, anniversaries and Eid. We deliver to Al Majaz, Al Nahda, Muwaileh, University City and beyond, beautifully wrapped and on time.",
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
      "Send gifts to the capital with same-day delivery on orders placed by 1 pm. Flowers, hampers and personalised gifts delivered across Reem, Saadiyat, Yas and Khalifa City.",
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
      "Birthday gifts, cakes and flowers delivered in Ajman the same day when you order by 2 pm. We cover Al Nuaimiya, Al Rashidiya, Al Jurf and the Corniche.",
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
      "Thoughtful gifts delivered next day in Umm Al Quwain, from fresh flowers and hampers to personalised keepsakes, all wrapped by hand in Dubai.",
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
      "Next-day delivery of birthday gifts, hampers and keepsakes to Fujairah City, Dibba and the east coast. Order on WhatsApp and we will plan the perfect arrival.",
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
      "Gift delivery to the Garden City, next day across Al Jimi, Al Muwaiji, Al Towayya and Zakher. Flowers, cakes and hampers chosen with care.",
  },
];

export const faqs = [
  {
    q: "Do you offer same-day gift delivery in Dubai?",
    a: "Yes. Order by 4 pm for same-day delivery anywhere in Dubai, by 3 pm for Sharjah, by 2 pm for Ajman and by 1 pm for Abu Dhabi. Other Emirates receive next-day delivery.",
  },
  {
    q: "How do I place an order?",
    a: "Tap “Order on WhatsApp” on any gift. Tell us the recipient’s name, area and your message, and we will confirm the details, delivery slot and payment link within minutes.",
  },
  {
    q: "Can I add a personal message or photo?",
    a: "Every gift includes a handwritten card at no extra cost. Personalised items can carry names, initials or dates in English or Arabic.",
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

export const formatPrice = (n: number) => `AED ${n.toLocaleString("en-US")}`;

/** Pexels photo (free for commercial use, https://www.pexels.com/license/). */
export const photo = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`;

export const imagery = {
  hero: 30399676,
  heroAlt: 34972176,
  story: 6765742,
  gallery: [29873585, 34972176, 5410146, 4273364, 5740551, 3905884],
};
