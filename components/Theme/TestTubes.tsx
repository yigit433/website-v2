/** A rack of three test tubes with coloured liquids and rising bubbles. */
export default function TestTubes({ className = "w-24" }: { className?: string }) {
  const tubes = [
    { x: 24, level: 46, color: "#5bc463", light: "#9be39f" },
    { x: 52, level: 34, color: "#e9c43b", light: "#f6e08a" },
    { x: 80, level: 52, color: "#46b9e6", light: "#9fdcf5" },
  ];

  return (
    <svg aria-hidden="true" viewBox="0 0 104 112" className={className}>
      <defs>
        {tubes.map((t, i) => (
          <clipPath key={i} id={`tube-${i}`}>
            <path d={`M${t.x - 8} 10h16v74a8 8 0 0 1-16 0Z`} />
          </clipPath>
        ))}
      </defs>

      {/* rack: back rail, legs and base */}
      <rect x="4" y="96" width="96" height="8" rx="2" fill="#5b4632" />
      <rect x="8" y="40" width="6" height="58" rx="1.5" fill="#6b5339" />
      <rect x="90" y="40" width="6" height="58" rx="1.5" fill="#6b5339" />

      {tubes.map((t, i) => (
        <g key={i}>
          {/* liquid + bubbles, clipped to the tube */}
          <g clipPath={`url(#tube-${i})`}>
            <rect x={t.x - 8} y={t.level} width="16" height="60" fill={t.color} />
            <rect x={t.x - 8} y={t.level} width="16" height="3" fill={t.light} />
            {[0, 1, 2].map((b) => (
              <circle
                key={b}
                className="flask-bubble"
                style={{ animationDelay: `${(i * 0.5 + b * 0.8).toFixed(1)}s` }}
                cx={t.x - 3 + b * 3}
                cy={86 - b * 6}
                r={1.3 + (b % 2) * 0.6}
                fill="#ffffff"
                opacity="0.85"
              />
            ))}
          </g>
          {/* glass */}
          <path
            d={`M${t.x - 8} 10h16v74a8 8 0 0 1-16 0Z`}
            fill="rgba(255,255,255,0.12)"
            stroke="var(--foreground)"
            strokeOpacity="0.5"
            strokeWidth="1.6"
          />
          <path d={`M${t.x - 10} 10h20`} stroke="var(--foreground)" strokeOpacity="0.5" strokeWidth="2.2" strokeLinecap="round" />
          <path d={`M${t.x - 4.5} 18v58`} stroke="#ffffff" strokeOpacity="0.4" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}

      {/* front rail holding the tubes */}
      <rect x="4" y="44" width="96" height="9" rx="2" fill="#7a5f40" />
      <rect x="4" y="44" width="96" height="2.5" rx="1.2" fill="#9a7b55" />
    </svg>
  );
}
