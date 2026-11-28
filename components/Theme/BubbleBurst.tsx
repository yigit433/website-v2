import { seeded } from "./random";

/** A handful of bubbles, scattered around the centre (click effect). */
export default function BubbleBurst({ seed = 1, className = "w-16" }: { seed?: number; className?: string }) {
  const rand = seeded(seed);
  const bubbles = Array.from({ length: 7 }, () => ({
    cx: Math.round((30 + (rand() - 0.5) * 44) * 10) / 10,
    cy: Math.round((34 + (rand() - 0.5) * 36) * 10) / 10,
    r: Math.round((2.5 + rand() * 5.5) * 10) / 10,
  }));

  return (
    <svg aria-hidden="true" viewBox="0 0 60 68" className={className}>
      {bubbles.map((b, i) => (
        <g key={i}>
          <circle cx={b.cx} cy={b.cy} r={b.r} fill="var(--chem-green)" fillOpacity="0.18" stroke="var(--chem-green)" strokeWidth="1.4" />
          <circle cx={b.cx - b.r * 0.35} cy={b.cy - b.r * 0.35} r={b.r * 0.28} fill="#ffffff" opacity="0.8" />
        </g>
      ))}
    </svg>
  );
}
