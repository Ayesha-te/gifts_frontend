"use client";

import { useState } from "react";
import Photo from "./Photo";

/** Main product photo with a scrollable row of clickable thumbnails. */
export default function ProductGallery({ images, name }: { images: (number | string)[]; name: string }) {
  const list = [...new Set(images)];
  const [active, setActive] = useState(0);
  return (
    <div className="lg:sticky lg:top-44 lg:self-start">
      <div className="relative aspect-square overflow-hidden rounded-[1.75rem] bg-cream">
        <Photo key={String(list[active])} id={list[active]} alt={`${name}, design ${active + 1}`} priority sizes="(min-width: 1024px) 45vw, 90vw" className="animate-fade" />
        <span className="absolute right-4 bottom-4 rounded-full bg-white/85 px-3 py-1 text-xs text-plum">{active + 1} / {list.length}</span>
      </div>
      <div className="mt-3 flex snap-x gap-3 overflow-x-auto pb-2">
        {list.map((src, i) => (
          <button
            type="button"
            key={String(src)}
            onClick={() => setActive(i)}
            aria-label={`Show design ${i + 1} of ${name}`}
            aria-pressed={i === active}
            className={`relative aspect-square w-20 shrink-0 snap-start overflow-hidden rounded-xl transition sm:w-24 ${
              i === active ? "ring-2 ring-gold ring-offset-2 ring-offset-ivory" : "opacity-70 hover:opacity-100"
            }`}
          >
            <Photo id={src} alt="" sizes="96px" />
          </button>
        ))}
      </div>
    </div>
  );
}
