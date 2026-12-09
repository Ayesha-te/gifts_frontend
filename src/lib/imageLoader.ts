// Uses the Pexels CDN's own resizing, so images are served at the right size without Vercel image quotas.
export default function imageLoader({ src, width, quality }: { src: string; width: number; quality?: number }) {
  if (!src.startsWith("https://images.pexels.com")) return src;
  return `${src}?auto=compress&cs=tinysrgb&w=${width}&q=${quality ?? 75}`;
}
