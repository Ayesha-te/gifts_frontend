import Image from "next/image";
import Link from "next/link";
import { shopImage, type ReadyGift } from "@/lib/shop";

export default function ShopCard({ gift, priority = false }: { gift: ReadyGift; priority?: boolean }) {
  return (
    <article className="group relative">
      <div className="relative aspect-square overflow-hidden rounded-2xl" style={{ backgroundColor: gift.tile }}>
        <Image src={shopImage(gift)} alt={`${gift.title}${gift.name ? ` with the name ${gift.name}` : ""}`} fill priority={priority} sizes="(min-width: 1024px) 24vw, 48vw" className="object-cover transition duration-300 group-hover:scale-[1.04]" />
      </div>
      <h3 className="heading mt-3 text-lg leading-tight">
        <Link href={`/gifts/${gift.slug}`} className="after:absolute after:inset-0 group-hover:text-rani">{gift.title}</Link>
      </h3>
      <p className="mt-1 text-sm text-muted">{gift.blurb}</p>
    </article>
  );
}

export const shopGrid = "grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4";
