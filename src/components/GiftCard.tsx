import Image from "next/image";
import Link from "next/link";
import { WhatsAppIcon } from "./WhatsAppFab";
import { formatPrice, photo, type Gift } from "@/lib/data";
import { whatsappLink } from "@/lib/site";

const sizes = "(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw";

export default function GiftCard({ gift, priority = false }: { gift: Gift; priority?: boolean }) {
  return (
    <article className="group relative">
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-cream">
        <Link href={`/gifts/${gift.slug}`} aria-label={gift.name} className="absolute inset-0 z-10" />
        <Image
          src={photo(gift.image)}
          alt={gift.name}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition duration-[1.2s] ease-out group-hover:scale-105"
        />
        <Image
          src={photo(gift.image2)}
          alt=""
          fill
          sizes={sizes}
          className="object-cover opacity-0 transition duration-700 group-hover:opacity-100"
        />
        <div className="pointer-events-none absolute top-3 left-3 z-20 flex flex-wrap gap-1.5">
          {gift.badge && (
            <span className="rounded-full bg-white/90 px-3 py-1 text-[0.6rem] font-medium tracking-[0.18em] text-plum uppercase backdrop-blur">
              {gift.badge}
            </span>
          )}
          {gift.sameDay && (
            <span className="rounded-full bg-plum/85 px-3 py-1 text-[0.6rem] font-medium tracking-[0.18em] text-ivory uppercase backdrop-blur">
              Same day
            </span>
          )}
        </div>
        <a
          href={whatsappLink(`Hello Hadiya! I'd like to order the "${gift.name}" (${formatPrice(gift.price)}).`)}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-x-3 bottom-3 z-20 flex translate-y-2 items-center justify-center gap-2 rounded-full bg-white/95 py-3 text-xs font-medium tracking-[0.14em] text-plum uppercase opacity-0 shadow-lg backdrop-blur transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-plum hover:text-ivory focus:translate-y-0 focus:opacity-100"
        >
          <WhatsAppIcon className="h-4 w-4" /> Quick order
        </a>
      </div>
      <div className="mt-4 px-0.5">
        <h3 className="font-serif text-[1.3rem] leading-snug text-plum">
          <Link href={`/gifts/${gift.slug}`} className="hover:text-rosewood">{gift.name}</Link>
        </h3>
        <p className="mt-1 line-clamp-1 text-sm text-muted">{gift.short}</p>
        <p className="mt-2 text-sm font-medium tracking-wide text-ink">{formatPrice(gift.price)}</p>
      </div>
    </article>
  );
}
