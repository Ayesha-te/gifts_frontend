"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import GiftCard from "./GiftCard";
import { categories, type CategorySlug, type Gift } from "@/lib/data";

const sorts = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
} as const;
type Sort = keyof typeof sorts;

export default function GiftBrowser({ gifts }: { gifts: Gift[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const category = (params.get("category") as CategorySlug | null) ?? null;
  const sort = ((params.get("sort") as Sort | null) ?? "featured") as Sort;

  const list = useMemo(() => {
    let l = gifts.filter((g) => (!category || g.category === category));
    if (sort === "price-asc") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") l = [...l].sort((a, b) => b.price - a.price);
    return l;
  }, [gifts, category, sort]);

  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params.toString());
    if (value) next.set(key, value);
    else next.delete(key);
    const q = next.toString();
    router.replace(q ? `/gifts?${q}` : "/gifts", { scroll: false });
  };

  const chip = (active: boolean) =>
    `rounded-full border px-5 py-2 text-sm transition ${
      active ? "border-plum bg-plum text-ivory" : "border-plum/15 text-plum hover:border-plum/50"
    }`;

  return (
    <div>
      <div className="flex flex-col gap-6 border-b border-plum/10 pb-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button type="button" className={chip(!category)} onClick={() => set("category", null)} aria-pressed={!category}>
            All gifts
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              type="button"
              className={chip(category === c.slug)}
              aria-pressed={category === c.slug}
              onClick={() => set("category", category === c.slug ? null : c.slug)}
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <label className="flex items-center gap-2 text-muted">
            Sort
            <select
              value={sort}
              onChange={(e) => set("sort", e.target.value === "featured" ? null : e.target.value)}
              className="rounded-full border border-plum/15 bg-white/70 px-4 py-2 text-plum"
            >
              {Object.entries(sorts).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {list.length} {list.length === 1 ? "gift" : "gifts"}
      </p>
      <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {list.map((g) => (
          <GiftCard key={g.slug} gift={g} />
        ))}
      </div>
      {list.length === 0 && (
        <p className="py-20 text-center font-serif text-2xl text-plum">No gifts match yet. Try another filter.</p>
      )}
    </div>
  );
}
