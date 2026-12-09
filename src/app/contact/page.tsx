import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { WhatsAppIcon } from "@/components/WhatsAppFab";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Hadiya | Order Gifts on WhatsApp in Dubai",
  description:
    "Order a gift or ask for a personal recommendation. Message Hadiya on WhatsApp, call or email. Open every day for gift delivery across Dubai, Sharjah and the UAE.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const cards = [
    { label: "WhatsApp", value: site.phoneDisplay, href: whatsappLink("Hello Hadiya!"), note: "Fastest – we reply in minutes" },
    { label: "Call", value: site.phoneDisplay, href: `tel:+${site.whatsapp}`, note: site.hours },
    { label: "Email", value: site.email, href: `mailto:${site.email}`, note: "Corporate & bulk gifting" },
  ];
  return (
    <div className="container-x py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Contact", href: "/contact" }]} />
      <header className="mx-auto mt-10 max-w-2xl text-center">
        <p className="eyebrow">Say hello</p>
        <h1 className="display mt-4 text-5xl sm:text-6xl">We’d love to help you give</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Tell us who the gift is for, your budget and the delivery date. We’ll suggest a few ideas and take care of
          everything else.
        </p>
        <a href={whatsappLink("Hello Hadiya! I need help with a gift.")} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-8">
          <WhatsAppIcon /> Start a WhatsApp chat
        </a>
      </header>
      <div className="mx-auto mt-16 grid max-w-5xl gap-6 md:grid-cols-3">
        {cards.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target={c.label === "WhatsApp" ? "_blank" : undefined}
            rel={c.label === "WhatsApp" ? "noopener noreferrer" : undefined}
            className="card-lift rounded-[1.75rem] border border-plum/10 bg-white/70 p-8 text-center"
          >
            <p className="eyebrow">{c.label}</p>
            <p className="mt-4 font-serif text-2xl break-words text-plum">{c.value}</p>
            <p className="mt-2 text-sm text-muted">{c.note}</p>
          </a>
        ))}
      </div>
      <p className="mt-16 text-center text-sm text-muted">Studio in {site.address.locality}, United Arab Emirates · Delivery to all seven Emirates</p>
    </div>
  );
}
