type Props = {
  className?: string;
  /** Use the muted colour for past/inactive items. */
  muted?: boolean;
};

/** Benzene-ring marker (hexagon with an aromatic circle) for timelines. */
export default function HexMark({ className = "w-4 h-4", muted = false }: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      style={{ color: muted ? "var(--color-grey)" : "var(--accent)" }}
    >
      <path
        d="M12 2.2 20.5 7.1v9.8L12 21.8 3.5 16.9V7.1Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="4.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}
