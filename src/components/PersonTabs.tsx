"use client";

import Link from "next/link";
import { useState } from "react";
import ShopCard from "./ShopCard";
import { forPerson, people } from "@/lib/shop";

export default function PersonTabs() {
  const [who, setWho] = useState(people[0].slug);
  const person = people.find((p) => p.slug === who)!;
  return (
    <>
      <div role="group" aria-label="Who is it for?" className="-mx-5 mt-5 flex gap-7 overflow-x-auto border-b border-ink/10 px-5 sm:mx-0 sm:px-0">
        {people.map((p) => <button type="button" key={p.slug} aria-pressed={p.slug === who} onClick={() => setWho(p.slug)} className="tab-link !text-lg">{p.name}</button>)}
      </div>
      <div className="mt-7 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-4">
        {forPerson(who).slice(0, 5).map((g, i) => <ShopCard key={g.slug} gift={g} feature={i === 0} />)}
      </div>
      <Link href={`/for/${who}`} className="btn btn-ghost mt-8">See all gifts: {person.name}</Link>
    </>
  );
}
