import Image from "next/image";
import Breadcrumbs from "./Breadcrumbs";
import { shopCut } from "@/lib/shop";

/** Pale blue page header with one gift standing in an arch. */
export default function PageHead({ crumbs, title, text, gift, children }: { crumbs: { name: string; href: string }[]; title: string; text?: string; gift: string; children?: React.ReactNode }) {
  return (
    <div className="bg-ice">
      <div className="container-x grid items-end gap-x-10 md:grid-cols-[1fr_20rem]">
        <div className="self-center py-8 md:py-12">
          <Breadcrumbs items={crumbs} />
          <h1 className="display mt-4 text-4xl sm:text-6xl">{title}</h1>
          {text && <p className="mt-4 max-w-xl text-lg text-muted">{text}</p>}
          {children}
        </div>
        <div className="relative hidden aspect-[0.86] md:mt-8 md:block" aria-hidden="true">
          <div className="arch absolute inset-0 bg-cobalt" />
          <Image src={shopCut(gift)} alt="" fill priority sizes="20rem" className="translate-y-[9%] object-contain p-3" />
        </div>
      </div>
    </div>
  );
}
