"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { whatsappLink } from "@/lib/site";

const API = (
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://gift.stride-events.net"
    : "http://localhost:4000")
).replace(/\/$/, "");

type Area = { x: number; y: number; w: number; h: number };
type Product = { id: string; name: string; price: number; sizes: string[]; colors: string[]; area: Area; template: string | null; photo: string | null };
type Design = { id: string; theme: string; text: string; color: string; motif: string | null; image: string | null };
type Font = { id: string; family: string; file: string | null };
type Catalog = { products: Product[]; designs: Design[]; fonts: Font[]; motifs: Record<string, string> };

// Seasonal themes taken off the website (the backend also switches them off).
const HIDDEN_THEMES = ["christmas"];
const DEFAULT_THEME = "new_year";

const svgUrl = (svg: string) => "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
const cache = new Map<string, Promise<HTMLImageElement>>();
function loadImage(src: string) {
  if (!cache.has(src)) {
    cache.set(src, new Promise((ok, fail) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => ok(img);
      img.onerror = () => { cache.delete(src); fail(new Error("Image did not load")); };
      img.src = src;
    }));
  }
  return cache.get(src)!;
}

// Artwork on top, text below; side by side when the print area is wide.
function drawPrint(ctx: CanvasRenderingContext2D, a: Area, art: HTMLImageElement | null, text: string, font: string, color: string, scale: number, lift: number) {
  const wide = a.w / a.h > 1.6;
  const box = art && text ? (wide ? { w: a.w * 0.4, h: a.h } : { w: a.w, h: a.h * 0.7 }) : { w: a.w, h: a.h };
  ctx.save();
  ctx.translate(a.x + a.w / 2, a.y + a.h / 2 + lift);
  ctx.scale(scale, scale);
  if (art) {
    const k = Math.min(box.w / art.width, box.h / art.height);
    const w = art.width * k, h = art.height * k;
    const cx = text && wide ? -a.w / 2 + box.w / 2 : 0;
    const cy = text && !wide ? -a.h / 2 + box.h / 2 : 0;
    ctx.drawImage(art, cx - w / 2, cy - h / 2, w, h);
  }
  if (text) {
    const maxW = art && wide ? a.w * 0.56 : a.w;
    let size = art && !wide ? a.h * 0.2 : a.h * 0.4;
    ctx.font = `${size}px "${font}"`;
    size = Math.min(size, (size * maxW) / ctx.measureText(text).width);
    ctx.font = `${size}px "${font}"`;
    ctx.fillStyle = color;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, art && wide ? a.w / 2 - maxW / 2 : 0, art && !wide ? a.h * 0.35 : 0, maxW);
  }
  ctx.restore();
}

export default function Customiser() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [data, setData] = useState<Catalog | null>(null);
  const [error, setError] = useState("");
  const [productId, setProductId] = useState("");
  const [color, setColor] = useState("");
  const [size, setSize] = useState("");
  const [theme, setTheme] = useState(DEFAULT_THEME);
  const [designId, setDesignId] = useState("");
  const [text, setText] = useState("Your Name");
  const [fontId, setFontId] = useState("");
  const [textColor, setTextColor] = useState("#c8102e");
  const [upload, setUpload] = useState("");
  const [scale, setScale] = useState(1);
  const [lift, setLift] = useState(0);
  const [note, setNote] = useState("");
  const [qty, setQty] = useState(1);
  const [customer, setCustomer] = useState({ name: "", phone: "", address: "" });
  const [sending, setSending] = useState(false);
  const [orderId, setOrderId] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    fetch(`${API}/api/catalog`)
      .then((r) => r.json())
      .then((c: Catalog) => {
        for (const f of c.fonts) {
          if (f.file) {
            new FontFace(f.family, `url(${API}/files/${f.file})`).load().then((face) => document.fonts.add(face)).catch(() => {});
          } else {
            const link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(f.family)}&display=swap`;
            document.head.appendChild(link);
          }
        }
        c.designs = c.designs.filter((d) => !HIDDEN_THEMES.includes(d.theme));
        setData(c);
        const query = new URLSearchParams(window.location.search);
        const asked = query.get("theme");
        const wanted = c.designs.some((d) => d.theme === asked) ? asked! : DEFAULT_THEME;
        setProductId(c.products.find((p) => p.id === query.get("product"))?.id ?? c.products[0]?.id ?? "");
        setFontId(c.fonts[0]?.id ?? "");
        chooseTheme(wanted, c.designs);
        const name = query.get("name")?.slice(0, 30);
        if (name) setText(name);
      })
      .catch(() => setError("The design studio is not available right now."));
  }, []);

  // Switching theme also switches the print, so every product shows the chosen theme's design.
  function chooseTheme(next: string, designs = data?.designs ?? []) {
    const first = designs.find((d) => d.theme === next);
    setTheme(next);
    setUpload("");
    setDesignId(first?.id ?? "");
    if (first) { setText(first.text); setTextColor(first.color); }
  }

  const product = data?.products.find((p) => p.id === productId);
  const design = data?.designs.find((d) => d.id === designId);
  const font = data?.fonts.find((f) => f.id === fontId);
  const shade = product?.colors.includes(color) ? color : product?.colors[0] ?? "#ffffff";
  const chosenSize = product?.sizes.includes(size) ? size : product?.sizes[0] ?? "";

  const artSrc = () => upload || (design?.image ? `${API}/files/${design.image}` : design?.motif ? svgUrl(data!.motifs[design.motif]) : "");

  useEffect(() => {
    if (!product || !font) return;
    let stale = false;
    setReady(false);
    (async () => {
      const source = product.photo ? `${API}/files/${product.photo}` : svgUrl(product.template!.replaceAll("COLOR", shade));
      const src = artSrc();
      const [base, art] = await Promise.all([loadImage(source), src ? loadImage(src) : null]);
      // The stylesheet for a Google Font may still be on its way.
      await document.fonts.load(`40px "${font.family}"`, text).catch(() => {});
      if (stale || !canvas.current) return;
      const ctx = canvas.current.getContext("2d")!;
      ctx.clearRect(0, 0, 1000, 1000);
      ctx.drawImage(base, 0, 0, 1000, 1000);
      if (product.photo) {
        // Tint a white product photo, keeping its shadows and transparent background.
        ctx.globalCompositeOperation = "multiply";
        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, 1000, 1000);
        ctx.globalCompositeOperation = "destination-in";
        ctx.drawImage(base, 0, 0, 1000, 1000);
        ctx.globalCompositeOperation = "source-over";
      }
      drawPrint(ctx, product.area, art, text, font.family, textColor, scale, lift);
      setError("");
      setReady(true);
    })().catch(() => !stale && setError("The preview could not be drawn."));
    return () => { stale = true; };
  }, [data, product, design, font, shade, text, textColor, upload, scale, lift]);

  function pickFile(file?: File) {
    if (!file) return;
    if (!["image/png", "image/jpeg"].includes(file.type) || file.size > 5e6) return setError("Please choose a PNG or JPG under 5 MB.");
    const reader = new FileReader();
    reader.onload = () => { setError(""); setUpload(reader.result as string); };
    reader.readAsDataURL(file);
  }

  async function order(e: React.FormEvent) {
    e.preventDefault();
    if (!product || !font || !canvas.current) return;
    setSending(true);
    setError("");
    try {
      // Print file: the design only, transparent, at high resolution.
      const k = 3000 / Math.max(product.area.w, product.area.h);
      const out = document.createElement("canvas");
      out.width = Math.round(product.area.w * k);
      out.height = Math.round(product.area.h * k);
      const ctx = out.getContext("2d")!;
      ctx.scale(k, k);
      const src = artSrc();
      drawPrint(ctx, { ...product.area, x: 0, y: 0 }, src ? await loadImage(src) : null, text, font.family, textColor, scale, lift);
      const res = await fetch(`${API}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, color: shade, size: chosenSize, fontId, designId: upload ? null : designId,
          text, textColor, note, qty, customer, upload: upload || null, preview: canvas.current.toDataURL("image/png"), print: out.toDataURL("image/png") }),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error);
      setOrderId(result.id);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Your order was not sent.");
    } finally {
      setSending(false);
    }
  }

  if (!data) return <p className="text-muted">{error || "Loading the design studio…"}</p>;

  const field = "w-full rounded-xl border border-ink/15 bg-white px-4 py-2.5 text-ink";
  const chip = (on: boolean) => `rounded-full border px-4 py-1.5 text-sm ${on ? "border-ink bg-ink text-white" : "border-ink/15 text-ink"}`;
  const themes = [...new Set(data.designs.map((d) => d.theme))];

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <canvas ref={canvas} width={1000} height={1000} className="w-full rounded-3xl bg-mist" aria-label="Preview of your design" />
        <p className="mt-2 text-center text-xs text-muted">Preview only. Printed colours may differ slightly.</p>
      </div>

      <form onSubmit={order} className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {data.products.map((p) => (
            <button type="button" key={p.id} className={chip(p.id === productId)} onClick={() => setProductId(p.id)}>{p.name}</button>
          ))}
        </div>

        {product && product.colors.length > 1 && <div className="flex flex-wrap gap-2" role="group" aria-label="Product colour">
          {product.colors.map((c) => (
            <button type="button" key={c} aria-label={`Colour ${c}`} aria-pressed={c === shade} onClick={() => setColor(c)}
              style={{ background: c }} className={`h-9 w-9 rounded-full border border-ink/20 ${c === shade ? "ring-2 ring-rani ring-offset-2" : ""}`} />
          ))}
        </div>}

        <div className="flex gap-3">
          <label className="flex-1 text-sm">Size
            <select className={field} value={chosenSize} onChange={(e) => setSize(e.target.value)}>
              {product?.sizes.map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className="w-28 text-sm">Quantity
            <input className={field} type="number" min={1} max={100} value={qty} onChange={(e) => setQty(Number(e.target.value))} />
          </label>
        </div>

        <label className="block text-sm">Theme
          <select className={`${field} capitalize`} value={theme} onChange={(e) => chooseTheme(e.target.value)}>
            {themes.map((t) => <option key={t} value={t}>{t.replaceAll("_", " ")}</option>)}
          </select>
        </label>
        <div className="flex flex-wrap items-start gap-2">
          <button type="button" className={chip(!designId && !upload)} onClick={() => { setDesignId(""); setUpload(""); }}>Text only</button>
          {data.designs.filter((d) => d.theme === theme).map((d) => (
            <button type="button" key={d.id} aria-pressed={d.id === designId && !upload} title={d.text}
              className={`w-24 rounded-2xl border-2 bg-white p-2 text-xs font-medium ${d.id === designId && !upload ? "border-rani" : "border-ink/10 hover:border-ink/40"}`}
              onClick={() => { setDesignId(d.id); setUpload(""); setText(d.text); setTextColor(d.color); }}>
              {(d.image || d.motif) && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={d.image ? `${API}/files/${d.image}` : svgUrl(data.motifs[d.motif!])} alt="" className="mx-auto h-14 w-14 object-contain" />
              )}
              <span className="mt-1 block truncate">{d.text || "Design"}</span>
            </button>
          ))}
        </div>

        <label className="block text-sm">Or upload your own print (PNG or JPG, up to 5 MB)
          <input className={field} type="file" accept="image/png,image/jpeg" onChange={(e) => pickFile(e.target.files?.[0])} />
        </label>

        <label className="block text-sm">Name or message
          <input className={field} maxLength={30} value={text} onChange={(e) => setText(e.target.value)} />
        </label>
        <div className="flex flex-wrap gap-2">
          {data.fonts.map((f) => (
            <button type="button" key={f.id} className={chip(f.id === fontId)} style={{ fontFamily: `"${f.family}"` }} onClick={() => setFontId(f.id)}>{f.family}</button>
          ))}
        </div>
        <div className="grid grid-cols-3 gap-3 text-sm">
          <label>Text colour<input type="color" className="block h-10 w-full" value={textColor} onChange={(e) => setTextColor(e.target.value)} /></label>
          <label>Print size<input type="range" className="w-full" min={0.5} max={1.2} step={0.05} value={scale} onChange={(e) => setScale(Number(e.target.value))} /></label>
          <label>Up / down<input type="range" className="w-full" min={-120} max={120} step={5} value={lift} onChange={(e) => setLift(Number(e.target.value))} /></label>
        </div>

        <label className="block text-sm">Notes for us
          <textarea className={field} rows={3} maxLength={600} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Anything you would like us to change or add?" />
        </label>

        <fieldset className="space-y-3">
          <input required className={field} placeholder="Your name" aria-label="Your name" value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} />
          <input required className={field} type="tel" placeholder="Phone / WhatsApp number" aria-label="Phone" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} />
          <input className={field} placeholder="Delivery address" aria-label="Delivery address" value={customer.address} onChange={(e) => setCustomer({ ...customer, address: e.target.value })} />
        </fieldset>

        <p className="heading text-2xl text-ink">{product?.price ? `Rs ${(product.price * qty).toLocaleString("en-US")}` : "Price confirmed on WhatsApp"}</p>
        <p className="text-xs text-muted">
          By placing an order you agree to our <Link href="/terms" className="underline">Terms</Link>,{" "}
          <Link href="/refund-policy" className="underline">Refund Policy</Link> and{" "}
          <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.
        </p>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        {orderId ? (
          <p className="rounded-2xl bg-mist p-4">
            Order #{orderId} received.{" "}
            <a className="underline" target="_blank" rel="noopener noreferrer" href={whatsappLink(`Hello! I placed custom order #${orderId}.`)}>Confirm it on WhatsApp</a>
          </p>
        ) : (
          <button className="btn btn-primary w-full" disabled={sending || !ready}>{sending ? "Sending…" : "Place order"}</button>
        )}
      </form>
    </div>
  );
}
