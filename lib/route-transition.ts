/**
 * A tiny hand-off between whatever starts a navigation (links, router calls)
 * and the themed overlay that animates it. The overlay registers itself; if
 * nothing is registered (tests, or before hydration) navigation just happens.
 */
type Handler = (navigate: () => void) => void;

let handler: Handler | null = null;

/** Called by the overlay. Returns a function that unregisters it. */
export function registerRouteTransition(next: Handler) {
  handler = next;
  return () => {
    if (handler === next) handler = null;
  };
}

/**
 * Ask for a page transition. `navigate` performs the actual route change and
 * is called once the overlay has covered the page (or right away when there
 * is no overlay, or the visitor prefers reduced motion).
 */
export function requestRouteTransition(navigate: () => void) {
  if (handler) handler(navigate);
  else navigate();
}
