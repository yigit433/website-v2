import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import ResumeCard from "@/components/AboutMe/ResumeCard";

vi.mock("@/yigit433.config", () => ({
  default: {
    resume: {
      tr: "https://example.com/cv_tr.pdf",
      en: "https://example.com/cv_en.pdf",
    },
  },
}));

describe("ResumeCard", () => {
  it("renders the heading translation key", () => {
    render(<ResumeCard />);
    expect(screen.getByRole("heading", { level: 2, name: "resumeTitle" })).toBeInTheDocument();
  });

  it("lists one external link per configured language", () => {
    render(<ResumeCard />);
    const tr = screen.getByText("Türkçe").closest("a");
    const en = screen.getByText("English").closest("a");
    expect(tr).toHaveAttribute("href", "https://example.com/cv_tr.pdf");
    expect(en).toHaveAttribute("href", "https://example.com/cv_en.pdf");
    for (const link of [tr, en]) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
});
