/** Height of a quadratic strand from (2, 3) to (118, 3) that sags to `sag` in the middle. */
const strandY = (t: number, sag: number) => 3 + 4 * (sag - 3) * t * (1 - t);

/**
 * A strand of web, anchored at both ends, used to underline headings. It
 * shoots out from the left when it appears.
 */
export default function WebStrand({ className = "h-3 w-28" }: { className?: string }) {
  const cross = [0.2, 0.36, 0.52, 0.68, 0.84]
    .map((t) => {
      const x = 2 + 116 * t;
      return `M${x.toFixed(1)} ${strandY(t, 4.6).toFixed(2)}L${(x + 5).toFixed(1)} ${strandY(t + 0.043, 8.4).toFixed(2)}`;
    })
    .join("");

  return (
    <div aria-hidden="true" className={`web-strand ${className}`}>
      <svg viewBox="0 0 120 12" preserveAspectRatio="none" className="block h-full w-full" fill="none" strokeLinecap="round">
        <g stroke="var(--web)">
          <path d="M2 3Q60 13.8 118 3" strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
          <path d="M2 3Q60 6.2 118 3" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <path d={cross} strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        </g>
        {/* Where the strand sticks: a red blob at each end. */}
        <circle cx="2" cy="3" r="2" fill="var(--spider-red)" />
        <circle cx="118" cy="3" r="2" fill="var(--spider-red)" />
      </svg>
    </div>
  );
}
