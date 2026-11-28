type Props = {
  className?: string;
  /** Use the muted colour for past/inactive items. */
  muted?: boolean;
};

/** Teardrop marker used instead of round timeline dots. */
export default function BloodDrop({ className = "w-3 h-4", muted = false }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 32" className={className}>
      <path
        d="M12 0C12 0 2 12.6 2 20.2a10 10 0 0 0 20 0C22 12.6 12 0 12 0Z"
        style={{ fill: muted ? "var(--color-grey)" : "var(--blood)" }}
      />
      {!muted && <ellipse cx="8.6" cy="21" rx="2.2" ry="3.4" fill="rgba(255,255,255,0.35)" />}
    </svg>
  );
}
