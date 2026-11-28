import { seeded } from "./random";

const round = (n: number) => Math.round(n * 10) / 10;

type Props = { seed: number; count?: number };

/**
 * A fixed starfield behind the page (Rick and Morty, Star Wars). Still stars
 * are painted once in one SVG; every fifth star twinkles as a tiny HTML dot,
 * because fading a <circle> would repaint the whole full-screen SVG on every
 * frame while fading an element is a compositor opacity change.
 */
export default function Starfield({ seed, count = 90 }: Props) {
  const rand = seeded(seed);
  const stars = Array.from({ length: count }, (_, i) => ({
    cx: round(rand() * 1440),
    cy: round(rand() * 900),
    r: round(0.6 + rand() * 1.6),
    twinkle: i % 5 === 0,
    delay: round(rand() * 4),
  }));

  return (
    <>
      <svg
        className="starfield pointer-events-none fixed inset-0 -z-10 h-full w-full"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        {stars
          .filter((s) => !s.twinkle)
          .map((s, i) => (
            <circle key={i} cx={s.cx} cy={s.cy} r={s.r} />
          ))}
      </svg>
      <div className="starfield pointer-events-none fixed inset-0 -z-10">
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
    </>
  );
}
