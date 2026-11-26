import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import CurrentRoles from "@/components/AboutMe/CurrentRoles";
import { experience, isCurrentGroup, isCurrentRole } from "@/data/experience";

describe("CurrentRoles", () => {
  it("renders the section heading translation key", () => {
    render(<CurrentRoles />);
    expect(screen.getByRole("heading", { level: 2, name: "currentRolesTitle" })).toBeInTheDocument();
  });

  it("lists only companies with an ongoing role", () => {
    render(<CurrentRoles />);
    for (const group of experience) {
      if (isCurrentGroup(group)) {
        expect(screen.getByText(group.company)).toBeInTheDocument();
      } else {
        expect(screen.queryByText(group.company)).not.toBeInTheDocument();
      }
    }
  });

  it("joins a company's ongoing role titles on one line", () => {
    render(<CurrentRoles />);
    for (const group of experience.filter(isCurrentGroup)) {
      const titles = group.roles
        .filter(isCurrentRole)
        .map((r) => `roles.${r.key}.title`)
        .join(" · ");
      expect(screen.getByText(titles)).toBeInTheDocument();
    }
  });
});
