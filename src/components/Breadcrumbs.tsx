import Link from "next/link";
import JsonLd from "./JsonLd";
import { absoluteUrl } from "@/lib/site";

export default function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-muted">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: b.name,
            item: absoluteUrl(b.href),
          })),
        }}
      />
      <ol className="flex flex-wrap items-center gap-2">
        {all.map((b, i) => (
          <li key={b.href} className="flex items-center gap-2">
            {i > 0 && <span className="text-cobalt">/</span>}
            {i === all.length - 1 ? (
              <span aria-current="page" className="text-ink">{b.name}</span>
            ) : (
              <Link href={b.href} className="hover:text-ink">{b.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
