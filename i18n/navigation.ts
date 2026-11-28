/**
 * Locale-aware navigation for the app. `Link` and `useRouter` are wrapped so
 * every page change plays the active skin's transition; the rest comes
 * straight from next-intl.
 */
export { redirect, usePathname, getPathname } from "./base-navigation";
export { Link, useRouter } from "./transition-navigation";
