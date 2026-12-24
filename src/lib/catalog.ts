// Server only: the product list from the backend's admin panel.
import { gifts, product, type CategorySlug, type Gift } from "./data";

const API = (
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production" ? "https://gift.stride-events.net" : "http://localhost:4000")
).replace(/\/$/, "");

type Item = { id: string; name: string; price: number; photo: string | null };

export async function getGifts(): Promise<Gift[]> {
  try {
    const res = await fetch(`${API}/api/catalog`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return gifts;
    const { products } = (await res.json()) as { products: Item[] };
    const live = products.map((p) => {
      const known = gifts.find((g) => g.slug === p.id);
      const gift = known
        ? { ...known, name: p.name, price: p.price }
        : { ...product(p.id, p.name, "accessories" as CategorySlug, "Personalise it with your name and design.", p.price), images: undefined };
      // A photo uploaded in the admin panel replaces the drawn picture.
      return p.photo ? { ...gift, image: `${API}/files/${p.photo}`, image2: `${API}/files/${p.photo}`, card: undefined, images: [`${API}/files/${p.photo}`, ...(gift.images ?? [])] } : gift;
    });
    // Products added in code show even before the backend has them.
    return [...live, ...gifts.filter((g) => !products.some((p) => p.id === g.slug))];
  } catch {
    return gifts;
  }
}

// Seasonal themes taken off the website.
export const HIDDEN_THEMES = ["christmas"];

export type Design = { id: string; theme: string; number: number; image: string };

// Ready-made product pictures imported in the admin panel.
export async function getDesigns(productId: string): Promise<Design[]> {
  try {
    const res = await fetch(`${API}/api/catalog`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return [];
    const { items = [] } = (await res.json()) as { items?: (Design & { product: string })[] };
    return items
      .filter((i) => i.product === productId && !HIDDEN_THEMES.includes(i.theme))
      .sort((a, b) => a.theme.localeCompare(b.theme) || a.number - b.number)
      .map((i) => ({ ...i, image: `${API}/files/${i.image}` }));
  } catch {
    return [];
  }
}
