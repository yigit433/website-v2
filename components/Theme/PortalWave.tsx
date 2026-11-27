import { useId } from "react";

/** A glowing wave of portal energy, used to underline headings. */
export default function PortalWave({ className = "h-3 w-28" }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  // Two periods of a sine wave across the box, stretched to whatever width it gets.
  const points = Array.from({ length: 33 }, (_, i) => {
    const x = (i / 32) * 120;
    const y = 6 + Math.sin((i / 32) * Math.PI * 4) * 3.6;
    return `${i === 0 ? "M" : "L"}${Math.round(x * 10) / 10} ${Math.round(y * 10) / 10}`;
  }).join("");

  return (
    <svg aria-hidden="true" viewBox="0 0 120 12" preserveAspectRatio="none" className={`portal-wave ${className}`}>
      <defs>
        {/* A bright spark that keeps travelling along the wave */}
        <linearGradient id={`${uid}-spark`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="30" y2="0">
          <stop offset="0%" stopColor="#f4ffd0" stopOpacity="0" />
          <stop offset="50%" stopColor="#f4ffd0" stopOpacity="1" />
          <stop offset="100%" stopColor="#f4ffd0" stopOpacity="0" />
          <animateTransform
            attributeName="gradientTransform"
            type="translate"
            from="-30 0"
            to="150 0"
            dur="2.6s"
            repeatCount="indefinite"
          />
        </linearGradient>
      </defs>
      <path d={points} fill="none" stroke="var(--portal)" strokeWidth="2.6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <path
        d={points}
        className="portal-wave-spark"
        fill="none"
        stroke={`url(#${uid}-spark)`}
        strokeWidth="2.6"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
