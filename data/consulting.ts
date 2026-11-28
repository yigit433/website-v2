import { BrainCircuit, ChartColumnBig, ClipboardList, GraduationCap, type LucideIcon } from "lucide-react";

/**
 * Statistics consulting: what's offered, with which tools, and how a job runs.
 * The texts live in messages under "Consulting" (services.<id>, steps.<id>);
 * add an id here and its texts there to list a new one.
 */
export const consultingServices: { id: string; icon: LucideIcon }[] = [
  { id: "academic", icon: GraduationCap },
  { id: "survey", icon: ClipboardList },
  { id: "business", icon: ChartColumnBig },
  { id: "modelling", icon: BrainCircuit },
];

/** Software names, shown as-is in every language. */
export const consultingTools = ["SPSS", "R", "Python", "Excel"];

export const consultingSteps = ["call", "plan", "analysis", "delivery"];
