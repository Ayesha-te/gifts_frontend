import JsonLd from "./JsonLd";
import { faqs } from "@/lib/data";

export default function Faq({ items = faqs, schema = false }: { items?: { q: string; a: string }[]; schema?: boolean }) {
  return (
    <div className="mx-auto w-full max-w-3xl divide-y divide-ink/10 border-y border-ink/10">
      {schema && <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: items.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />}
      {items.map((f) => (
        <details key={f.q} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 heading text-xl text-ink [&::-webkit-details-marker]:hidden">
            {f.q}
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-rani/40 text-rani transition group-open:rotate-45">
              +
            </span>
          </summary>
          <p className="mt-4 pr-12 leading-relaxed text-muted">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
