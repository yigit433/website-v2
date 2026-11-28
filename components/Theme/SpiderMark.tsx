type Props = {
  className?: string;
  /** Use muted colours (past items, inactive states). */
  muted?: boolean;
};

// One side's legs, body to knee to foot; the other side mirrors them.
const LEGS = [
  [10.2, 8.8, 6.2, 4.8, 4.2, 1.4],
  [9.7, 10.6, 5, 8.6, 1.4, 6.8],
  [9.7, 12.6, 5, 13.8, 1.4, 17],
  [10.2, 14.6, 6.4, 18.4, 4.4, 22.6],
];

/**
 * A little spider seen from above: red body, blue head, eight legs in
 * currentColor. Used as a marker (navbar, skin picker, cards) and for the
 * spiders that dangle on threads.
 */
export default function SpiderMark({ className = "w-4 h-4", muted = false }: Props) {
  const legs = LEGS.flatMap(([x1, y1, x2, y2, x3, y3]) => [
    `M${x1} ${y1}L${x2} ${y2}L${x3} ${y3}`,
    `M${24 - x1} ${y1}L${24 - x2} ${y2}L${24 - x3} ${y3}`,
  ]).join("");

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className}>
      <path
        d={legs}
        fill="none"
        stroke={muted ? "var(--color-grey)" : "var(--spider-legs, currentColor)"}
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="12" cy="15.4" rx="3.7" ry="4.7" fill={muted ? "var(--color-grey)" : "var(--spider-red, #e23b46)"} />
      <circle cx="12" cy="9.2" r="2.7" fill={muted ? "var(--color-grey)" : "var(--spider-blue, #4f7dff)"} />
      {!muted && (
        <path d="M10.9 8.6h.01M13.1 8.6h.01" stroke="#fff" strokeWidth="1.1" strokeLinecap="round" />
      )}
    </svg>
  );
}
