/** A little flying saucer bobbing in place, with blinking lights. */
export default function Saucer({ className = "w-20" }: { className?: string }) {
  const lights = [26, 40, 54, 68, 82];

  return (
    <svg aria-hidden="true" viewBox="0 0 108 64" className={`saucer ${className}`}>
      {/* tractor-beam glow */}
      <path d="M40 40h28l14 22H26Z" fill="var(--portal-bright)" opacity="0.16" />
      {/* glass dome */}
      <path d="M33 30a21 18 0 0 1 42 0Z" fill="var(--portal-cyan)" fillOpacity="0.4" stroke="var(--foreground)" strokeOpacity="0.5" strokeWidth="1.6" />
      <path d="M42 20a12 10 0 0 1 10-6" fill="none" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="2.2" strokeLinecap="round" />
      {/* hull */}
      <ellipse cx="54" cy="34" rx="46" ry="11" fill="#b7c0cc" />
      <ellipse cx="54" cy="31" rx="46" ry="8" fill="#dbe2ea" />
      <ellipse cx="54" cy="38" rx="24" ry="5" fill="#7d8796" />
      <ellipse cx="54" cy="34" rx="46" ry="11" fill="none" stroke="var(--foreground)" strokeOpacity="0.45" strokeWidth="1.6" />
      {lights.map((x, i) => (
        <circle
          key={x}
          className="saucer-light"
          style={{ animationDelay: `${(i * 0.25).toFixed(2)}s` }}
          cx={x}
          cy={35}
          r={2.6}
          fill={i % 2 ? "#f6e05e" : "var(--portal-bright)"}
        />
      ))}
    </svg>
  );
}
