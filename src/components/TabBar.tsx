"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "./WhatsAppFab";
import { whatsappLink } from "@/lib/site";

const tabs = [
  { href: "/", label: "Home", icon: "M4 11l8-7 8 7v9h-5v-6H9v6H4z" },
  { href: "/gifts", label: "Shop", icon: "M5 8h14l1 12H4zM8.5 8a3.5 3.5 0 017 0" },
  { href: "/customise", label: "Design", icon: "M4 20l1-5L16 4l4 4L9 19zM13.5 6.5l4 4" },
];

/** App-style bar at the bottom of phone screens. */
export default function TabBar() {
  const path = usePathname();
  const item = "flex flex-col items-center gap-1 pt-2.5 pb-2 text-xs font-semibold";
  return (
    <nav aria-label="Quick links" className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-ink/10 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden">
      {tabs.map((t) => {
        const on = t.href === "/" ? path === "/" : path.startsWith(t.href);
        return (
          <Link key={t.href} href={t.href} aria-current={on ? "page" : undefined} className={`${item} ${on ? "text-cobalt" : "text-muted"}`}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true"><path d={t.icon} /></svg>
            {t.label}
          </Link>
        );
      })}
      <a href={whatsappLink("Assalam o Alaikum! I'd like to order a gift.")} target="_blank" rel="noopener noreferrer" className={`${item} text-[#12813c]`}>
        <WhatsAppIcon className="h-6 w-6" /> WhatsApp
      </a>
    </nav>
  );
}
