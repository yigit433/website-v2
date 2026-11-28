import { seeded } from "./random";

const round = (n: number) => Math.round(n * 10) / 10;

/** Fixed background for the Rick and Morty skin: a starfield and a faint ringed planet. */
export default function PortalBackdrop() {
  const rand = seeded(137);
  const stars = Array.from({ length: 90 }, (_, i) => ({
    cx: round(rand() * 1440),
    cy: round(rand() * 900),
    r: round(0.6 + rand() * 1.6),
    twinkle: i % 5 === 0,
    delay: round(rand() * 4),
  }));

  return (
    <div aria-hidden="true" className="skin-portal">
      {/* Still stars: painted once. */}
      <svg
        className="portal-stars pointer-events-none fixed inset-0 -z-10 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        {stars
          .filter((s) => !s.twinkle)
          .map((s, i) => (
            <circle key={i} cx={s.cx} cy={s.cy} r={s.r} />
          ))}
      </svg>
      {/* Twinkling stars are tiny HTML dots: fading one is a compositor
          opacity change, while fading a <circle> would repaint the whole
          full-screen SVG on every frame. */}
      <div className="portal-stars pointer-events-none fixed inset-0 -z-10">
        {stars
          .filter((s) => s.twinkle)
          .map((s, i) => (
            <span
              key={i}
              className="star-twinkle absolute rounded-full bg-current"
              style={{
                left: `${(s.cx / 1440) * 100}%`,
                top: `${(s.cy / 900) * 100}%`,
                width: s.r * 2,
                height: s.r * 2,
                animationDelay: `${s.delay}s`,
              }}
            />
          ))}
      </div>

      <svg
        className="planet-watermark pointer-events-none fixed bottom-6 left-4 -z-10 w-[min(34vw,340px)]"
        viewBox="0 0 220 140"
        style={{ color: "var(--portal)" }}
      >
        <g fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
          {/* back half of the ring, then the planet, then the front half */}
          <path d="M28 82c-14-12 30-34 82-38s92 6 84 22" opacity="0.55" />
          <circle cx="110" cy="72" r="44" fill="var(--background)" />
          <path d="M66 60c16 6 40 8 70 2M70 88c20 4 44 2 64-6" opacity="0.6" />
          <path d="M194 66c8 16-34 34-86 38s-92-6-80-22" />
        </g>
        <circle cx="24" cy="128" r="3.5" fill="currentColor" />
      </svg>
    </div>
  );
}
