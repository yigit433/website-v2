import { seeded } from "./random";

type Props = {
  /** Number of drips hanging from the band. */
  count?: number;
  seed?: number;
  /** Longest drip in px. */
  maxLength?: number;
  /** Show the solid band the drips hang from. */
  band?: boolean;
  className?: string;
};

function dripPath(w: number, l: number) {
  const neck = l - w * 1.05;
  return [
    `M0 0 H${w}`,
    `C${w} ${l * 0.3} ${w * 0.8} ${l * 0.5} ${w * 0.84} ${neck}`,
    `A${w / 2} ${w / 2} 0 1 1 ${w * 0.16} ${neck}`,
    `C${w * 0.2} ${l * 0.5} 0 ${l * 0.3} 0 0 Z`,
  ].join(" ");
}

/**
 * A band of blood with drips of varying length hanging from it.
 * Purely decorative; drips grow in on mount and some shed a falling drop.
 */
export default function BloodDrip({
  count = 9,
  seed = 1,
  maxLength = 56,
  band = true,
  className = "",
}: Props) {
  const rand = seeded(seed);
  const drips = Array.from({ length: count }, (_, i) => {
    const slot = 100 / count;
    const left = slot * i + slot * (0.15 + rand() * 0.7);
    const w = 5 + rand() * 9;
    const l = maxLength * (0.25 + rand() * 0.75);
    return {
      left,
      w: Math.round(w * 10) / 10,
      l: Math.round(l),
      delay: Math.round(rand() * 900),
      falls: rand() > 0.6,
      fallDelay: Math.round(rand() * 5000),
    };
  });

  return (
    <div aria-hidden="true" className={`pointer-events-none relative ${className}`}>
      {band && (
        <div
          className="absolute inset-x-0 top-0 h-[5px] rounded-b-full"
          style={{ background: "var(--blood)" }}
        />
      )}
      {drips.map((d, i) => (
        <div
          key={i}
          className="absolute top-0"
          style={{ left: `${d.left}%`, width: d.w, marginLeft: -d.w / 2 }}
        >
          <svg
            className="blood-drip block overflow-visible"
            width={d.w}
            height={d.l}
            viewBox={`0 0 ${d.w} ${d.l}`}
            style={{ animationDelay: `${d.delay}ms` }}
          >
            <path d={dripPath(d.w, d.l)} style={{ fill: "var(--blood)" }} />
            <ellipse
              cx={d.w * 0.36}
              cy={d.l - d.w * 0.75}
              rx={d.w * 0.14}
              ry={d.w * 0.22}
              fill="rgba(255,255,255,0.28)"
            />
          </svg>
          {d.falls && (
            <span
              className="blood-drop-fall absolute left-1/2 block rounded-full"
              style={{
                top: d.l - 2,
                width: d.w * 0.55,
                height: d.w * 0.7,
                marginLeft: (-d.w * 0.55) / 2,
                background: "var(--blood)",
                animationDelay: `${d.fallDelay}ms`,
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
