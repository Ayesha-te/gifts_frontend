import Link from "next/link";
import { categories, type CategorySlug } from "@/lib/data";

export default function CategoryChips({ current }: { current?: CategorySlug }) {
  const chip = (on: boolean) => `block shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold whitespace-nowrap transition ${on ? "bg-ink text-white" : "bg-mist hover:bg-mint"}`;
  return (
    <nav aria-label="Product categories" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
      <Link href="/gifts" aria-current={current ? undefined : "page"} className={chip(!current)}>All gifts</Link>
      {categories.map((c) => (
        <Link key={c.slug} href={`/category/${c.slug}`} aria-current={current === c.slug ? "page" : undefined} className={chip(current === c.slug)}>{c.name}</Link>
      ))}
    </nav>
  );
}
