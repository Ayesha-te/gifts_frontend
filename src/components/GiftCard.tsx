import Image from "next/image";
import Link from "next/link";
import { photo, type Gift } from "@/lib/data";

/** A blank product to design from scratch. */
export default function GiftCard({ gift }: { gift: Gift }) {
  return (
    <article className="group relative">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-mist">
        <Image src={photo(gift.image)} alt={gift.name} fill sizes="(min-width: 1024px) 18vw, 48vw" className="object-cover transition duration-300 group-hover:scale-[1.04]" />
      </div>
      <h3 className="heading mt-3 text-lg leading-tight"><Link href={`/gifts/${gift.slug}`} className="after:absolute after:inset-0 group-hover:text-rani">{gift.name}</Link></h3>
      {gift.price > 0 && <p className="mt-0.5 text-sm font-semibold">Rs {gift.price.toLocaleString("en-US")}</p>}
    </article>
  );
}
