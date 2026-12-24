/** Logo: an arch (a nod to Mughal architecture) framing a ribbon-tied gift, with a descriptive serif wordmark. */
export function LogoMark({ className = "h-11 w-11", light = false }: { className?: string; light?: boolean }) {
  const ink = light ? "#FBF7F2" : "#3A2436";
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden="true">
      <path d="M4 54V22C4 11 13 3 24 3s20 8 20 19v32" fill="none" stroke="#B8935A" strokeWidth="1.3" />
      <path d="M9 54V23c0-8.5 6.7-15 15-15s15 6.5 15 15v31" fill="none" stroke={ink} strokeWidth="0.8" opacity="0.55" />
      <rect x="15" y="32" width="18" height="13" rx="1" fill="none" stroke={ink} strokeWidth="1.8" />
      <path d="M13.5 27.5h21v4.5h-21z" fill="none" stroke={ink} strokeWidth="1.8" />
      <path d="M24 27.5V45" stroke="#B8935A" strokeWidth="1.8" />
      <path d="M24 27.5c-2.5-4.5-7-4-5.8-1.3S24 27.5 24 27.5zm0 0c2.5-4.5 7-4 5.8-1.3S24 27.5 24 27.5z" fill="#B8935A" />
      <path d="M24 13.5l1.4 3.1 3.1 1.4-3.1 1.4-1.4 3.1-1.4-3.1-3.1-1.4 3.1-1.4z" fill="#B8935A" />
      <path d="M4 54h40" stroke="#B8935A" strokeWidth="1.3" />
    </svg>
  );
}

export default function Logo({ light = false, center = false }: { light?: boolean; center?: boolean }) {
  return (
    <span className={`flex items-center gap-3 ${light ? "text-ivory" : "text-plum"} ${center ? "flex-col gap-1.5" : ""}`}>
      <LogoMark light={light} className={center ? "h-10 w-9" : "h-11 w-10"} />
      <span className={`flex flex-col leading-none ${center ? "items-center" : ""}`}>
        <span className="font-serif text-[1.35rem] font-medium tracking-[0.18em] sm:text-[1.55rem] uppercase">NaamCraft</span>
        <span className="mt-1.5 flex items-center gap-2 text-[0.56rem] tracking-[0.42em] uppercase opacity-70">
          <span className="h-px w-4 bg-gold" />
          Gifts · Pakistan
          <span className="h-px w-4 bg-gold" />
        </span>
      </span>
    </span>
  );
}
