import Link from "next/link";
import Logo from "./Logo";
import { categories, cities, occasions } from "@/lib/data";
import { people } from "@/lib/shop";
import { policies } from "@/lib/policies";
import { site, whatsappLink } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-cobalt pb-20 text-white/85 lg:pb-0">
      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-12 py-16 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1fr_1fr]">
        <div className="col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-5 max-w-xs">Naam wale gifts, printed to order and delivered all over Pakistan.</p>
          <a className="heading mt-6 block text-2xl text-aqua hover:text-white" href={whatsappLink("Assalam o Alaikum!")} target="_blank" rel="noopener noreferrer">{site.phoneDisplay}</a>
          {site.email && <a className="mt-1 block hover:text-white" href={`mailto:${site.email}`}>{site.email}</a>}
          <p className="mt-1 text-sm">{site.hours}</p>
        </div>
        <FooterCol title="Who it’s for" links={people.map((p) => ({ href: `/for/${p.slug}`, label: p.name }))} />
        <FooterCol title="Products" links={[...categories.map((c) => ({ href: `/category/${c.slug}`, label: c.name })), { href: "/customise", label: "Design your own" }]} />
        <FooterCol title="Occasions" links={occasions.map((o) => ({ href: `/occasions/${o.slug}`, label: o.name }))} />
        <FooterCol title="Delivery" links={cities.map((c) => ({ href: `/delivery/${c.slug}`, label: c.name }))} />
        <FooterCol
          title="Help"
          links={[
            { href: "/about", label: "Our story" },
            { href: "/contact", label: "Contact" },
            { href: "/faq", label: "FAQ" },
            { href: "/guides", label: "Gift ideas" },
            ...policies.map((p) => ({ href: `/${p.slug}`, label: p.title })),
          ]}
        />
      </div>
      <p className="container-x border-t border-white/25 py-6 text-sm">© {new Date().getFullYear()} {site.legalName}, Pakistan</p>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="heading text-lg text-white">{title}</h2>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l.href}><Link href={l.href} className="hover:text-white hover:underline">{l.label}</Link></li>
        ))}
      </ul>
    </div>
  );
}
