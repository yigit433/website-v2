import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import WorkExperience from "@/components/Home/WorkExperience";
import { experience } from "@/data/experience";

describe("WorkExperience", () => {
  it("renders the section heading translation key", () => {
    render(<WorkExperience />);
    expect(screen.getByRole("heading", { level: 2, name: "title" })).toBeInTheDocument();
  });

  it("shows the first four companies and hides the rest until expanded", () => {
    render(<WorkExperience />);
    for (const group of experience.slice(0, 4)) {
      expect(screen.getByText(group.company)).toBeInTheDocument();
    }
    for (const group of experience.slice(4)) {
      expect(screen.queryByText(group.company)).not.toBeInTheDocument();
    }
  });

  it("reveals every company after clicking show all", async () => {
    const user = userEvent.setup();
    render(<WorkExperience />);

    const toggle = screen.getByRole("button", { name: /showAll/ });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    await user.click(toggle);

    for (const group of experience) {
      expect(screen.getByText(group.company)).toBeInTheDocument();
    }
    expect(screen.getByRole("button", { name: /showLess/ })).toHaveAttribute(
      "aria-expanded",
      "true"
    );
  });

  it("renders role titles and marks current roles as present", () => {
    render(<WorkExperience />);
    expect(screen.getByText("roles.itoLongTerm.title")).toBeInTheDocument();
    expect(screen.getAllByText(/– present$/).length).toBeGreaterThan(0);
  });

  it("shows a single month for one-month roles", async () => {
    const user = userEvent.setup();
    render(<WorkExperience />);
    await user.click(screen.getByRole("button", { name: /showAll/ }));

    const title = screen.getByText("roles.kondaInterviewer.title");
    const range = title.parentElement!.querySelector("span")!;
    expect(range.textContent).toMatch(/2025/);
    expect(range.textContent).not.toContain("–");
  });
});
