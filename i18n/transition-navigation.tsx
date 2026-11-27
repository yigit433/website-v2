"use client";

import { forwardRef, useMemo, type ComponentPropsWithoutRef, type MouseEvent } from "react";
import { useRouter as useNextRouter } from "next/navigation";
import { useLocale } from "next-intl";

import * as base from "./base-navigation";
import { requestRouteTransition } from "@/lib/route-transition";

type LinkProps = ComponentPropsWithoutRef<typeof base.Link>;

/** True for a plain left click on a same-origin link to a different page. */
function isPageChange(e: MouseEvent<HTMLAnchorElement>) {
  const a = e.currentTarget;
  if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return false;
  if ((a.target && a.target !== "_self") || a.hasAttribute("download")) return false;
  const url = new URL(a.href, window.location.href);
  return url.origin === window.location.origin && url.pathname !== window.location.pathname;
}

/**
 * next-intl's Link, but a click that changes page waits for the transition
 * overlay to cover the screen before navigating. Modified clicks, new tabs
 * and same-page (hash) links behave exactly as before.
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function TransitionLink(
  { onClick, ...props },
  ref
) {
  const router = useNextRouter();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || !isPageChange(e)) return;

    e.preventDefault();
    const url = new URL(e.currentTarget.href, window.location.href);
    const href = url.pathname + url.search + url.hash;
    const options = props.scroll === undefined ? undefined : { scroll: props.scroll };
    requestRouteTransition(() => (props.replace ? router.replace(href, options) : router.push(href, options)));
  };

  return <base.Link ref={ref} {...props} onClick={handleClick} />;
});

/** next-intl's router; push/replace to another page (or locale) play the transition. */
export function useRouter() {
  const router = base.useRouter();
  const pathname = base.usePathname();
  const locale = useLocale();

  return useMemo(() => {
    type Href = Parameters<typeof router.push>[0];
    type Options = Parameters<typeof router.push>[1];

    const isSamePage = (href: Href, options: Options) => {
      const target = typeof href === "string" ? href : href.pathname;
      return target === pathname && (!options?.locale || options.locale === locale);
    };

    const wrap =
      (method: typeof router.push): typeof router.push =>
      (href, options) => {
        if (isSamePage(href, options)) return method(href, options);
        requestRouteTransition(() => method(href, options));
      };

    return { ...router, push: wrap(router.push), replace: wrap(router.replace) };
  }, [router, pathname, locale]);
}
