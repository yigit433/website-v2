/** A generic energy-blade hilt: pommel, ridged grip, red stud, emitter. */
export function SaberHilt({ className = "h-3 w-auto" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 12" className={className}>
      <rect x="0" y="3.5" width="3" height="5" rx="1" fill="#4a4e57" />
      <rect x="3" y="2.5" width="15" height="7" rx="1" fill="#24262c" />
      <path d="M6 2.5v7M9 2.5v7M12 2.5v7M15 2.5v7" stroke="#5e636d" strokeWidth="1" />
      <rect x="15.5" y="1" width="2.5" height="1.6" rx="0.4" fill="#d8202a" />
      <rect x="18" y="1.5" width="11" height="9" rx="1.2" fill="#7c818b" />
      <rect x="18" y="2.5" width="11" height="1.2" fill="#c3c7ce" opacity="0.6" />
      <rect x="29" y="3" width="3" height="6" fill="#2b2d33" />
    </svg>
  );
}

type Props = {
  /** Size of the whole saber; the hilt takes the height, the beam the rest. */
  className?: string;
  /** Sputter instead of humming (a damaged blade). */
  flicker?: boolean;
};

/**
 * A red energy blade with its hilt (Star Wars skin). The beam ignites out of
 * the hilt whenever it appears and then hums; see .saber-beam in globals.css.
 */
export default function Saber({ className = "h-3 w-32", flicker = false }: Props) {
  return (
    <div aria-hidden="true" className={`flex items-center ${className}`}>
      <SaberHilt className="h-full w-auto shrink-0" />
      <div className={`flex flex-1 items-center self-stretch ${flicker ? "saber-flicker" : "saber-hum"}`}>
        <div className="saber-beam h-[42%] w-full" />
      </div>
    </div>
  );
}
