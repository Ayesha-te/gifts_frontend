import Link from "next/link";
import GiftArt from "./GiftArt";
import { formatPrice, type Gift } from "@/lib/data";

export default function GiftCard({ gift, priority = false }: { gift: Gift; priority?: boolean }) {
  return (
    <article className="group relative">
      <Link href={`/gifts/${gift.slug}`} className="block" prefetch={priority ? true : undefined}>
        <div className="relative overflow-hidden rounded-[1.75rem]">
          <GiftArt
            kind={gift.art}
            palette={gift.palette}
            title={gift.name}
            className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-[1.04]"
          />
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            {gift.badge && (
              <span className="rounded-full bg-white/85 px-3 py-1 text-[0.65rem] font-medium tracking-[0.18em] text-plum uppercase backdrop-blur">
                {gift.badge}
              </span>
            )}
            {gift.sameDay && (
              <span className="rounded-full bg-plum/85 px-3 py-1 text-[0.65rem] font-medium tracking-[0.18em] text-ivory uppercase backdrop-blur">
                Same day
              </span>
            )}
          </div>
          <span className="absolute right-4 bottom-4 translate-y-3 rounded-full bg-white px-4 py-2 text-xs font-medium text-plum opacity-0 shadow-md transition duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            View gift →
          </span>
        </div>
        <div className="mt-4 flex items-start justify-between gap-4 px-1">
          <div>
            <h3 className="font-serif text-xl leading-snug text-plum">{gift.name}</h3>
            <p className="mt-1 text-sm text-muted">{gift.short}</p>
          </div>
          <p className="shrink-0 pt-1 text-sm font-medium text-ink">{formatPrice(gift.price)}</p>
        </div>
      </Link>
    </article>
  );
}
