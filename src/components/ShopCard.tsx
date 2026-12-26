import Image from "next/image";
import Link from "next/link";
import { shopCut, type ReadyGift } from "@/lib/shop";

/** Product tile. `feature` makes the large blue one that leads a grid. */
export default function ShopCard({ gift, priority = false, feature = false }: { gift: ReadyGift; priority?: boolean; feature?: boolean }) {
  return (
    <article className={`group relative flex flex-col ${feature ? "col-span-2 row-span-2" : ""}`}>
      <div className={`relative overflow-hidden rounded-lg transition-colors duration-300 ${feature ? "aspect-square bg-cobalt lg:aspect-auto lg:flex-1" : "aspect-square bg-ice group-hover:bg-cobalt"}`}>
        <Image src={shopCut(gift.slug)} alt={`${gift.title}${gift.name ? ` with the name ${gift.name}` : ""}`} fill priority={priority} sizes={feature ? "(min-width: 1024px) 45vw, 95vw" : "(min-width: 1024px) 24vw, 48vw"} className="object-contain" />
      </div>
      <h3 className={`heading mt-3 leading-tight ${feature ? "text-2xl" : "text-[1.05rem]"}`}>
        <Link href={`/gifts/${gift.slug}`} className="decoration-2 underline-offset-4 after:absolute after:inset-0 group-hover:underline">{gift.title}</Link>
      </h3>
      <p className={`mt-1 text-muted ${feature ? "" : "text-sm"}`}>{gift.blurb}</p>
    </article>
  );
}

export const shopGrid = "grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4";
