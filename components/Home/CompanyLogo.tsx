import Image from "next/image";
import { Briefcase } from "lucide-react";

import type { ExperienceGroup } from "@/data/experience";

/** 40px company tile: the logo on a white backdrop, or a briefcase icon when there is none. */
export default function CompanyLogo({ group }: { group: ExperienceGroup }) {
  if (!group.logo) {
    return (
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[color:var(--accent-soft)] text-[color:var(--accent)]">
        <Briefcase className="w-[18px] h-[18px]" strokeWidth={1.75} />
      </span>
    );
  }

  return (
    <span
      className={`relative h-10 w-10 shrink-0 overflow-hidden rounded-xl ring-1 ring-[color:var(--card-border)] ${
        group.logoFullBleed ? "" : "bg-white"
      }`}
    >
      <Image
        src={group.logo}
        alt=""
        fill
        sizes="40px"
        className={group.logoFullBleed ? "object-cover" : "object-contain p-1"}
      />
    </span>
  );
}
