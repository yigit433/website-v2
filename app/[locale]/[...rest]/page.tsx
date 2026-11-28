import { notFound } from "next/navigation";

// Unknown paths under a locale (e.g. /tr/olmayan-sayfa) would otherwise fall
// through to the root not-found page, which has no layout, theme or
// translations. Calling notFound() here renders the localized [locale]/not-found.
export default function CatchAllPage() {
  notFound();
}
