/**
 * Small seeded PRNG (mulberry32). Decorative shapes are generated from a
 * fixed seed so server and client render identical markup (no hydration
 * mismatch), while still looking organic.
 */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const round = (n: number) => Math.round(n * 100) / 100;

/**
 * Smooth irregular closed blob around (cx, cy), built by running quadratic
 * curves through the midpoints of jittered points on a circle.
 */
export function blobPath(
  rand: () => number,
  cx: number,
  cy: number,
  r: number,
  points = 10,
  jitter = 0.28,
  stretchX = 1
): string {
  const pts = Array.from({ length: points }, (_, i) => {
    const angle = (i / points) * Math.PI * 2;
    const radius = r * (1 - jitter + rand() * jitter * 2);
    return [cx + Math.cos(angle) * radius * stretchX, cy + Math.sin(angle) * radius] as const;
  });
  const mid = (a: readonly [number, number], b: readonly [number, number]) =>
    [round((a[0] + b[0]) / 2), round((a[1] + b[1]) / 2)] as const;

  const start = mid(pts[points - 1], pts[0]);
  let d = `M${start[0]} ${start[1]}`;
  for (let i = 0; i < points; i++) {
    const p = pts[i];
    const m = mid(p, pts[(i + 1) % points]);
    d += ` Q${round(p[0])} ${round(p[1])} ${m[0]} ${m[1]}`;
  }
  return `${d} Z`;
}

/** A splatter: one main blob, satellite droplets and a few directional tails. */
export function splatterShapes(rand: () => number, cx: number, cy: number, size: number) {
  const main = blobPath(rand, cx, cy, size, 12, 0.32);
  const drops = Array.from({ length: 14 + Math.floor(rand() * 10) }, () => {
    const angle = rand() * Math.PI * 2;
    const dist = size * (1.15 + rand() * 1.9);
    return {
      cx: round(cx + Math.cos(angle) * dist),
      cy: round(cy + Math.sin(angle) * dist),
      r: round(size * (0.03 + rand() * 0.11)),
    };
  });
  const tails = Array.from({ length: 3 + Math.floor(rand() * 3) }, () => {
    const angle = rand() * Math.PI * 2;
    const dist = size * (0.9 + rand() * 0.6);
    return {
      cx: round(cx + Math.cos(angle) * dist),
      cy: round(cy + Math.sin(angle) * dist),
      rx: round(size * (0.25 + rand() * 0.35)),
      ry: round(size * (0.06 + rand() * 0.06)),
      rot: round((angle * 180) / Math.PI),
    };
  });
  return { main, drops, tails };
}

/** A single drip of width `w` and length `l`, hanging from y = 0. */
export function dripPath(w: number, l: number): string {
  const neck = l - w * 1.05;
  return [
    `M0 0 H${w}`,
    `C${w} ${l * 0.3} ${w * 0.8} ${l * 0.5} ${w * 0.84} ${neck}`,
    `A${w / 2} ${w / 2} 0 1 1 ${w * 0.16} ${neck}`,
    `C${w * 0.2} ${l * 0.5} 0 ${l * 0.3} 0 0 Z`,
  ].join(" ");
}
