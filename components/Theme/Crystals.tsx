import { seeded } from "./random";

type Props = {
  seed?: number;
  /** Number of shards in the cluster. */
  count?: number;
  className?: string;
};

const round = (n: number) => Math.round(n * 10) / 10;

/** A fan of faceted blue crystal shards rising from a common base. */
export default function Crystals({ seed = 1, count = 7, className = "w-28" }: Props) {
  const rand = seeded(seed);
  const baseX = 60;
  const baseY = 92;
  const shards = Array.from({ length: count }, (_, i) => {
    const spread = count > 1 ? i / (count - 1) - 0.5 : 0;
    const angle = (spread * 100 + (rand() - 0.5) * 18) * (Math.PI / 180);
    const len = 34 + rand() * 42;
    const half = 6 + rand() * 6;
    const ox = baseX + spread * 46 + (rand() - 0.5) * 8;
    const tipX = ox + Math.sin(angle) * len;
    const tipY = baseY - Math.cos(angle) * len;
    // perpendicular for the shard's width
    const px = Math.cos(angle) * half;
    const py = Math.sin(angle) * half;
    const midX = ox + Math.sin(angle) * len * 0.62;
    const midY = baseY - Math.cos(angle) * len * 0.62;
    return {
      left: `${round(ox)},${round(baseY)} ${round(midX - px)},${round(midY - py)} ${round(tipX)},${round(tipY)}`,
      right: `${round(ox)},${round(baseY)} ${round(midX + px)},${round(midY + py)} ${round(tipX)},${round(tipY)}`,
    };
  });

  return (
    <svg aria-hidden="true" viewBox="0 0 120 100" className={className}>
      <ellipse cx="60" cy="93" rx="40" ry="5" fill="#000" opacity="0.18" />
      {shards.map((s, i) => (
        <g key={i}>
          <polygon points={s.left} fill="#bdf1ff" />
          <polygon points={s.right} fill="#2f9fd0" />
          <polygon points={s.left} fill="none" stroke="#e8fbff" strokeWidth="0.6" opacity="0.8" />
        </g>
      ))}
    </svg>
  );
}
