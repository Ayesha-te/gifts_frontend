/** Mark: the letter noon, the first letter of "naam" (name), on a gift tag. */
export function LogoMark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="18" fill="#D11561" />
      <path d="M15 29c-2 24 36 24 34 0" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
      <circle cx="32" cy="23" r="5.5" fill="#FFBE2E" />
    </svg>
  );
}

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-2.5 ${light ? "text-white" : "text-ink"}`}>
      <LogoMark />
      <span className="display translate-y-0.5 text-[1.75rem] !text-current">naamcraft</span>
    </span>
  );
}
