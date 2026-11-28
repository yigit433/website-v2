/** Yellow and black hazmat warning tape, used to underline headings. */
export default function HazardStripe({ className = "h-2 w-28" }: { className?: string }) {
  return <div aria-hidden="true" className={`hazard-stripe ${className}`} />;
}
