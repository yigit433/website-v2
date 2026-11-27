import { blobPath, seeded } from "./random";

type Props = {
  /** Handwritten label on the frosted end of the slide. */
  label?: string;
  seed?: number;
  /** Rotation in degrees. */
  rotate?: number;
  className?: string;
};

/**
 * A glass microscope slide (3:1) with a blood sample smeared on it and a
 * handwritten label, drawn in SVG so it stays crisp at any size.
 */
export default function BloodSlide({ label, seed = 1, rotate = 0, className = "w-48" }: Props) {
  const rand = seeded(seed);
  const cx = 205 + rand() * 30;
  const cy = 50 + (rand() - 0.5) * 10;
  const smear = blobPath(rand, cx, cy, 26 + rand() * 6, 11, 0.3, 1.25 + rand() * 0.35);
  const core = blobPath(rand, cx - 3, cy - 2, 12 + rand() * 4, 8, 0.25, 1.2);
  const flecks = Array.from({ length: 5 }, () => ({
    cx: cx + (rand() - 0.5) * 110,
    cy: cy + (rand() - 0.5) * 60,
    r: 0.8 + rand() * 2.2,
  }));
  const id = `slide-${seed}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 100"
      className={`block drop-shadow-[0_8px_14px_rgba(0,0,0,0.28)] ${className}`}
      style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined }}
    >
      <defs>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.62" />
          <stop offset="0.45" stopColor="#e9eef0" stopOpacity="0.28" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.5" />
        </linearGradient>
        <radialGradient id={`${id}-blood`} cx="0.42" cy="0.38" r="0.7">
          <stop offset="0" stopColor="#e3283a" />
          <stop offset="0.55" stopColor="#a3111f" />
          <stop offset="1" stopColor="#5e0711" />
        </radialGradient>
      </defs>

      {/* glass */}
      <rect x="1" y="1" width="298" height="98" rx="5" fill={`url(#${id}-glass)`} stroke="rgba(255,255,255,0.75)" strokeWidth="1.5" />
      <rect x="1" y="1" width="298" height="98" rx="5" fill="none" stroke="rgba(0,0,0,0.18)" strokeWidth="0.75" />

      {/* frosted label end */}
      <rect x="6" y="6" width="92" height="88" rx="3" fill="#f7f3e9" opacity="0.95" />

      {/* sample */}
      <path d={smear} fill={`url(#${id}-blood)`} opacity="0.85" />
      <path d={core} fill="#5e0711" opacity="0.55" />
      {flecks.map((f, i) => (
        <circle key={i} cx={f.cx} cy={f.cy} r={f.r} fill="#a3111f" opacity="0.8" />
      ))}

      {/* cover-slip glare */}
      <path d="M120 4 L150 4 L112 96 L82 96 Z" fill="#ffffff" opacity="0.18" />

      {label && (
        <text
          x="52"
          y="58"
          textAnchor="middle"
          className="hand"
          style={{ fontFamily: "var(--font-hand)", fontWeight: 700 }}
          fontSize={Math.min(27, Math.floor(220 / Math.max(label.length, 1)))}
          fill="#1c1416"
          transform="rotate(-4 52 52)"
        >
          {label}
        </text>
      )}
    </svg>
  );
}
