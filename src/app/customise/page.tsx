import type { Metadata } from "next";
import Customiser from "@/components/Customiser";

export const metadata: Metadata = {
  title: "Design Your Own Custom Gift Online in Pakistan",
  description: "Personalise T-shirts, mugs, caps, keychains, name plates and coasters with your own name, font, colour or artwork.",
  alternates: { canonical: "/customise" },
};

export default function CustomisePage() {
  return (
    <div className="container-x py-12">
      <h1 className="display mb-8 text-5xl">Design your own gift</h1>
      <Customiser />
    </div>
  );
}
