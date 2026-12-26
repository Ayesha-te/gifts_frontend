import Image from "next/image";
import { shapes, type ReadyGift } from "@/lib/shop";

/** Live product preview: blank product, print, and the name underneath it. */
export default function Mockup({ gift, name, priority = false, sizes = "50vw" }: { gift: Pick<ReadyGift, "product" | "blank" | "print">; name: string; priority?: boolean; sizes?: string }) {
  const { ratio, box } = shapes[gift.product];
  const text = name.trim();
  return (
    <div className="relative w-full" style={{ aspectRatio: ratio }}>
      <Image src={`/cut/${gift.blank}.webp`} alt="" fill priority={priority} sizes={sizes} className="object-contain drop-shadow-[0_14px_16px_rgba(20,30,40,0.2)]" />
      <div className="absolute z-10 flex flex-col items-center justify-center" style={{ left: `${box[0]}%`, top: `${box[1]}%`, width: `${box[2]}%`, height: `${box[3]}%`, containerType: "size" }}>
        <span className="relative block w-full" style={{ height: text ? "76cqh" : "100cqh" }}>
          <Image src={`/prints/${gift.print}.webp`} alt="" fill priority={priority} sizes={sizes} className="object-contain" />
        </span>
        {text && (
          <span dir="auto" className={`font-print font-extrabold tracking-tight whitespace-nowrap ${gift.print.endsWith("-dark") ? "text-white" : "text-[#d11561]"}`} style={{ fontSize: `min(21cqh, ${170 / text.length}cqw)`, lineHeight: 1.15, marginTop: "2cqh" }}>{text}</span>
        )}
      </div>
    </div>
  );
}
