import { seeded } from "./random";

type Props = { text: string; className?: string; seed?: number };

/** A comic-book sound-effect burst: a spiky yellow star with the word in it. */
export default function ComicBurst({ text, className = "w-36", seed = 7 }: Props) {
  const rand = seeded(seed);
  const points = Array.from({ length: 22 }, (_, i) => {
    const angle = (i / 22) * Math.PI * 2;
    const reach = i % 2 ? 0.7 + rand() * 0.08 : 0.92 + rand() * 0.08;
    return `${(120 + Math.cos(angle) * 116 * reach).toFixed(1)},${(80 + Math.sin(angle) * 76 * reach).toFixed(1)}`;
  }).join(" ");

  return (
    <svg aria-hidden="true" viewBox="0 0 240 160" className={`comic-burst ${className}`}>
      <polygon points={points} fill="#ffd23f" stroke="#0b0d14" strokeWidth="5" strokeLinejoin="round" />
      <text
        x="120"
        y="98"
        textAnchor="middle"
        fontSize="50"
        fontWeight="900"
        fontStyle="italic"
        letterSpacing="1"
        fill="#d7232f"
        stroke="#0b0d14"
        strokeWidth="2.5"
        paintOrder="stroke"
        transform="rotate(-6 120 80)"
      >
        {text}
      </text>
    </svg>
  );
}
