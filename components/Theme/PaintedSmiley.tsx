import { blobPath, dripPath, seeded } from "./random";

type Props = {
  seed?: number;
  /** Paint runs down from the strokes. */
  drips?: boolean;
  className?: string;
};

/** A smiley face brush-painted in red, with paint running from the strokes. */
export default function PaintedSmiley({ seed = 1, drips = true, className = "w-40" }: Props) {
  const rand = seeded(seed);
  const ring = blobPath(rand, 100, 100, 76, 22, 0.035);
  const ringEcho = blobPath(rand, 100, 101, 73, 18, 0.05);
  const eyeL = blobPath(rand, 74, 78, 10, 8, 0.22, 0.75);
  const eyeR = blobPath(rand, 126, 77, 10, 8, 0.22, 0.75);
  const j = () => (rand() - 0.5) * 6;
  const smile = `M${52 + j()} ${118 + j()} Q100 ${170 + j()} ${148 + j()} ${116 + j()}`;

  // [x, y, width, length]: the ring's lower edge, the smile and one eye
  const runs = drips
    ? [
        [84, 172, 7, 34 + rand() * 18],
        [108, 173, 9, 22 + rand() * 26],
        [124, 168, 6, 16 + rand() * 14],
        [99, 140, 6, 14 + rand() * 12],
        [74, 85, 5, 10 + rand() * 8],
      ]
    : [];

  return (
    <svg aria-hidden="true" viewBox="0 0 200 230" className={className} style={{ color: "var(--smiley)" }}>
      <path d={ring} fill="none" stroke="currentColor" strokeWidth="10" strokeLinejoin="round" />
      <path d={ringEcho} fill="none" stroke="currentColor" strokeWidth="3" opacity="0.5" />
      <path d={eyeL} fill="currentColor" />
      <path d={eyeR} fill="currentColor" />
      <path d={smile} fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
      {runs.map(([x, y, w, l], i) => (
        <path
          key={i}
          d={dripPath(w, Math.round(l))}
          transform={`translate(${x - w / 2} ${y - 3})`}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}
