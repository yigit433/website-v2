/** Formats a "YYYY-MM" string as a short localized month, e.g. "Eki 2026" / "Oct 2026". */
export function formatMonth(value: string, locale: string): string {
  const [year, month] = value.split("-").map(Number);
  return new Intl.DateTimeFormat(locale, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(Date.UTC(year, month - 1, 1)));
}
