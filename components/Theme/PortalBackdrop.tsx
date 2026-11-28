import Starfield from "./Starfield";

/** Fixed background for the Rick and Morty skin: a starfield and a faint ringed planet. */
export default function PortalBackdrop() {
  return (
    <div aria-hidden="true" className="skin-portal">
      <Starfield seed={137} />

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
