"use client";

import { useLocale, useTranslations } from "next-intl";

import { experience, isCurrentGroup, isCurrentRole } from "@/data/experience";
import { formatMonth } from "@/lib/format_month";
import CompanyLogo from "@/components/Home/CompanyLogo";

/** Ongoing positions, grouped by company, derived from the experience data. */
export default function CurrentRoles() {
  const t = useTranslations("AboutMe");
  const tExp = useTranslations("Experience");
  const locale = useLocale();

  const groups = experience.filter(isCurrentGroup).map((group) => {
    const roles = group.roles.filter(isCurrentRole);
    const since = roles.map((r) => r.start).sort()[0];
    return { group, roles, since };
  });

  if (groups.length === 0) return null;

  return (
    <div className="card p-7 md:p-8">
      <h2 className="display text-xl md:text-2xl">{t("currentRolesTitle")}</h2>

      <ul className="mt-5 divide-y divide-[color:var(--card-border)]">
        {groups.map(({ group, roles, since }) => (
          <li key={group.company} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
            <CompanyLogo group={group} />
            <div className="min-w-0 flex-1">
              <p className="text-[15px] font-semibold tracking-tight text-[color:var(--foreground)] text-pretty">
                {roles.map((r) => tExp(`roles.${r.key}.title`)).join(" · ")}
              </p>
              <p className="mt-0.5 text-sm text-[color:var(--muted-foreground)]">
                {group.company}
              </p>
            </div>
            <span className="hidden sm:inline text-xs font-medium tabular tracking-wide text-[color:var(--accent)] whitespace-nowrap">
              {formatMonth(since, locale)} – {tExp("present")}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
