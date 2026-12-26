import Link from "next/link";
import { categories, type CategorySlug } from "@/lib/data";

export default function CategoryChips({ current }: { current?: CategorySlug }) {
  return (
    <nav aria-label="Product categories" className="-mx-5 flex gap-7 overflow-x-auto border-b border-ink/10 px-5 sm:mx-0 sm:px-0">
      <Link href="/gifts" aria-current={current ? undefined : "page"} className="tab-link">All gifts</Link>
      {categories.map((c) => (
        <Link key={c.slug} href={`/category/${c.slug}`} aria-current={current === c.slug ? "page" : undefined} className="tab-link">{c.name}</Link>
      ))}
    </nav>
  );
}
