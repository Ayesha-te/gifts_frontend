import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers about ordering, designing, paying for and receiving personalised gifts from NaamCraft in Pakistan.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <div className="container-x py-12 md:py-16">
      <Breadcrumbs items={[{ name: "FAQ", href: "/faq" }]} />
      <h1 className="display mt-8 mb-12 text-center text-4xl sm:text-5xl">Frequently asked questions</h1>
      <Faq schema />
    </div>
  );
}
