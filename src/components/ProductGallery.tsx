"use client";

import { useState } from "react";
import Photo from "./Photo";

/** Main product photo with clickable thumbnails. */
export default function ProductGallery({ images, name }: { images: (number | string)[]; name: string }) {
  const list = [...new Set(images)];
  const [active, setActive] = useState(0);
  return (
    <div className="grid grid-cols-[1fr_5.5rem] gap-3 sm:grid-cols-[1fr_7rem] lg:sticky lg:top-44 lg:self-start">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-cream">
        <Photo key={String(list[active])} id={list[active]} alt={name} priority sizes="(min-width: 1024px) 42vw, 80vw" className="animate-fade" />
      </div>
      <div className="flex flex-col gap-3">
        {list.map((src, i) => (
          <button
            type="button"
            key={String(src)}
            onClick={() => setActive(i)}
            aria-label={`Show photo ${i + 1} of ${name}`}
            aria-pressed={i === active}
            className={`relative aspect-[4/5] overflow-hidden rounded-2xl transition ${
              i === active ? "ring-2 ring-gold ring-offset-2 ring-offset-ivory" : "opacity-75 hover:opacity-100"
            }`}
          >
            <Photo id={src} alt="" sizes="112px" />
          </button>
        ))}
      </div>
    </div>
  );
}
