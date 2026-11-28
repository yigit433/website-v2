import { useLocale } from "next-intl";
import { FileText, ArrowDown, ArrowUpRight } from "lucide-react";

import Config from "@/yigit433.config";

type Variant = "primary" | "ghost" | "inline";

type Props = {
  label: string;
  variant?: Variant;
};

const isExternal = (href: string) => /^https?:\/\//i.test(href);

/** Resume for the given locale, falling back to English. */
export function getResumeHref(locale: string): string | undefined {
  return Config.resume?.[locale] ?? Config.resume?.en;
}

/** Props that open external resumes in a new tab and download local ones. */
export function resumeLinkProps(href: string) {
  return isExternal(href)
    ? { href, target: "_blank", rel: "noopener noreferrer" }
    : { href, download: true };
}

export default function ResumeLink({ label, variant = "ghost" }: Props) {
  const locale = useLocale();
  const href = getResumeHref(locale);
  if (!href) return null;

  const TrailingIcon = isExternal(href) ? ArrowUpRight : ArrowDown;

  if (variant === "inline") {
    return (
      <a
        {...resumeLinkProps(href)}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] transition-colors group"
      >
        <FileText className="w-4 h-4" strokeWidth={1.75} />
        {label}
        <TrailingIcon
          className="w-3.5 h-3.5 group-hover:translate-y-0.5 transition-transform"
          strokeWidth={2}
        />
      </a>
    );
  }

  const cls = variant === "primary" ? "btn btn-primary" : "btn";

  return (
    <a {...resumeLinkProps(href)} className={cls}>
      <FileText className="w-4 h-4" strokeWidth={1.75} />
      {label}
      <TrailingIcon className="w-3.5 h-3.5" strokeWidth={2} />
    </a>
  );
}
