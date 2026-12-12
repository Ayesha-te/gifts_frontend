import type { Metadata } from "next";
import Customiser from "@/components/Customiser";

export const metadata: Metadata = {
  title: "Design Your Own Gift",
  description: "Personalise T-shirts, mugs, caps, keychains, name plates and coasters with your own name, font, colour or artwork.",
  alternates: { canonical: "/customise" },
};

export default function CustomisePage() {
  return (
    <div className="container-x py-12">
      <p className="eyebrow">Made by you</p>
      <h1 className="display mt-4 mb-10 text-5xl">Design your own gift</h1>
      <Customiser />
    </div>
  );
}
