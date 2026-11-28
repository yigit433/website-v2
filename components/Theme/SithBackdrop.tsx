import Starfield from "./Starfield";

/**
 * Fixed background for the Star Wars skin: a starfield and a planet in
 * eclipse low on the horizon, its rim lit red. Static, painted once.
 */
export default function SithBackdrop() {
  return (
    <div aria-hidden="true" className="skin-sith">
      <Starfield seed={433} count={110} />
      <svg
        className="sith-planet pointer-events-none fixed -z-10 -right-[8vw] -bottom-[22vw] w-[52vw] max-w-[720px]"
        viewBox="0 0 200 200"
      >
        <defs>
          <radialGradient id="sith-planet-rim" cx="0.46" cy="0.46" r="0.54">
            <stop offset="86%" stopColor="var(--saber)" stopOpacity="0" />
            <stop offset="95%" stopColor="var(--saber)" stopOpacity="0.55" />
            <stop offset="100%" stopColor="var(--saber)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="99" fill="url(#sith-planet-rim)" />
        {/* The dark side of the planet, nudged down-right so only a crescent of light shows. */}
        <circle cx="104" cy="104" r="90" fill="var(--background)" />
      </svg>
    </div>
  );
}
