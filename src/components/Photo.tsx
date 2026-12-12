import Image from "next/image";
import { photo } from "@/lib/data";

type Props = {
  id: number | string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

/** Fills its (relatively positioned) parent with a cropped photo. */
export default function Photo({ id, alt, sizes = "(min-width: 1024px) 33vw, 100vw", priority, className = "" }: Props) {
  return (
    <Image
      src={photo(id)}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
