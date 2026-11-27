import { beforeEach, describe, it, expect, vi } from "vitest";
import { fireEvent, render, renderHook, screen } from "@testing-library/react";
import React from "react";

const mocks = vi.hoisted(() => ({
  request: vi.fn(),
  nextPush: vi.fn(),
  intlPush: vi.fn(),
  intlReplace: vi.fn(),
  pathname: "/projects",
}));

vi.mock("@/lib/route-transition", () => ({ requestRouteTransition: mocks.request }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: mocks.nextPush, replace: vi.fn() }),
}));
vi.mock("@/i18n/base-navigation", () => ({
  Link: React.forwardRef<HTMLAnchorElement, React.AnchorHTMLAttributes<HTMLAnchorElement>>(
    function BaseLink(props, ref) {
      return <a ref={ref} {...props} />;
    }
  ),
  useRouter: () => ({ push: mocks.intlPush, replace: mocks.intlReplace }),
  usePathname: () => mocks.pathname,
}));

import { Link, useRouter } from "@/i18n/transition-navigation";

beforeEach(() => {
  vi.clearAllMocks();
});

describe("transition Link", () => {
  it("defers a plain click to another page until the transition covers it", () => {
    render(<Link href="/tr/projects">Projects</Link>);
    const link = screen.getByRole("link", { name: "Projects" });

    const allowed = fireEvent.click(link, { button: 0 });
    expect(allowed).toBe(false); // default prevented
    expect(mocks.request).toHaveBeenCalledOnce();

    // The deferred navigation goes to the link's own URL.
    mocks.request.mock.calls[0][0]();
    expect(mocks.nextPush).toHaveBeenCalledWith("/tr/projects", undefined);
  });

  it.each([
    ["a modified click", { metaKey: true }],
    ["a middle click", { button: 1 }],
  ])("leaves %s alone", (_, init) => {
    render(<Link href="/tr/projects">Projects</Link>);
    fireEvent.click(screen.getByRole("link"), init);
    expect(mocks.request).not.toHaveBeenCalled();
  });

  it("leaves links that open a new tab or stay on this page alone", () => {
    render(
      <>
        <Link href="/tr/projects" target="_blank">
          New tab
        </Link>
        <Link href={`${window.location.pathname}#top`}>Same page</Link>
      </>
    );
    fireEvent.click(screen.getByRole("link", { name: "New tab" }));
    fireEvent.click(screen.getByRole("link", { name: "Same page" }));
    expect(mocks.request).not.toHaveBeenCalled();
  });

  it("still runs the caller's onClick", () => {
    const onClick = vi.fn();
    render(
      <Link href="/tr/contact" onClick={onClick}>
        Contact
      </Link>
    );
    fireEvent.click(screen.getByRole("link"));
    expect(onClick).toHaveBeenCalledOnce();
  });
});

describe("transition router", () => {
  it("plays the transition when pushing to another page", () => {
    const { result } = renderHook(() => useRouter());
    result.current.push("/contact");
    expect(mocks.request).toHaveBeenCalledOnce();
    expect(mocks.intlPush).not.toHaveBeenCalled();

    mocks.request.mock.calls[0][0]();
    expect(mocks.intlPush).toHaveBeenCalledWith("/contact", undefined);
  });

  it("navigates directly when the target is the current page", () => {
    const { result } = renderHook(() => useRouter());
    result.current.push("/projects");
    expect(mocks.request).not.toHaveBeenCalled();
    expect(mocks.intlPush).toHaveBeenCalledWith("/projects", undefined);
  });

  it("treats a locale switch on the same page as a page change", () => {
    const { result } = renderHook(() => useRouter());
    result.current.replace("/projects", { locale: "en" });
    expect(mocks.request).toHaveBeenCalledOnce();
  });
});
