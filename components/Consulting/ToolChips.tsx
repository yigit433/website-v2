import { consultingTools } from "@/data/consulting";

/** The software used for consulting work, as small pills. */
export default function ToolChips({ label, className = "" }: { label: string; className?: string }) {
  return (
    <ul aria-label={label} className={`flex flex-wrap gap-2 ${className}`}>
      {consultingTools.map((tool) => (
        <li
          key={tool}
          className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-[color:var(--accent)] bg-[color:var(--accent-soft)] border border-[color:var(--accent-ring)]"
        >
          {tool}
        </li>
      ))}
    </ul>
  );
}
