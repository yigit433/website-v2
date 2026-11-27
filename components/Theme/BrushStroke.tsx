import { seeded } from "./random";

/** A rough red paint stroke, used to underline headings in the Mentalist skin. */
export default function BrushStroke({ seed = 1, className = "w-28 h-3" }: { seed?: number; className?: string }) {
  const rand = seeded(seed);
  const steps = 14;
  const top = Array.from({ length: steps + 1 }, (_, i) => {
    const x = (i / steps) * 200;
    const taper = Math.sin((i / steps) * Math.PI);
    return [x, 8 - taper * (5 + rand() * 1.5)] as const;
  });
  const bottom = Array.from({ length: steps + 1 }, (_, i) => {
    const x = 200 - (i / steps) * 200;
    const taper = Math.sin((1 - i / steps) * Math.PI);
    return [x, 8 + taper * (4 + rand() * 2)] as const;
  });
  const d =
    `M${top.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L")} ` +
    `L${bottom.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join(" L")} Z`;

  return (
    <svg aria-hidden="true" viewBox="0 0 200 16" preserveAspectRatio="none" className={className}>
      <path d={d} style={{ fill: "var(--smiley)" }} />
    </svg>
  );
}
