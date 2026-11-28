import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import ConsultingView from "@/components/Consulting/ConsultingView";
import ConsultingTeaser from "@/components/Home/ConsultingTeaser";
import { consultingServices, consultingSteps, consultingTools } from "@/data/consulting";
import Config from "@/yigit433.config";

// next-intl is mocked to return message keys, so texts show up as their keys.
describe("ConsultingView", () => {
  it("lists every service with its description", () => {
    render(<ConsultingView />);
    const services = screen.getByRole("heading", { name: "servicesTitle" }).closest("section")!;
    for (const { id } of consultingServices) {
      expect(within(services).getByText(`services.${id}.title`)).toBeInTheDocument();
      expect(within(services).getByText(`services.${id}.description`)).toBeInTheDocument();
    }
  });

  it("lists the tools and the steps in order", () => {
    render(<ConsultingView />);
    const tools = screen.getByRole("list", { name: "toolsTitle" });
    expect(within(tools).getAllByRole("listitem").map((li) => li.textContent)).toEqual(consultingTools);

    const process = screen.getByRole("heading", { name: "processTitle" }).closest("section")!;
    const steps = within(process).getAllByRole("listitem");
    expect(steps.map((li) => within(li).getByRole("heading").textContent)).toEqual(
      consultingSteps.map((id) => `steps.${id}.title`)
    );
  });

  it("offers an email with a subject and the contact page", () => {
    render(<ConsultingView />);
    const mail = screen.getAllByRole("link", { name: /ctaEmail/ });
    expect(mail.length).toBeGreaterThan(0);
    for (const link of mail) {
      expect(link).toHaveAttribute("href", `mailto:${Config.personal.email}?subject=mailSubject`);
    }
    for (const link of screen.getAllByRole("link", { name: /ctaContact/ })) {
      expect(link).toHaveAttribute("href", "/contact");
    }
  });
});

describe("ConsultingTeaser", () => {
  it("names the services and links to the consulting page", () => {
    render(<ConsultingTeaser />);
    for (const { id } of consultingServices) {
      expect(screen.getByText(`services.${id}.title`)).toBeInTheDocument();
    }
    expect(screen.getByRole("link", { name: /homeLink/ })).toHaveAttribute("href", "/consulting");
  });
});
