import Link from "next/link";
import Logo from "./Logo";
import { categories, cities, occasions } from "@/lib/data";
import { site, whatsappLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-24 bg-plum text-ivory/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/65">
            A Dubai gift boutique made with love. Every present is chosen, wrapped and sent by hand, with
            delivery to every Emirate.
          </p>
          <p lang="ar" className="mt-4 font-arabic text-xl text-gold-light">
            هدية من القلب
          </p>
          <div className="mt-6 space-y-1 text-sm">
            <a className="block hover:text-white" href={whatsappLink("Hello Hadiya!")} target="_blank" rel="noopener noreferrer">
              WhatsApp {site.phoneDisplay}
            </a>
            <a className="block hover:text-white" href={`mailto:${site.email}`}>
              {site.email}
            </a>
            <p className="text-ivory/50">{site.hours}</p>
          </div>
        </div>
        <FooterCol title="Shop" links={categories.map((c) => ({ href: `/gifts?category=${c.slug}`, label: c.name }))} />
        <FooterCol title="Occasions" links={occasions.map((o) => ({ href: `/occasions/${o.slug}`, label: o.name }))} />
        <FooterCol
          title="We deliver to"
          links={cities.map((c) => ({ href: `/delivery/${c.slug}`, label: `Gifts in ${c.name}` }))}
        />
      </div>
      <div className="border-t border-ivory/10">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-ivory/45 sm:flex-row">
          <p>© {new Date().getFullYear()} {site.legalName}. Made in Dubai.</p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-white">Our Story</Link>
            <Link href="/delivery" className="hover:text-white">Delivery</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow !text-gold-light">{title}</h2>
      <ul className="mt-5 space-y-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
