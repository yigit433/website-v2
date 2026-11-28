type Props = {
  className?: string;
  /** Use the muted colour for past/inactive items. */
  muted?: boolean;
};

const SPOKES = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);
const ring = (r: number) =>
  SPOKES.map((a, i) => `${i ? "L" : "M"}${(9 + Math.cos(a) * r).toFixed(2)} ${(9 + Math.sin(a) * r).toFixed(2)}`).join("") + "Z";

/** A small round web, the Spider-Man skin's timeline marker. */
export default function WebMark({ className = "w-4 h-4", muted = false }: Props) {
  const color = muted ? "var(--color-grey)" : "var(--spider-red, #e23b46)";
  const spokes = SPOKES.map((a) => `M9 9L${(9 + Math.cos(a) * 8).toFixed(2)} ${(9 + Math.sin(a) * 8).toFixed(2)}`).join("");
  return (
    <svg aria-hidden="true" viewBox="0 0 18 18" className={className} fill="none" stroke={color} strokeLinejoin="round">
      <circle cx="9" cy="9" r="8.2" strokeWidth="1.4" />
      <path d={spokes} strokeWidth="0.9" />
      <path d={`${ring(5.4)}${ring(2.8)}`} strokeWidth="0.9" />
    </svg>
  );
}
