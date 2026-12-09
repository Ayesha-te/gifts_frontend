import type { ArtKind, Palette } from "@/lib/data";

type Props = { kind: ArtKind; palette: Palette; className?: string; title?: string };

/** Hand-drawn style SVG illustrations so the shop looks polished before real photography is added. */
export default function GiftArt({ kind, palette: p, className, title }: Props) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role="img"
      aria-label={title ?? `${kind} illustration`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="400" height="400" fill={p.bg} />
      <circle cx="200" cy="210" r="150" fill="#fff" opacity="0.35" />
      <ellipse cx="200" cy="335" rx="120" ry="14" fill="#000" opacity="0.06" />
      {kind === "box" && <Box p={p} />}
      {kind === "bouquet" && <Bouquet p={p} />}
      {kind === "cake" && <Cake p={p} />}
      {kind === "hamper" && <Hamper p={p} />}
      {kind === "candle" && <Candles p={p} />}
      {kind === "jewel" && <Jewel p={p} />}
      {kind === "balloon" && <Balloons p={p} />}
      {kind === "teddy" && <Teddy p={p} />}
      <Sparkles color={p.ribbon} />
    </svg>
  );
}

function Sparkles({ color }: { color: string }) {
  const star = (x: number, y: number, s: number) =>
    `M${x} ${y - s} Q${x} ${y} ${x + s} ${y} Q${x} ${y} ${x} ${y + s} Q${x} ${y} ${x - s} ${y} Q${x} ${y} ${x} ${y - s}Z`;
  return (
    <g fill={color} opacity="0.8">
      <path d={star(70, 90, 12)} />
      <path d={star(330, 120, 8)} />
      <path d={star(320, 300, 6)} />
      <circle cx="96" cy="270" r="3" />
      <circle cx="300" cy="70" r="2.5" />
    </g>
  );
}

function Bow({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g fill={color}>
      <path d={`M${x} ${y} C${x - 55} ${y - 45} ${x - 70} ${y + 5} ${x} ${y}Z`} />
      <path d={`M${x} ${y} C${x + 55} ${y - 45} ${x + 70} ${y + 5} ${x} ${y}Z`} />
      <path d={`M${x} ${y} L${x - 22} ${y + 40} L${x - 10} ${y + 36} Z`} opacity="0.85" />
      <path d={`M${x} ${y} L${x + 22} ${y + 40} L${x + 10} ${y + 36} Z`} opacity="0.85" />
      <circle cx={x} cy={y} r="9" />
    </g>
  );
}

function Box({ p }: { p: Palette }) {
  return (
    <g>
      <rect x="110" y="175" width="180" height="155" rx="6" fill={p.main} />
      <rect x="98" y="148" width="204" height="40" rx="6" fill={p.accent} />
      <rect x="188" y="148" width="24" height="182" fill={p.ribbon} />
      <rect x="110" y="188" width="180" height="8" fill="#000" opacity="0.06" />
      <Bow x={200} y={146} color={p.ribbon} />
    </g>
  );
}

function Bouquet({ p }: { p: Palette }) {
  const flowers: [number, number, number][] = [
    [160, 150, 34], [235, 140, 38], [200, 110, 30], [140, 205, 28], [262, 200, 30], [200, 180, 36],
  ];
  return (
    <g>
      {/* hat box */}
      <ellipse cx="200" cy="230" rx="105" ry="24" fill={p.accent} />
      <path d="M95 230 L95 310 Q200 345 305 310 L305 230 Q200 255 95 230Z" fill={p.main} />
      <path d="M95 280 Q200 312 305 280 L305 292 Q200 324 95 292Z" fill={p.ribbon} />
      {/* leaves */}
      <g fill="#8FA585">
        <ellipse cx="118" cy="175" rx="26" ry="11" transform="rotate(-35 118 175)" />
        <ellipse cx="290" cy="170" rx="26" ry="11" transform="rotate(35 290 170)" />
        <ellipse cx="200" cy="78" rx="10" ry="22" />
      </g>
      {flowers.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill={i % 2 ? p.main : "#fff"} />
          <circle cx={x} cy={y} r={r * 0.62} fill={i % 2 ? p.accent : p.main} opacity="0.8" />
          <path
            d={`M${x - r * 0.35} ${y} Q${x} ${y - r * 0.5} ${x + r * 0.35} ${y} Q${x} ${y + r * 0.4} ${x - r * 0.2} ${y - r * 0.05}`}
            fill="none"
            stroke={p.accent}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      ))}
    </g>
  );
}

function Cake({ p }: { p: Palette }) {
  return (
    <g>
      <ellipse cx="200" cy="320" rx="130" ry="16" fill="#fff" />
      <rect x="95" y="240" width="210" height="78" rx="10" fill={p.main} />
      <rect x="125" y="175" width="150" height="70" rx="10" fill="#fff" />
      <path d="M95 252 q17 22 35 0 q17 22 35 0 q17 22 35 0 q17 22 35 0 q17 22 35 0 q17 22 35 0 v-12 h-210z" fill="#fff" />
      <path d="M125 186 q15 18 30 0 q15 18 30 0 q15 18 30 0 q15 18 30 0 q15 18 30 0 v-11 h-150z" fill={p.accent} />
      {[150, 180, 220, 250].map((x, i) => (
        <circle key={x} cx={x} cy={i % 2 ? 288 : 296} r="5" fill={p.ribbon} />
      ))}
      {[170, 200, 230].map((x) => (
        <g key={x}>
          <rect x={x - 4} y="132" width="8" height="44" rx="3" fill={p.ribbon} />
          <path d={`M${x} 108 q10 14 0 22 q-10 -8 0 -22z`} fill="#F2B45A" />
        </g>
      ))}
    </g>
  );
}

function Hamper({ p }: { p: Palette }) {
  return (
    <g>
      <path d="M130 200 Q200 90 270 200" fill="none" stroke={p.accent} strokeWidth="12" strokeLinecap="round" />
      {/* contents */}
      <rect x="140" y="140" width="34" height="80" rx="6" fill={p.ribbon} />
      <rect x="146" y="128" width="22" height="16" rx="3" fill={p.accent} />
      <circle cx="225" cy="170" r="32" fill="#fff" />
      <circle cx="225" cy="170" r="20" fill={p.main} />
      <rect x="250" y="160" width="40" height="60" rx="8" fill={p.accent} />
      <circle cx="185" cy="185" r="18" fill={p.main} />
      {/* basket */}
      <path d="M100 205 H300 L280 320 Q200 335 120 320Z" fill={p.main} />
      <g stroke={p.accent} strokeWidth="4" opacity="0.6">
        <path d="M108 235 H292" />
        <path d="M113 265 H287" />
        <path d="M118 295 H282" />
      </g>
      <rect x="96" y="198" width="208" height="16" rx="8" fill={p.accent} />
      <Bow x={200} y={208} color={p.ribbon === "#F2E6D3" ? "#B8935A" : p.ribbon} />
    </g>
  );
}

function Candles({ p }: { p: Palette }) {
  const c: [number, number, number][] = [[130, 220, 70], [200, 195, 95], [270, 230, 60]];
  return (
    <g>
      {c.map(([x, y, h], i) => (
        <g key={i}>
          <rect x={x - 32} y={y} width="64" height={330 - y} rx="10" fill={i === 1 ? p.ribbon : p.accent} />
          <rect x={x - 32} y={y + 22} width="64" height="22" fill="#fff" opacity="0.7" />
          <rect x={x - 2} y={y - 18} width="4" height="18" fill="#4a3a32" />
          <path d={`M${x} ${y - 50} q14 18 0 32 q-14 -14 0 -32z`} fill="#F2B45A" />
          <path d={`M${x} ${y - 38} q6 9 0 16 q-6 -7 0 -16z`} fill="#fff" opacity="0.8" />
          <circle cx={x} cy={y - 30} r={h * 0.45} fill="#F2B45A" opacity="0.08" />
        </g>
      ))}
    </g>
  );
}

function Jewel({ p }: { p: Palette }) {
  return (
    <g>
      <rect x="105" y="215" width="190" height="110" rx="12" fill={p.ribbon === "#B8935A" ? "#E9DDE6" : p.main} />
      <path d="M105 215 L130 150 H270 L295 215Z" fill={p.accent} />
      <rect x="130" y="230" width="140" height="70" rx="8" fill="#fff" />
      <path d="M150 150 Q200 255 250 150" fill="none" stroke={p.ribbon} strokeWidth="3" />
      <text
        x="200"
        y="275"
        textAnchor="middle"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontSize="34"
        fill={p.ribbon}
      >
        Sara
      </text>
      <circle cx="200" cy="232" r="5" fill={p.ribbon} />
    </g>
  );
}

function Balloons({ p }: { p: Palette }) {
  const b: [number, number, string][] = [
    [145, 140, p.main], [255, 135, p.ribbon], [200, 105, "#fff"], [120, 210, p.ribbon], [280, 205, p.accent],
  ];
  return (
    <g>
      {b.map(([x, y], i) => (
        <path key={`s${i}`} d={`M${x} ${y + 45} Q${(x + 200) / 2 + (i % 2 ? 10 : -10)} ${y + 120} 200 320`} stroke="#9b8a80" strokeWidth="1.5" fill="none" />
      ))}
      <circle cx="200" cy="190" r="58" fill="#fff" opacity="0.6" stroke={p.accent} strokeWidth="2" />
      <text x="200" y="202" textAnchor="middle" fontFamily="Georgia, serif" fontSize="40" fill={p.accent}>
        30
      </text>
      {b.map(([x, y, c], i) => (
        <g key={i}>
          <ellipse cx={x} cy={y} rx="34" ry="42" fill={c} />
          <ellipse cx={x - 12} cy={y - 16} rx="7" ry="11" fill="#fff" opacity="0.5" />
        </g>
      ))}
      <rect x="185" y="312" width="30" height="20" rx="4" fill={p.accent} />
    </g>
  );
}

function Teddy({ p }: { p: Palette }) {
  const fur = "#E6CDB5";
  const dark = "#C9A98A";
  return (
    <g>
      <circle cx="150" cy="120" r="26" fill={fur} />
      <circle cx="250" cy="120" r="26" fill={fur} />
      <circle cx="150" cy="120" r="13" fill={dark} />
      <circle cx="250" cy="120" r="13" fill={dark} />
      <ellipse cx="200" cy="255" rx="78" ry="80" fill={fur} />
      <circle cx="200" cy="160" r="62" fill={fur} />
      <ellipse cx="200" cy="180" rx="26" ry="20" fill="#F4E6D8" />
      <ellipse cx="200" cy="172" rx="9" ry="6" fill="#5a4436" />
      <circle cx="178" cy="148" r="6" fill="#5a4436" />
      <circle cx="222" cy="148" r="6" fill="#5a4436" />
      <ellipse cx="200" cy="265" rx="45" ry="50" fill="#F4E6D8" />
      <ellipse cx="140" cy="320" rx="30" ry="18" fill={dark} />
      <ellipse cx="260" cy="320" rx="30" ry="18" fill={dark} />
      <path d="M160 212 Q200 232 240 212 L236 226 Q200 244 164 226Z" fill={p.accent} />
      <Bow x={200} y={222} color={p.main} />
    </g>
  );
}
