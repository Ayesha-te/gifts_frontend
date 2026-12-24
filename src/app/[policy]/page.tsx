import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import { policies, policiesUpdated } from "@/lib/policies";

export const dynamicParams = false;

export function generateStaticParams() {
  return policies.map((p) => ({ policy: p.slug }));
}

type Props = { params: Promise<{ policy: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { policy } = await params;
  const p = policies.find((x) => x.slug === policy);
  if (!p) return {};
  return { title: p.title, description: p.description, alternates: { canonical: `/${p.slug}` } };
}

export default async function PolicyPage({ params }: Props) {
  const { policy } = await params;
  const p = policies.find((x) => x.slug === policy);
  if (!p) notFound();
  return (
    <div className="container-x py-12 md:py-16">
      <Breadcrumbs items={[{ name: p.title, href: `/${p.slug}` }]} />
      <article className="mt-8 max-w-3xl">
        <h1 className="display text-5xl sm:text-6xl">{p.title}</h1>
        <p className="mt-4 text-sm text-muted">Last updated {policiesUpdated}</p>
        <p className="mt-6 text-lg leading-relaxed text-muted">{p.intro}</p>
        {p.sections.map((s) => (
          <section key={s.heading} className="mt-10">
            <h2 className="font-serif text-2xl text-plum">{s.heading}</h2>
            {s.body.map((t) => (
              <p key={t} className="mt-3 leading-relaxed text-muted">{t}</p>
            ))}
          </section>
        ))}
      </article>
    </div>
  );
}
