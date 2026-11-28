import { seeded } from "./random";

type Props = {
  className?: string;
  seed?: number;
  spokes?: number;
  rings?: number;
  /** Span of the web in degrees (0 is to the right, 90 straight down). A full circle by default. */
  from?: number;
  to?: number;
  /** Centre and reach, in the 200 × 200 viewBox. */
  cx?: number;
  cy?: number;
  r?: number;
  /** Line width in screen pixels, whatever size the web is drawn at. */
  strokeWidth?: number;
  /** Break a few threads (404). */
  torn?: boolean;
};

const round = (n: number) => Math.round(n * 10) / 10;

/**
 * An orb spider's web: spokes out from the centre and rings of silk that sag
 * a little between them. Drawn in currentColor; set it with `.spider-web`.
 */
export default function SpiderWeb({
  className = "w-40",
  seed = 1,
  spokes = 12,
  rings = 6,
  from = 0,
  to = 360,
  cx = 100,
  cy = 100,
  r = 96,
  strokeWidth = 1,
  torn = false,
}: Props) {
  const rand = seeded(seed);
  const full = to - from >= 360;
  const count = full ? spokes : spokes + 1;
  const step = (to - from) / spokes;

  const arms = Array.from({ length: count }, (_, i) => {
    const jitter = i === 0 || (!full && i === count - 1) ? 0 : (rand() - 0.5) * step * 0.35;
    const angle = ((from + i * step + jitter) * Math.PI) / 180;
    const length = r * (torn && rand() < 0.2 ? 0.45 + rand() * 0.3 : 0.9 + rand() * 0.1);
    return { cos: Math.cos(angle), sin: Math.sin(angle), length };
  });

  const point = (arm: (typeof arms)[number], radius: number) => {
    const d = Math.min(radius, arm.length);
    return [round(cx + arm.cos * d), round(cy + arm.sin * d)] as const;
  };

  let spokePath = "";
  for (const arm of arms) {
    const [x, y] = point(arm, arm.length);
    spokePath += `M${cx} ${cy}L${x} ${y}`;
  }

  let ringPath = "";
  for (let k = 1; k <= rings; k++) {
    const radius = r * Math.pow(k / rings, 0.9) * (0.96 + rand() * 0.04);
    const segments = full ? count : count - 1;
    for (let i = 0; i < segments; i++) {
      const a = arms[i];
      const b = arms[(i + 1) % count];
      if (radius > a.length || radius > b.length) continue;
      if (torn && rand() < 0.22) continue;
      const [x1, y1] = point(a, radius);
      const [x2, y2] = point(b, radius);
      // Sag toward the centre, like silk under its own weight.
      const qx = round(cx + ((x1 + x2) / 2 - cx) * 0.88);
      const qy = round(cy + ((y1 + y2) / 2 - cy) * 0.88);
      ringPath += `M${x1} ${y1}Q${qx} ${qy} ${x2} ${y2}`;
    }
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 200 200" className={className} fill="none" stroke="currentColor" strokeLinecap="round">
      <path d={spokePath} strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" />
      <path d={ringPath} strokeWidth={strokeWidth * 0.85} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
