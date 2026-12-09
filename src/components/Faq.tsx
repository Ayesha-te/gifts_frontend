import JsonLd from "./JsonLd";
import { faqs } from "@/lib/data";

export default function Faq({ items = faqs }: { items?: { q: string; a: string }[] }) {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-plum/10 border-y border-plum/10">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
      {items.map((f) => (
        <details key={f.q} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-xl text-plum [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold/40 text-gold transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-4 pr-12 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
