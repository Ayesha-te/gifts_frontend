"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { WhatsAppIcon } from "./WhatsAppFab";
import { site, whatsappLink } from "@/lib/site";

const nav = [
  { href: "/gifts", label: "All Gifts" },
  { href: "/customise", label: "Customise" },
  { href: "/occasions/birthday", label: "Birthday" },
  { href: "/gifts?category=flowers", label: "Flowers" },
  { href: "/gifts?category=hampers", label: "Hampers" },
  { href: "/gifts?category=luxury", label: "Luxury" },
  { href: "/gifts?category=personalised", label: "Personalised" },
  { href: "/occasions", label: "Occasions" },
  { href: "/delivery", label: "Delivery" },
  { href: "/about", label: "Our Story" },
];

const announcements = [
  "Same-day delivery in Dubai & Sharjah · Order by 4 pm",
  "Free handwritten card & signature wrapping on every gift",
  "Free delivery in Dubai on orders over AED 250",
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [msg, setMsg] = useState(0);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const t = setInterval(() => setMsg((m) => (m + 1) % announcements.length), 4500);
    return () => {
      window.removeEventListener("scroll", onScroll);
      clearInterval(t);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-plum text-ivory">
        <p key={msg} className="container-x animate-fade py-2.5 text-center text-[0.7rem] tracking-[0.22em] uppercase">
          {announcements[msg]}
        </p>
      </div>
      <div className={`bg-ivory/95 backdrop-blur-md transition-shadow duration-300 ${scrolled ? "shadow-[0_8px_30px_-12px_rgba(58,36,54,0.18)]" : ""}`}>
        <div className={`container-x grid grid-cols-[1fr_auto_1fr] items-center transition-all duration-300 ${scrolled ? "h-[4.5rem]" : "h-24"}`}>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              className="grid h-11 w-11 place-items-center rounded-full border border-plum/15 text-plum lg:hidden"
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-px w-5 bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 top-1.5 h-px w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
                <span className={`absolute left-0 h-px w-5 bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
            <p className="hidden items-center gap-2 text-xs tracking-wide text-muted lg:flex">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21z" />
                <circle cx="12" cy="9.5" r="2.5" />
              </svg>
              Delivering across all 7 Emirates
            </p>
          </div>
          <Link href="/" aria-label={`${site.name} home`}>
            <Logo />
          </Link>
          <div className="flex items-center justify-end gap-3">
            <a href={`tel:+${site.whatsapp}`} className="hidden text-xs tracking-wide text-muted hover:text-plum xl:block">
              {site.phoneDisplay}
            </a>
            <a
              href={whatsappLink("Hello! I'd like help choosing a gift.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order on WhatsApp"
              className="btn btn-primary !gap-2 !px-3 !py-3 sm:!px-5 sm:!py-2.5"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span className="hidden sm:inline">Order now</span>
            </a>
          </div>
        </div>
        <nav aria-label="Main" className="hidden border-t border-plum/8 lg:block">
          <ul className="container-x flex h-12 items-center justify-center gap-9 text-[0.78rem] tracking-[0.14em] text-ink/80 uppercase">
            {nav.map((n) => (
              <li key={n.href}>
                <Link
                  href={n.href}
                  className={`relative py-3 transition hover:text-plum after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-center after:scale-x-0 after:bg-gold after:transition hover:after:scale-x-100 ${pathname === n.href ? "text-plum after:scale-x-100" : ""}`}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div
          id="mobile-nav"
          className={`overflow-hidden bg-ivory transition-[max-height] duration-500 lg:hidden ${open ? "max-h-[40rem] border-t border-plum/10" : "max-h-0"}`}
        >
          <ul className="container-x flex flex-col py-4">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="block border-b border-plum/5 py-3 font-serif text-2xl text-plum">
                  {n.label}
                </Link>
              </li>
            ))}
            <li className="pt-5 text-sm text-muted">{site.phoneDisplay} · {site.hours}</li>
          </ul>
        </div>
      </div>
    </header>
  );
}
