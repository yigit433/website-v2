"use client";

import { useTranslations } from "next-intl";

const detailKeys = [
  { labelKey: "location", valueKey: "locationValue" },
  { labelKey: "education", valueKey: "educationValue" },
  { labelKey: "backendStack", valueKey: "backendStackValue" },
  { labelKey: "frontendStack", valueKey: "frontendStackValue" },
  { labelKey: "focusAreas", valueKey: "focusAreasValue" },
];

export default function DetailList() {
  const t = useTranslations("AboutMe.details");
  const tAbout = useTranslations("AboutMe");

  return (
    <div className="card p-7 md:p-8">
      <h2 className="display text-xl md:text-2xl">{tAbout("atAGlance")}</h2>
      <dl className="mt-5 divide-y divide-[color:var(--card-border)]">
        {detailKeys.map((item) => (
          <div key={item.labelKey} className="py-3.5 first:pt-0 last:pb-0">
            <dt className="text-[11px] font-medium uppercase tracking-wider text-[color:var(--muted-foreground)]">
              {t(item.labelKey)}
            </dt>
            <dd className="mt-1 text-sm md:text-[15px] font-medium text-[color:var(--foreground)] text-pretty">
              {t(item.valueKey)}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
