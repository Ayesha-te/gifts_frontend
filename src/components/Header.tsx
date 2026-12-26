"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { WhatsAppIcon } from "./WhatsAppFab";
import { categories, occasions } from "@/lib/data";
import { people } from "@/lib/shop";
import { site, whatsappLink } from "@/lib/site";

const groups = [
  { title: "Who it’s for", links: people.map((p) => ({ href: `/for/${p.slug}`, label: p.name })) },
  { title: "Occasion", links: occasions.map((o) => ({ href: `/occasions/${o.slug}`, label: o.name })) },
  { title: "Product", links: categories.map((c) => ({ href: `/category/${c.slug}`, label: c.name })) },
];

function Search({ id }: { id: string }) {
  return (
    <form action="/gifts" role="search" className="flex h-12 w-full overflow-hidden rounded-md border-2 border-cobalt bg-white focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-aqua">
      <input id={id} name="q" type="search" aria-label="Search gifts" placeholder="Search chai, Eid, doctor, hoodie" className="min-w-0 flex-1 px-4 outline-none placeholder:text-muted" />
      <button aria-label="Search" className="grid w-13 place-items-center bg-cobalt text-white hover:bg-cobalt-dark">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.5 4.5" /></svg>
      </button>
    </form>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  useEffect(() => setOpen(false), [pathname]);
  const on = (href: string) => (pathname === href ? "page" as const : undefined);

  return (
    <>
      <div className="bg-ink text-sm text-white">
        <p className="container-x flex h-9 items-center justify-between gap-4 whitespace-nowrap">
          <span>Delivery all over Pakistan</span>
          <a href={whatsappLink("Assalam o Alaikum! I need help choosing a gift.")} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 font-semibold hover:text-aqua"><WhatsAppIcon className="h-4 w-4" /> {site.phoneDisplay}</a>
        </p>
      </div>
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-white lg:border-0" onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
        <div className="container-x flex h-16 items-center justify-between gap-8 lg:h-20">
          <Link href="/" aria-label={`${site.name} home`}><Logo /></Link>
          <div className="hidden max-w-xl flex-1 lg:block"><Search id="search-top" /></div>
          <Link href="/customise" className="btn btn-primary hidden !py-3 lg:inline-flex">Design your own</Link>
          <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="browse" className="flex h-11 items-center gap-2 rounded-md bg-ice px-4 font-semibold lg:hidden">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true"><path d={open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h10"} /></svg>
            {open ? "Close" : "Browse"}
          </button>
        </div>
        {open && (
          <nav id="browse" aria-label="Browse gifts" className="container-x max-h-[calc(100dvh-8rem)] overflow-y-auto border-t border-ink/10 pt-4 pb-8 lg:hidden">
            <Search id="search-menu" />
            {groups.map((g) => (
              <div key={g.title} className="mt-6">
                <h2 className="heading text-lg">{g.title}</h2>
                <ul className="mt-1 grid grid-cols-2 gap-x-6">
                  {g.links.map((l) => <li key={l.href} className="border-b border-ink/10"><Link href={l.href} className="block py-3 font-medium">{l.label}</Link></li>)}
                </ul>
              </div>
            ))}
            <p className="mt-6 flex gap-6 font-medium underline underline-offset-4"><Link href="/delivery">Delivery</Link><Link href="/contact">Contact</Link><Link href="/faq">Questions</Link></p>
          </nav>
        )}
      </header>
      <nav aria-label="Main" className="hidden border-b border-ink/10 lg:block">
        <ul className="container-x flex items-center justify-between gap-4 pt-1">
          <li><Link href="/gifts" aria-current={on("/gifts")} className="tab-link block">All gifts</Link></li>
          {[...groups[0].links, ...groups[1].links].map((l) => <li key={l.href}><Link href={l.href} aria-current={on(l.href)} className="tab-link block !text-[0.95rem]">{l.label.replace("Weddings & Anniversaries", "Weddings")}</Link></li>)}
        </ul>
      </nav>
    </>
  );
}
