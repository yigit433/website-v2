/** A cup of tea on its saucer, with steam rising. */
export default function TeaCup({ className = "w-20" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 72" className={className}>
      {/* steam */}
      {[26, 36, 46].map((x, i) => (
        <path
          key={x}
          className="tea-steam"
          style={{ animationDelay: `${i * 0.7}s` }}
          d={`M${x} 26c-4-4 4-7 0-11s4-7 0-10`}
          fill="none"
          stroke="var(--muted-foreground)"
          strokeWidth="1.6"
          strokeLinecap="round"
          opacity="0.7"
        />
      ))}
      {/* saucer */}
      <ellipse cx="38" cy="62" rx="32" ry="7" fill="#fbf6ec" stroke="#3a2d24" strokeOpacity="0.35" />
      <ellipse cx="38" cy="61" rx="16" ry="3" fill="#000" opacity="0.08" />
      {/* handle */}
      <path d="M59 38c9-1 11 10 2 13" fill="none" stroke="#fbf6ec" strokeWidth="4" strokeLinecap="round" />
      <path d="M59 38c9-1 11 10 2 13" fill="none" stroke="#3a2d24" strokeOpacity="0.35" strokeWidth="1" />
      {/* cup */}
      <path d="M14 32h48c0 14-9 27-24 27S14 46 14 32Z" fill="#fbf6ec" stroke="#3a2d24" strokeOpacity="0.35" />
      <ellipse cx="38" cy="32" rx="24" ry="5" fill="#fbf6ec" stroke="#3a2d24" strokeOpacity="0.35" />
      <ellipse cx="38" cy="32.6" rx="20.5" ry="3.6" fill="#8a5a2b" />
      <ellipse cx="33" cy="32" rx="7" ry="1.2" fill="#ffffff" opacity="0.25" />
      {/* gold rim band */}
      <path d="M16.5 38h43" stroke="var(--honey, #c8913a)" strokeWidth="1.4" opacity="0.8" />
    </svg>
  );
}
