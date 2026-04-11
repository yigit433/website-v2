import { FileText, ArrowDown } from "lucide-react";

import Config from "@/yigit433.config";

type Variant = "primary" | "ghost" | "inline";

type Props = {
  label: string;
  variant?: Variant;
};

export default function ResumeLink({ label, variant = "ghost" }: Props) {
  if (!Config.resumePath) return null;

  if (variant === "inline") {
    return (
      <a
        href={Config.resumePath}
        download
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] transition-colors group"
      >
        <FileText className="w-4 h-4" strokeWidth={1.75} />
        {label}
        <ArrowDown
          className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform"
          strokeWidth={2}
        />
      </a>
    );
  }

  const cls = variant === "primary" ? "btn btn-primary" : "btn";

  return (
    <a href={Config.resumePath} download className={cls}>
      <FileText className="w-4 h-4" strokeWidth={1.75} />
      {label}
      <ArrowDown className="w-3.5 h-3.5" strokeWidth={2} />
    </a>
  );
}
