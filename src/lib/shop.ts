import data from "./readyGifts.json";
import type { OccasionSlug } from "./data";

/** A product with one of our prints already on it. Edit the list in readyGifts.json. */
export type ReadyGift = {
  slug: string;
  product: string;
  blank: string;
  print: string;
  name: string;
  title: string;
  blurb: string;
  who: string[];
  occasions: string[];
};

export type Shape = { ratio: number; box: number[] };
export const shapes = data.products as Record<string, Shape>;
export const readyGifts = data.gifts as ReadyGift[];
/** Same picture without a background, for cards and arches. */
export const shopCut = (slug: string) => `/shop/cut/${slug}.webp`;
export const shopImage = (g: ReadyGift) => `/shop/${g.slug}.webp`;

export const people = [
  { slug: "parents", name: "Ammi & Abbu", title: "Gifts for Parents in Pakistan", heading: "Gifts for Ammi and Abbu", text: "They will say they don’t need anything. Give them something they use every day, with a little more love on it.", image: "/shop/pyari-ammi-mug.webp" },
  { slug: "her", name: "For her", title: "Personalised Gifts for Her in Pakistan", heading: "Gifts for her", text: "For your wife, sister, best friend or the cousin who plans everything.", image: "/shop/truck-art-dil-tote.webp" },
  { slug: "him", name: "For him", title: "Personalised Gifts for Him in Pakistan", heading: "Gifts for him", text: "For your husband, bhai, best friend or the colleague who lives on chai.", image: "/shop/bhai-number-1-cap.webp" },
  { slug: "friends", name: "Friends", title: "Funny & Custom Gifts for Friends in Pakistan", heading: "Gifts for friends", text: "Inside jokes welcome. Pick a print or add your own line.", image: "/shop/scene-on-hai-tshirt.webp" },
  { slug: "kids", name: "Kids & students", title: "Personalised Gifts for Kids & Students in Pakistan", heading: "Gifts for kids and students", text: "Names on diaries, mugs, keychains and totes, for school bags and study tables.", image: "/shop/ladli-diary.webp" },
  { slug: "couples", name: "Couples", title: "Personalised Gifts for Couples in Pakistan", heading: "Gifts for couples", text: "Two names, one gift. For the newly nikahfied and the long married.", image: "/shop/nikah-mubarak-mug.webp" },
];

const occasionKey: Record<OccasionSlug, string> = { "new-year": "new-year", birthday: "birthday", "love-wedding": "wedding", "eid-ramadan": "eid" };
export const forOccasion = (o: OccasionSlug) => readyGifts.filter((g) => g.occasions.includes(occasionKey[o]));
export const forPerson = (who: string) => readyGifts.filter((g) => g.who.includes(who));

export const sizesFor = (product: string) => (["tshirts_v_neck", "tshirts_polo", "hoodies"].includes(product) ? ["S", "M", "L", "XL", "XXL"] : []);

/** Prints offered in the design studio, grouped the way people look for them. */
export const printGroups: { name: string; prints: [id: string, label: string][] }[] = [
  { name: "Desi", prints: [["pehle_chai", "Pehle Chai"], ["chai_gupshup", "Chai & Gupshup"], ["scene_on", "Scene On Hai"], ["pappu_yaar", "Pappu Yaar"], ["biryani", "Biryani Love"], ["pakistan", "Pakistan"], ["howzat", "Howzat"]] },
  { name: "Truck art", prints: [["truck_flowers", "Truck flowers"], ["truck_heart", "Truck heart"], ["maa_ki_dua", "Maa ki Dua"], ["khush_aamdeed", "Khush Aamdeed"]] },
  { name: "Family", prints: [["pyari_ammi", "Pyari Ammi"], ["best_abbu", "Best Abbu"], ["ladla", "Ghar ka Ladla"], ["ladli", "Ghar ki Ladli"], ["bhai_no1", "Bhai Number 1"]] },
  { name: "Birthday", prints: [["happy_birthday", "Happy Birthday"], ["saalgirah", "Saalgirah Mubarak"]] },
  { name: "Wedding", prints: [["nikah_mubarak", "Nikah Mubarak"], ["shaadi_squad", "Shaadi Squad"], ["dil_se", "Dil Se"]] },
  { name: "Eid & New Year", prints: [["eid_mubarak", "Eid Mubarak"], ["eidi_time", "Eidi Please"], ["naya_saal", "Naya Saal 2027"]] },
  { name: "Study & work", prints: [["future_doctor", "Future Doctor"], ["best_teacher", "Best Teacher"]] },
  { name: "Cute", prints: [["cat", "Cat"], ["bear", "Bear"], ["daisy", "Daisy"]] },
];
