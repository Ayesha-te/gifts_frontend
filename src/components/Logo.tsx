export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className={`flex items-center gap-3 ${light ? "text-ivory" : "text-plum"}`}>
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill="none" stroke="#B8935A" strokeWidth="1" />
        <rect x="11" y="18" width="18" height="13" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M10 14.5h20v3.5H10z" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M20 14.5V31" stroke="#B8935A" strokeWidth="1.4" />
        <path d="M20 14.5c-3-5-8-4.5-6.5-1.5S20 14.5 20 14.5zm0 0c3-5 8-4.5 6.5-1.5S20 14.5 20 14.5z" fill="#B8935A" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.7rem] font-medium tracking-[0.06em]">Hadiya</span>
        <span className="mt-1 text-[0.58rem] uppercase tracking-[0.4em] opacity-70">Gifts · UAE</span>
      </span>
    </span>
  );
}
