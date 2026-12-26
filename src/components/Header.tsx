"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { WhatsAppIcon } from "./WhatsAppFab";
import { categories, occasions } from "@/lib/data";
import { people } from "@/lib/shop";
import { site, whatsappLink } from "@/lib/site";

const menus = [
  { label: "Who it’s for", links: people.map((p) => ({ href: `/for/${p.slug}`, label: p.name })) },
  { label: "Occasion", links: occasions.map((o) => ({ href: `/occasions/${o.slug}`, label: o.name })) },
  { label: "Product", links: categories.map((c) => ({ href: `/category/${c.slug}`, label: c.name })) },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState("");
  const pathname = usePathname();
  useEffect(() => { setOpen(false); setMenu(""); }, [pathname]);
  const top = "flex items-center gap-1.5 rounded-full px-4 py-2 font-medium transition hover:bg-mist";

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-white" onKeyDown={(e) => { if (e.key === "Escape") { setMenu(""); setOpen(false); } }}>
      <div className="container-x flex h-18 items-center justify-between gap-4">
        <Link href="/" aria-label={`${site.name} home`}><Logo /></Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center">
            <li><Link href="/gifts" className={top}>All gifts</Link></li>
            {menus.map((m) => (
              <li key={m.label} className="relative" onMouseEnter={() => setMenu(m.label)} onMouseLeave={() => setMenu("")}>
                <button type="button" aria-expanded={menu === m.label} onClick={() => setMenu(m.label)} className={top}>
                  {m.label}
                  <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M2.5 4.5L6 8l3.5-3.5" /></svg>
                </button>
                {menu === m.label && (
                  <div className="absolute top-full left-0 pt-2">
                    <ul className="w-60 rounded-2xl border border-ink/10 bg-white p-2 shadow-xl shadow-ink/10">
                      {m.links.map((l) => <li key={l.href}><Link href={l.href} className="block rounded-xl px-4 py-2.5 font-medium hover:bg-mist">{l.label}</Link></li>)}
                    </ul>
                  </div>
                )}
              </li>
            ))}
            <li><Link href="/customise" className={`${top} text-rani`}>Design your own</Link></li>
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/gifts" aria-label="Search gifts" className="grid h-11 w-11 place-items-center rounded-full bg-mist hover:bg-mint">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
          </Link>
          <a href={whatsappLink("Assalam o Alaikum! I need help choosing a gift.")} target="_blank" rel="noopener noreferrer" className="btn btn-primary hidden !px-5 !py-2.5 !text-sm sm:inline-flex">
            <WhatsAppIcon className="h-4 w-4" /> {site.phoneDisplay}
          </a>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} className="grid h-11 w-11 place-items-center rounded-full bg-mist lg:hidden">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d={open ? "M6 6l12 12M18 6L6 18" : "M4 8h16M4 16h16"} /></svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="container-x max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-ink/10 py-5 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            <Link href="/gifts" className="btn btn-primary !px-3">All gifts</Link>
            <Link href="/customise" className="btn btn-ghost !px-3">Design your own</Link>
          </div>
          {menus.map((m) => (
            <div key={m.label} className="mt-6">
              <h2 className="heading text-lg">{m.label}</h2>
              <ul className="mt-2 grid grid-cols-2 gap-2">
                {m.links.map((l) => <li key={l.href}><Link href={l.href} className="flex h-full items-center rounded-xl bg-mist px-4 py-3 font-medium">{l.label}</Link></li>)}
              </ul>
            </div>
          ))}
          <p className="mt-6"><Link href="/delivery" className="font-medium underline underline-offset-4">Delivery</Link> <Link href="/contact" className="ml-5 font-medium underline underline-offset-4">Contact</Link> <Link href="/faq" className="ml-5 font-medium underline underline-offset-4">Questions</Link></p>
        </nav>
      )}
    </header>
  );
}
