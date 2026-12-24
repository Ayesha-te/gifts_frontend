import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import { cities } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gift Delivery Across Pakistan | Lahore, Karachi, Islamabad & More",
  description:
    "Personalised gifts delivered to Lahore, Karachi, Islamabad, Rawalpindi, Faisalabad, Multan, Peshawar, Quetta and more. See delivery times for your city.",
  alternates: { canonical: "/delivery" },
};

export default function DeliveryPage() {
  return (
    <div className="container-x py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Delivery", href: "/delivery" }]} />
      <header className="mt-8 max-w-2xl">
        <p className="eyebrow">Delivery information</p>
        <h1 className="display mt-4 text-5xl sm:text-6xl">Gift delivery across Pakistan</h1>
        <p className="mt-5 text-lg leading-relaxed text-muted">
          Every gift is printed after you approve the design, then sent by courier. Times below are estimates in working
          days from your approval. We confirm the delivery charge before you pay.
        </p>
      </header>

      <div className="mt-12 overflow-x-auto rounded-[1.75rem] border border-plum/10 bg-white/70">
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="sr-only">Delivery times by city</caption>
          <thead className="bg-cream/70 text-[0.68rem] tracking-[0.2em] text-gold uppercase">
            <tr>
              <th scope="col" className="px-6 py-4 font-medium">City</th>
              <th scope="col" className="px-6 py-4 font-medium">Delivery</th>
              <th scope="col" className="px-6 py-4 font-medium">Areas include</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-plum/5">
            {cities.map((c) => (
              <tr key={c.slug} className="transition hover:bg-cream/40">
                <th scope="row" className="px-6 py-4 font-serif text-lg font-normal text-plum">
                  <Link href={`/delivery/${c.slug}`} className="hover:underline">{c.name}</Link>
                </th>
                <td className="px-6 py-4">{c.days} working days</td>
                <td className="px-6 py-4 text-muted">{c.areas.slice(0, 4).join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-24">
        <h2 className="display text-center text-4xl">Delivery questions</h2>
        <div className="mt-10">
          <Faq />
        </div>
      </section>
    </div>
  );
}
