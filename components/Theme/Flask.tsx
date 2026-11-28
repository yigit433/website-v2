/** An Erlenmeyer flask of green liquid with bubbles rising through it. */
export default function Flask({ className = "w-16" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 64 80" className={className}>
      <defs>
        <clipPath id="flask-body">
          <path d="M24 6h16v20l18 40c2 5-1 10-7 10H13c-6 0-9-5-7-10l18-40Z" />
        </clipPath>
      </defs>
      {/* liquid */}
      <g clipPath="url(#flask-body)">
        <rect x="0" y="44" width="64" height="40" fill="#5bc463" opacity="0.85" />
        <path d="M0 46c8-3 16 3 24 0s16-3 24 0 12 2 16 0V44H0Z" fill="#8be08f" opacity="0.7" />
        {[
          [22, 70, 2.2, 0],
          [32, 66, 3, 0.8],
          [41, 72, 1.8, 1.4],
          [28, 74, 1.5, 2],
        ].map(([cx, cy, r, d]) => (
          <circle
            key={`${cx}-${cy}`}
            className="flask-bubble"
            style={{ animationDelay: `${d}s` }}
            cx={cx}
            cy={cy}
            r={r}
            fill="#eaffea"
          />
        ))}
      </g>
      {/* glass */}
      <path
        d="M24 6h16v20l18 40c2 5-1 10-7 10H13c-6 0-9-5-7-10l18-40Z"
        fill="rgba(255,255,255,0.12)"
        stroke="var(--foreground)"
        strokeOpacity="0.55"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M21 6h22" stroke="var(--foreground)" strokeOpacity="0.55" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M28 30 16 58" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
