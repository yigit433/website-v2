import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import ProfileHeader from "@/components/AboutMe/ProfileHeader";

vi.mock("@/components/Home/HeroImage", () => ({
  default: () => <div data-testid="hero-image" />,
}));

vi.mock("@/yigit433.config", () => ({
  default: {
    resume: {
      tr: "https://example.com/cv_tr.pdf",
      en: "https://example.com/cv_en.pdf",
    },
    personal: {
      fullName: "Test Person",
      socialAccounts: [
        { icon: "/icons/linkedin.svg", name: "LinkedIn", url: "https://www.linkedin.com/in/test/" },
      ],
    },
  },
}));

describe("ProfileHeader", () => {
  it("renders the full name as the page h1", () => {
    render(<ProfileHeader />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Test Person");
  });

  it("renders the avatar and headline", () => {
    render(<ProfileHeader />);
    expect(screen.getByTestId("hero-image")).toBeInTheDocument();
    expect(screen.getByText("headline")).toBeInTheDocument();
  });

  it("links to the contact page and LinkedIn", () => {
    render(<ProfileHeader />);
    expect(screen.getByText("getInTouch").closest("a")).toHaveAttribute("href", "/contact");
    const linkedin = screen.getByText("LinkedIn").closest("a");
    expect(linkedin).toHaveAttribute("href", "https://www.linkedin.com/in/test/");
    expect(linkedin).toHaveAttribute("target", "_blank");
  });

  it("links the resume for the current locale in a new tab", () => {
    render(<ProfileHeader />);
    // next-intl is mocked with locale "tr"
    const resume = screen.getByText("downloadResume").closest("a");
    expect(resume).toHaveAttribute("href", "https://example.com/cv_tr.pdf");
    expect(resume).toHaveAttribute("target", "_blank");
    expect(resume).not.toHaveAttribute("download");
  });
});
