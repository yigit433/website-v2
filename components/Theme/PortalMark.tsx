type Props = {
  className?: string;
  /** Use the muted colour for past/inactive items. */
  muted?: boolean;
  /** Spiral colour; defaults to the portal colour. */
  color?: string;
};

/** Small portal swirl (a ring with a spiral inside) for icons and timelines. */
export default function PortalMark({ className = "w-4 h-4", muted = false, color }: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      style={{ color: color ?? (muted ? "var(--color-grey)" : "var(--portal)") }}
    >
      <circle cx="12" cy="12" r="10.2" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="2" />
      <path
        d="M12 12a1.5 1.5 0 0 1 3 0a3 3 0 0 1-6 0a4.5 4.5 0 0 1 9 0a6 6 0 0 1-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
