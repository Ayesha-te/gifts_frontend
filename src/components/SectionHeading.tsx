export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "center",
  as: Tag = "h2",
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  align?: "center" | "left";
  as?: "h1" | "h2";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <Tag className="display mt-4 text-4xl sm:text-5xl">{title}</Tag>
      {intro && <p className="mt-5 text-base leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}
