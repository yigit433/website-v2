import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import NavItem from "@/components/Navigation/NavItem";

describe("NavItem", () => {
  const route = { name: "Home", to: "/" };

  it("renders the route name", () => {
    render(<NavItem route={route} isActive={false} />);
    expect(screen.getByText("Home")).toBeInTheDocument();
  });

  it("calls onClick when provided", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<NavItem route={route} isActive={false} onClick={onClick} />);

    await user.click(screen.getByText("Home"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("calls router.push when no onClick provided", async () => {
    const user = userEvent.setup();
    const mockPush = vi.fn();
    const mockRouter = { push: mockPush };

    render(<NavItem route={route} isActive={false} router={mockRouter} />);

    await user.click(screen.getByText("Home"));
    expect(mockPush).toHaveBeenCalledWith("/");
  });

  it("marks the active button with aria-current", () => {
    render(<NavItem route={route} isActive={true} />);
    const button = screen.getByRole("button", { name: "Home" });
    expect(button).toHaveAttribute("aria-current", "page");
  });

  it("does not set aria-current when inactive", () => {
    render(<NavItem route={route} isActive={false} />);
    const button = screen.getByRole("button", { name: "Home" });
    expect(button).not.toHaveAttribute("aria-current");
  });
});
