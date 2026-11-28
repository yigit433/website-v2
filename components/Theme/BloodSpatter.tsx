import { seeded, splatterShapes } from "./random";

// Clusters sit in the page corners so they frame content without
// sitting behind body text.
const clusters = [
  { x: 1330, y: 70, size: 46, seed: 11 },
  { x: 1215, y: 190, size: 14, seed: 12 },
  { x: 95, y: 800, size: 40, seed: 13 },
  { x: 250, y: 870, size: 12, seed: 14 },
  { x: 1390, y: 640, size: 18, seed: 15 },
];

/** Fixed, low-opacity blood spatter behind the whole site. */
export default function BloodSpatter() {
  return (
    <svg
      aria-hidden="true"
      className="blood-spatter skin-blood pointer-events-none fixed inset-0 -z-10 h-full w-full"
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
    >
      {clusters.map((c) => {
        const { main, drops, tails } = splatterShapes(seeded(c.seed), c.x, c.y, c.size);
        return (
          <g key={c.seed} style={{ fill: "var(--blood)" }}>
            <path d={main} />
            {tails.map((t, i) => (
              <ellipse
                key={`t${i}`}
                cx={t.cx}
                cy={t.cy}
                rx={t.rx}
                ry={t.ry}
                transform={`rotate(${t.rot} ${t.cx} ${t.cy})`}
              />
            ))}
            {drops.map((d, i) => (
              <circle key={`d${i}`} cx={d.cx} cy={d.cy} r={d.r} />
            ))}
          </g>
        );
      })}
    </svg>
  );
}
