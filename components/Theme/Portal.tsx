import { useId, type ReactNode } from "react";

import { blobPath, seeded } from "./random";

type Props = {
  seed?: number;
  /** Number of spiral arms swirling inside the portal. */
  arms?: number;
  /** Spin the arms and rims inside the SVG. Turn off for very large portals,
      where rotating the whole element is far cheaper. */
  animated?: boolean;
  className?: string;
};

const round = (n: number) => Math.round(n * 10) / 10;

/** One spiral arm winding out from the centre, as a polyline path. */
function spiralArm(startAngle: number, turn: number, rStart: number, rEnd: number) {
  const steps = 18;
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = startAngle + turn * t;
    const r = rStart + (rEnd - rStart) * t;
    d += `${i === 0 ? "M" : "L"}${round(100 + Math.cos(a) * r)} ${round(100 + Math.sin(a) * r)}`;
  }
  return d;
}

/** One layer of the portal: a full-size SVG stacked on the others. */
function Layer({ spin, children }: { spin?: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 200 200" className={`absolute inset-0 h-full w-full overflow-visible ${spin ?? ""}`}>
      {children}
    </svg>
  );
}

/**
 * A swirling green portal: a glowing halo, a wobbly rim and spiral arms that
 * keep turning (CSS, paused for reduced motion).
 *
 * Each moving part is its own stacked <svg> that rotates as a whole. Rotating
 * an element is done by the GPU compositor; rotating shapes *inside* one SVG
 * would make the browser repaint the whole SVG on every frame.
 */
export default function Portal({ seed = 1, arms = 6, animated = true, className = "w-40" }: Props) {
  const rand = seeded(seed);
  // useId output may contain characters that break url(#…) references.
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const rim = blobPath(rand, 100, 100, 72, 14, 0.06);
  const innerRim = blobPath(rand, 100, 100, 60, 12, 0.08);
  const spirals = Array.from({ length: arms }, (_, i) => ({
    d: spiralArm((Math.PI * 2 * i) / arms + rand() * 0.4, Math.PI * (1.1 + rand() * 0.5), 6, 58 + rand() * 10),
    width: round(3 + rand() * 4),
    light: i % 2 === 0,
  }));
  const spin = (name: string) => (animated ? name : undefined);

  return (
    <div aria-hidden="true" className={`relative aspect-square ${className}`}>
      <Layer>
        <defs>
          <radialGradient id={`${uid}-halo`}>
            <stop offset="55%" stopColor="var(--portal-bright)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--portal-bright)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="99" fill={`url(#${uid}-halo)`} />
      </Layer>

      <Layer spin={spin("portal-wobble")}>
        <defs>
          <radialGradient id={`${uid}-body`}>
            <stop offset="0%" stopColor="#f6ffdc" />
            <stop offset="22%" stopColor="#d4f77c" />
            <stop offset="62%" stopColor="#7fcb3c" />
            <stop offset="100%" stopColor="#2c8a32" />
          </radialGradient>
        </defs>
        <path d={rim} fill={`url(#${uid}-body)`} stroke="#c9f76a" strokeWidth="4" />
      </Layer>

      <Layer spin={spin("portal-swirl")}>
        <g fill="none" strokeLinecap="round">
          {spirals.map((s, i) => (
            <path
              key={i}
              d={s.d}
              stroke={s.light ? "#f2ffc9" : "#3f9e35"}
              strokeOpacity={s.light ? 0.85 : 0.6}
              strokeWidth={s.width}
            />
          ))}
        </g>
      </Layer>

      <Layer spin={spin("portal-wobble-reverse")}>
        <path d={innerRim} fill="none" stroke="#e9ffb3" strokeOpacity="0.45" strokeWidth="2" />
        <circle cx="100" cy="100" r="13" fill="#fbfff0" opacity="0.9" />
      </Layer>
    </div>
  );
}
