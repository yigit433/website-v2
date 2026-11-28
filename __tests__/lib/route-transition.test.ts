import { describe, it, expect, vi } from "vitest";
import { registerRouteTransition, requestRouteTransition } from "@/lib/route-transition";

describe("route transition hand-off", () => {
  it("navigates straight away when no overlay is registered", () => {
    const navigate = vi.fn();
    requestRouteTransition(navigate);
    expect(navigate).toHaveBeenCalledOnce();
  });

  it("hands navigation to the registered overlay, and stops after unregistering", () => {
    const handler = vi.fn();
    const unregister = registerRouteTransition(handler);
    const navigate = vi.fn();

    requestRouteTransition(navigate);
    expect(handler).toHaveBeenCalledWith(navigate);
    expect(navigate).not.toHaveBeenCalled();

    unregister();
    requestRouteTransition(navigate);
    expect(navigate).toHaveBeenCalledOnce();
  });

  it("an old overlay unregistering does not remove a newer one", () => {
    const first = vi.fn();
    const second = vi.fn();
    const unregisterFirst = registerRouteTransition(first);
    const unregisterSecond = registerRouteTransition(second);

    unregisterFirst();
    requestRouteTransition(() => {});
    expect(second).toHaveBeenCalledOnce();
    unregisterSecond();
  });
});
