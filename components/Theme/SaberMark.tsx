type Props = {
  className?: string;
  /** Use muted colours (past items, inactive states). */
  muted?: boolean;
};

/** Small diagonal energy blade, used as a marker (navbar, skin picker, cards). */
export default function SaberMark({ className = "w-4 h-4", muted = false }: Props) {
  const blade = muted ? "var(--color-grey)" : "var(--saber, #ff2a2a)";
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" strokeLinecap="round">
      <path d="M9.5 14.5 21 3" stroke={blade} strokeWidth="4.5" opacity={muted ? 0.35 : 0.45} />
      <path d="M9.5 14.5 21 3" stroke={muted ? "var(--color-grey)" : "var(--saber-core, #fff4f4)"} strokeWidth="1.8" />
      <path d="M3.5 20.5 9.5 14.5" stroke="#7c818b" strokeWidth="3.4" />
      <path d="M5 19l1.2-1.2M6.6 17.4l1.2-1.2" stroke="#24262c" strokeWidth="1" />
    </svg>
  );
}
