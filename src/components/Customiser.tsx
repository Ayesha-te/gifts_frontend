"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { printGroups, shapes } from "@/lib/shop";
import { whatsappLink } from "@/lib/site";

const API = (
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === "production"
    ? "https://gift.stride-events.net"
    : "http://localhost:4000")
).replace(/\/$/, "");

type Area = { x: number; y: number; w: number; h: number };
type Product = { id: string; name: string; price: number; sizes: string[]; colors: string[]; area: Area; template: string | null; photo: string | null };
type Design = { id: string; theme: string; text: string; color: string; motif: string | null; image: string | null; art?: string };
type Font = { id: string; family: string; file: string | null };
type Catalog = { products: Product[]; designs: Design[]; fonts: Font[]; motifs: Record<string, string> };

// Our own print collection. Designs uploaded in the admin panel are added after these.
const ourPrints: Design[] = printGroups.flatMap((g) => g.prints.map(([id, label]) => ({ id, theme: g.name, text: label, color: "#d11561", motif: null, image: null, art: id })));
const hasDarkVersion = (id: string) => !["cat", "bear", "daisy"].includes(id);

/** Real product cutout and its printable area on the 1000px canvas. */
function shapeOf(p: Product) {
  const s = p.photo ? undefined : shapes[p.id];
  if (!s) return null;
  const w = s.ratio >= 1 ? 900 : 900 * s.ratio, h = w / s.ratio, x = (1000 - w) / 2, y = (1000 - h) / 2;
  const [l, t, bw, bh] = s.box;
  return { x, y, w, h, area: { x: x + (w * l) / 100, y: y + (h * t) / 100, w: (w * bw) / 100, h: (h * bh) / 100 } };
}
const isDark = (hex: string) => { const n = parseInt(hex.slice(1), 16); return 0.3 * (n >> 16) + 0.59 * ((n >> 8) & 255) + 0.11 * (n & 255) < 135; };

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
  const wide = a.w / a.h > 1.6 && !(art && art.width / art.height > 2);
  const box = art && text ? (wide ? { w: a.w * 0.4, h: a.h } : { w: a.w, h: a.h * 0.76 }) : { w: a.w, h: a.h };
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
    ctx.fillText(text, art && wide ? a.w / 2 - maxW / 2 : 0, art && !wide ? a.h * 0.4 : 0, maxW);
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
  const [theme, setTheme] = useState(printGroups[0].name);
  const [designId, setDesignId] = useState("");
  const [text, setText] = useState("");
  const [fontId, setFontId] = useState("");
  const [textColor, setTextColor] = useState("");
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
        const uploaded = c.designs.filter((d) => d.image).map((d) => ({ ...d, theme: d.theme.replaceAll("_", " ") }));
        c.designs = [...ourPrints, ...uploaded];
        setData(c);
        const query = new URLSearchParams(window.location.search);
        const first = c.designs.find((d) => d.id === query.get("print")) ?? c.designs[0];
        setProductId(c.products.find((p) => p.id === query.get("product"))?.id ?? c.products.find((p) => p.id === "mugs")?.id ?? c.products[0]?.id ?? "");
        setFontId(c.fonts.find((f) => f.id === "fredoka")?.id ?? c.fonts[0]?.id ?? "");
        setTheme(first.theme);
        setDesignId(first.id);
        setText(query.get("name")?.slice(0, 30) ?? "");
      })
      .catch(() => setError("The design studio is not available right now."));
  }, []);

  const product = data?.products.find((p) => p.id === productId);
  const design = data?.designs.find((d) => d.id === designId);
  // Most of the fonts have no Urdu letters, so Urdu text uses the one that does.
  const urdu = /[\u0600-\u06ff]/.test(text);
  const font = (urdu && data?.fonts.find((f) => f.id === "amiri")) || data?.fonts.find((f) => f.id === fontId);
  const shade = product?.colors.includes(color) ? color : product?.colors[0] ?? "#ffffff";
  const chosenSize = product?.sizes.includes(size) ? size : product?.sizes[0] ?? "";

  const ink = textColor || (isDark(shade) ? "#ffffff" : "#d11561");
  const shape = product ? shapeOf(product) : null;
  const area = shape?.area ?? product?.area;

  const artSrc = () => upload || (design?.art ? `/prints/${design.art}${isDark(shade) && hasDarkVersion(design.art) ? "-dark" : ""}.webp` : design?.image ? `${API}/files/${design.image}` : design?.motif ? svgUrl(data!.motifs[design.motif]) : "");

  useEffect(() => {
    if (!product || !font) return;
    let stale = false;
    setReady(false);
    (async () => {
      const source = shape ? `/cut/${product.id}-blank.webp` : product.photo ? `${API}/files/${product.photo}` : svgUrl(product.template!.replaceAll("COLOR", shade));
      const src = artSrc();
      const [base, art] = await Promise.all([loadImage(source), src ? loadImage(src) : null]);
      // The stylesheet for a Google Font may still be on its way.
      await document.fonts.load(`40px "${font.family}"`, text).catch(() => {});
      if (stale || !canvas.current) return;
      const ctx = canvas.current.getContext("2d")!;
      ctx.clearRect(0, 0, 1000, 1000);
      const at = shape ?? { x: 0, y: 0, w: 1000, h: 1000 };
      const drawBase = () => ctx.drawImage(base, at.x, at.y, at.w, at.h);
      drawBase();
      if (product.photo || shape) {
        // Tint a white product photo, keeping its shadows and transparent background.
        ctx.globalCompositeOperation = "multiply";
        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, 1000, 1000);
        ctx.globalCompositeOperation = "destination-in";
        drawBase();
        ctx.globalCompositeOperation = "source-over";
      }
      drawPrint(ctx, area!, art, text, font.family, ink, scale, lift);
      setError("");
      setReady(true);
    })().catch(() => !stale && setError("The preview could not be drawn."));
    return () => { stale = true; };
  }, [data, product, design, font, shade, text, ink, upload, scale, lift]);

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
      const k = 3000 / Math.max(area!.w, area!.h);
      const out = document.createElement("canvas");
      out.width = Math.round(area!.w * k);
      out.height = Math.round(area!.h * k);
      const ctx = out.getContext("2d")!;
      ctx.scale(k, k);
      const src = artSrc();
      drawPrint(ctx, { ...area!, x: 0, y: 0 }, src ? await loadImage(src) : null, text, font.family, ink, scale, lift);
      const res = await fetch(`${API}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId: product.id, color: shade, size: chosenSize, fontId, designId: upload ? null : designId,
          text, textColor: ink, note: [design && !upload ? `Print: ${design.text}` : "", note].filter(Boolean).join(". "), qty, customer, upload: upload || null, preview: canvas.current.toDataURL("image/png"), print: out.toDataURL("image/png") }),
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

  const field = "w-full rounded-xl border-2 border-ink/15 bg-white px-4 py-3";
  const chip = (on: boolean) => `shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap ${on ? "bg-ink text-white" : "bg-mist hover:bg-mint"}`;
  const themes = [...new Set(data.designs.map((d) => d.theme))];
  const tile = (on: boolean) => `rounded-2xl border-2 p-2 text-center text-xs font-semibold ${on ? "border-rani bg-pink/30" : "border-ink/10 bg-white hover:border-ink/40"}`;
  const row = "-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0";
  const step = "heading mb-3 text-xl";
  const thumb = (d: Design) => (d.art ? `/prints/${d.art}.webp` : `${API}/files/${d.image}`);

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
      <div className="sticky top-18 z-10 -mx-5 bg-white px-5 pb-3 sm:mx-0 sm:px-0 lg:top-24 lg:self-start">
        <canvas ref={canvas} width={1000} height={1000} className="mx-auto w-full max-w-[15rem] rounded-3xl bg-marigold/60 sm:max-w-sm lg:max-w-none" aria-label="Preview of your design" />
        <p className="mt-2 hidden text-center text-sm text-muted lg:block">Printed colours may look slightly different from your screen.</p>
      </div>

      <form onSubmit={order} className="min-w-0 space-y-10">
        <section>
          <h2 className={step}>1. Choose a product</h2>
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-5">
            {data.products.map((p) => (
              <button type="button" key={p.id} aria-pressed={p.id === productId} className={tile(p.id === productId)} onClick={() => setProductId(p.id)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {shapeOf(p) && <img src={`/cut/${p.id}-blank.webp`} alt="" className="mx-auto h-14 w-full object-contain drop-shadow" />}
                <span className="mt-1 block leading-tight">{p.name}</span>
              </button>
            ))}
          </div>
          {product && product.colors.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Product colour">
              {product.colors.map((c) => (
                <button type="button" key={c} aria-label={`Colour ${c}`} aria-pressed={c === shade} onClick={() => setColor(c)} style={{ background: c }} className={`h-10 w-10 rounded-full border border-ink/20 ${c === shade ? "ring-3 ring-rani ring-offset-2" : ""}`} />
              ))}
            </div>
          )}
          {product && product.sizes.length > 1 && (
            <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Size">
              {product.sizes.map((s) => <button type="button" key={s} aria-pressed={s === chosenSize} onClick={() => setSize(s)} className={chip(s === chosenSize)}>{s}</button>)}
            </div>
          )}
        </section>

        <section>
          <h2 className={step}>2. Pick a print</h2>
          <div className={row}>
            {themes.map((t) => <button type="button" key={t} aria-pressed={t === theme} className={`${chip(t === theme)} capitalize`} onClick={() => setTheme(t)}>{t}</button>)}
          </div>
          <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-4">
            {data.designs.filter((d) => d.theme === theme).map((d) => (
              <button type="button" key={d.id} aria-pressed={d.id === designId && !upload} className={tile(d.id === designId && !upload)} onClick={() => { setDesignId(d.id); setUpload(""); }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={thumb(d)} alt="" loading="lazy" className="mx-auto h-20 w-full object-contain" />
                <span className="mt-1 block truncate">{d.text || "Design"}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button type="button" className={chip(!designId && !upload)} onClick={() => { setDesignId(""); setUpload(""); }}>Name only</button>
            <label className={`${chip(!!upload)} cursor-pointer focus-within:outline-3 focus-within:outline-rani`}>
              {upload ? "Your picture added" : "Upload your own picture"}
              <input className="sr-only" type="file" accept="image/png,image/jpeg" onChange={(e) => pickFile(e.target.files?.[0])} />
            </label>
            <span className="text-xs text-muted">PNG or JPG, up to 5 MB</span>
          </div>
        </section>

        <section>
          <h2 className={step}>3. Add a name or message</h2>
          <input className={`${field} heading !text-xl`} dir="auto" aria-label="Name or message" maxLength={30} value={text} onChange={(e) => setText(e.target.value)} placeholder="English ya Urdu, max 30 letters" />
          {urdu ? <p className="mt-2 text-sm text-muted">Urdu names are printed in an Urdu font.</p> : text && (
            <div className={`mt-3 ${row}`}>
              {data.fonts.map((f) => <button type="button" key={f.id} aria-pressed={f.id === fontId} className={chip(f.id === fontId)} style={{ fontFamily: `"${f.family}"` }} onClick={() => setFontId(f.id)}>{text.slice(0, 12)}</button>)}
            </div>
          )}
          <details className="mt-3">
            <summary className="cursor-pointer font-semibold text-rani">Adjust colour, size and position</summary>
            <div className="mt-3 grid grid-cols-3 gap-4 text-sm">
              <label>Text colour<input type="color" className="mt-1 block h-10 w-full" value={ink} onChange={(e) => setTextColor(e.target.value)} /></label>
              <label>Print size<input type="range" className="mt-3 w-full accent-rani" min={0.5} max={1.2} step={0.05} value={scale} onChange={(e) => setScale(Number(e.target.value))} /></label>
              <label>Up or down<input type="range" className="mt-3 w-full accent-rani" min={-120} max={120} step={5} value={lift} onChange={(e) => setLift(Number(e.target.value))} /></label>
            </div>
          </details>
        </section>

        <section className="space-y-3">
          <h2 className={step}>4. Where should we send it?</h2>
          <input required className={field} autoComplete="name" placeholder="Your name" aria-label="Your name" value={customer.name} onChange={(e) => setCustomer({ ...customer, name: e.target.value })} />
          <input required className={field} type="tel" autoComplete="tel" placeholder="WhatsApp number, 03xx xxxxxxx" aria-label="WhatsApp number" value={customer.phone} onChange={(e) => setCustomer({ ...customer, phone: e.target.value })} />
          <input className={field} autoComplete="street-address" placeholder="Delivery address and city" aria-label="Delivery address and city" value={customer.address} onChange={(e) => setCustomer({ ...customer, address: e.target.value })} />
          <div className="grid grid-cols-[1fr_6rem] gap-3">
            <input className={field} maxLength={500} aria-label="Note for us" placeholder="Note for us (optional)" value={note} onChange={(e) => setNote(e.target.value)} />
            <input className={field} type="number" aria-label="Quantity" min={1} max={100} value={qty} onChange={(e) => setQty(Number(e.target.value))} />
          </div>
          <p className="heading pt-2 text-2xl">{product?.price ? `Rs ${(product.price * qty).toLocaleString("en-US")}` : "We’ll send you the price on WhatsApp"}</p>
          {error && <p role="alert" className="font-semibold text-red-700">{error}</p>}
          {orderId ? (
            <div className="rounded-2xl bg-mint p-5" role="status">
              <p className="heading text-xl">Shukriya! Order #{orderId} received.</p>
              <a className="btn btn-primary mt-3" target="_blank" rel="noopener noreferrer" href={whatsappLink(`Assalam o Alaikum! I placed order #${orderId}.`)}>Confirm on WhatsApp</a>
            </div>
          ) : (
            <button className="btn btn-primary w-full !py-4 !text-lg" disabled={sending || !ready || !(text.trim() || designId || upload)}>{sending ? "Sending…" : "Send my order"}</button>
          )}
          <p className="text-sm text-muted">
            Nothing to pay now. By ordering you agree to our <Link href="/terms" className="underline">Terms</Link>, <Link href="/refund-policy" className="underline">Refund Policy</Link> and <Link href="/privacy-policy" className="underline">Privacy Policy</Link>.
          </p>
        </section>
      </form>
    </div>
  );
}
