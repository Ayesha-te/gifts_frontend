import Image from "next/image";
import Link from "next/link";
import { formatPrice, photo, type Gift } from "@/lib/data";

const sizes = "(min-width: 1280px) 22vw, (min-width: 640px) 33vw, 50vw";

/** Product tile. Products with cutout art sit on a flat colour; others show their photo. */
export default function GiftCard({ gift, priority = false }: { gift: Gift; priority?: boolean }) {
  const [front, back] = gift.card ?? [photo(gift.image), photo(gift.image2)];
  const fit = gift.card ? "object-contain p-[11%]" : "object-cover";
  return (
    <article className="group relative">
      <div className="relative aspect-square overflow-hidden rounded-3xl" style={{ backgroundColor: gift.tile ?? "#F1F5F3" }}>
        <Image src={front} alt={gift.name} fill sizes={sizes} priority={priority} className={`${fit} transition duration-300 group-hover:opacity-0`} />
        <Image src={back} alt="" fill sizes={sizes} className={`${fit} scale-95 opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100`} />
      </div>
      <h3 className="heading mt-4 text-xl">
        <Link href={`/gifts/${gift.slug}`} className="after:absolute after:inset-0 after:rounded-3xl group-hover:text-rani">{gift.name}</Link>
      </h3>
      <p className="mt-0.5 line-clamp-2 text-sm text-muted">{gift.short}</p>
      <p className="mt-2 text-sm font-semibold">{formatPrice(gift.price)}</p>
    </article>
  );
}
