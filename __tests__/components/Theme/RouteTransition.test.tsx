import { afterEach, beforeEach, describe, it, expect, vi } from "vitest";
import { act, render } from "@testing-library/react";

import RouteTransition, { COVER_MS, MIN_HOLD_MS, REVEAL_MS, SAFETY_MS } from "@/components/Theme/RouteTransition";
import { SkinProvider, type Skin } from "@/components/Theme/SkinProvider";
import { requestRouteTransition } from "@/lib/route-transition";

const nav = vi.hoisted(() => ({ pathname: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => nav.pathname }));

function stubReducedMotion(reduce: boolean) {
  vi.stubGlobal("matchMedia", (query: string) => ({ matches: reduce, media: query }));
}

function renderOverlay(skin: Skin = "default") {
  document.documentElement.dataset.skin = skin;
  // A fresh element each time, so a rerender reaches RouteTransition and it
  // reads the (mocked) new pathname, as a real route change would.
  const ui = () => (
    <SkinProvider>
      <RouteTransition />
    </SkinProvider>
  );
  const result = render(ui());
  return { ...result, rerender: () => result.rerender(ui()) };
}

const overlay = () => document.querySelector(".route-transition");

beforeEach(() => {
  vi.useFakeTimers();
  stubReducedMotion(false);
  nav.pathname = window.location.pathname;
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  delete document.documentElement.dataset.skin;
});

describe("RouteTransition", () => {
  it("covers the page, navigates, then uncovers once the route changes", () => {
    const { rerender } = renderOverlay();
    const navigate = vi.fn();

    act(() => requestRouteTransition(navigate));
    expect(overlay()).toHaveAttribute("data-phase", "cover");
    expect(navigate).not.toHaveBeenCalled();

    act(() => vi.advanceTimersByTime(COVER_MS));
    expect(navigate).toHaveBeenCalledOnce();
    expect(overlay()).toHaveAttribute("data-phase", "hold");

    // The new page commits.
    nav.pathname = "/tr/projects";
    rerender();
    act(() => vi.advanceTimersByTime(MIN_HOLD_MS));
    expect(overlay()).toHaveAttribute("data-phase", "reveal");

    act(() => vi.advanceTimersByTime(REVEAL_MS));
    expect(overlay()).toBeNull();
  });

  it.each<[Skin, string]>([
    ["default", ".rt-classic-panel"],
    ["blood", ".rt-blood"],
    ["mentalist", ".rt-smiley"],
    ["chem", ".rt-tile-hot"],
    ["portal", ".rt-portal"],
    ["sith", ".rt-door-top"],
    ["spider", ".rt-panel"],
  ])("plays the %s skin's own effect", (skin, selector) => {
    renderOverlay(skin);
    act(() => requestRouteTransition(() => {}));
    expect(overlay()).toHaveAttribute("data-art", skin);
    expect(overlay()!.querySelector(selector)).not.toBeNull();
  });

  it("uncovers anyway if the route never changes", () => {
    renderOverlay();
    act(() => requestRouteTransition(() => {}));
    act(() => vi.advanceTimersByTime(COVER_MS + SAFETY_MS));
    expect(overlay()).toHaveAttribute("data-phase", "reveal");
    act(() => vi.advanceTimersByTime(REVEAL_MS));
    expect(overlay()).toBeNull();
  });

  it("navigates immediately when another transition is already running", () => {
    renderOverlay();
    act(() => requestRouteTransition(() => {}));
    const second = vi.fn();
    act(() => requestRouteTransition(second));
    expect(second).toHaveBeenCalledOnce();
  });

  it("skips the effect for visitors who prefer reduced motion", () => {
    stubReducedMotion(true);
    renderOverlay("portal");
    const navigate = vi.fn();
    act(() => requestRouteTransition(navigate));
    expect(navigate).toHaveBeenCalledOnce();
    expect(overlay()).toBeNull();
  });
});
