type Props = {
  className?: string;
  /** Use the muted colour for past/inactive items. */
  muted?: boolean;
};

/** Small hand-drawn smiley used as a marker (timeline, navbar). */
export default function SmileyMark({ className = "w-4 h-4", muted = false }: Props) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={className}
      style={{ color: muted ? "var(--color-grey)" : "var(--smiley)" }}
    >
      <path
        d="M12 2.4c5.4-.2 9.7 4.1 9.6 9.5-.1 5.4-4.3 9.8-9.7 9.7C6.6 21.5 2.3 17.2 2.4 11.9 2.5 6.7 6.7 2.6 12 2.4Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      <ellipse cx="8.7" cy="9.4" rx="1.4" ry="1.9" fill="currentColor" />
      <ellipse cx="15.3" cy="9.2" rx="1.4" ry="1.9" fill="currentColor" />
      <path
        d="M6.9 13.6c1.6 3.6 8.4 3.9 10.3-.2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}
