"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { WhatsAppIcon } from "./WhatsAppFab";
import { site, whatsappLink } from "@/lib/site";

const nav = [
  { href: "/gifts", label: "Shop" },
  { href: "/customise", label: "Design your own" },
  { href: "/occasions", label: "Occasions" },
  { href: "/delivery", label: "Delivery" },
  { href: "/guides", label: "Gift ideas" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  const active = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white">
      <div className="container-x flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name} home`}><Logo /></Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} aria-current={active(n.href) ? "page" : undefined} className={`block rounded-full px-4 py-2 font-medium transition hover:bg-mist ${active(n.href) ? "bg-mist text-rani" : ""}`}>
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a href={whatsappLink("Hello! I'd like help choosing a gift.")} target="_blank" rel="noopener noreferrer" aria-label={`WhatsApp ${site.phoneDisplay}`} className="btn btn-primary !px-4 !py-2.5 !text-sm sm:!px-5">
            <WhatsAppIcon className="h-4 w-4" />
            <span className="hidden sm:inline">{site.phoneDisplay}</span>
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} className="grid h-11 w-11 place-items-center rounded-full bg-mist lg:hidden">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"} />
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="border-t border-ink/10 lg:hidden">
          <ul className="container-x py-4">
            {nav.map((n) => (
              <li key={n.href}><Link href={n.href} className="heading block py-2.5 text-2xl">{n.label}</Link></li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
