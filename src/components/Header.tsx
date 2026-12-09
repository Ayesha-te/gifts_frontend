"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { site, whatsappLink } from "@/lib/site";

const nav = [
  { href: "/gifts", label: "Shop Gifts" },
  { href: "/occasions/birthday", label: "Birthday" },
  { href: "/occasions", label: "Occasions" },
  { href: "/delivery", label: "Delivery" },
  { href: "/about", label: "Our Story" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-plum text-center text-[0.72rem] tracking-[0.18em] text-ivory/90 uppercase">
        <p className="container-x py-2">Same-day delivery in Dubai &amp; Sharjah · Order by 4 pm</p>
      </div>
      <div
        className={`border-b transition duration-300 ${
          scrolled ? "border-plum/10 bg-ivory/90 shadow-sm backdrop-blur-md" : "border-transparent bg-ivory"
        }`}
      >
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0">
            <Logo />
          </Link>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8 text-sm text-ink/80">
              {nav.map((n) => {
                const active = pathname === n.href || (n.href !== "/" && pathname.startsWith(n.href + "/") && n.href !== "/occasions/birthday");
                return (
                  <li key={n.href}>
                    <Link
                      href={n.href}
                      className={`relative py-2 transition hover:text-plum ${active ? "text-plum" : ""} after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition hover:after:scale-x-100 ${active ? "after:scale-x-100" : ""}`}
                    >
                      {n.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="flex items-center gap-3">
            <a
              href={whatsappLink("Hello Hadiya! I'd like help choosing a gift.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary hidden !px-5 !py-2.5 sm:inline-flex"
            >
              Order on WhatsApp
            </a>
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
          </div>
        </div>
        <div
          id="mobile-nav"
          className={`overflow-hidden border-t border-plum/10 bg-ivory transition-[max-height] duration-500 lg:hidden ${open ? "max-h-[32rem]" : "max-h-0 border-transparent"}`}
        >
          <ul className="container-x flex flex-col py-4">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="block border-b border-plum/5 py-3.5 font-serif text-2xl text-plum">
                  {n.label}
                </Link>
              </li>
            ))}
            <li className="pt-5">
              <a
                href={whatsappLink("Hello Hadiya! I'd like help choosing a gift.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-full"
              >
                Order on WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
