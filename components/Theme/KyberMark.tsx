type Props = {
  className?: string;
  /** Use the muted colour for past/inactive items. */
  muted?: boolean;
};

/** A glowing red crystal, the Star Wars skin's timeline marker. */
export default function KyberMark({ className = "w-4 h-4", muted = false }: Props) {
  const color = muted ? "var(--color-grey)" : "var(--saber, #ff2a2a)";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 18 18"
      className={className}
      style={muted ? undefined : { filter: "drop-shadow(0 0 4px var(--saber, #ff2a2a))" }}
    >
      <path d="M9 1.5 14.5 7 9 16.5 3.5 7Z" fill={color} />
      <path d="M3.5 7h11M9 1.5 7 7l2 9.5L11 7Z" fill="none" stroke="#fff" strokeOpacity={muted ? 0.25 : 0.45} strokeWidth="0.8" />
    </svg>
  );
}
