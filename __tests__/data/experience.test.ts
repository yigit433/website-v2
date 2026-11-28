import { describe, it, expect } from "vitest";
import { experience, isCurrentGroup } from "@/data/experience";
import tr from "@/messages/tr.json";
import en from "@/messages/en.json";
import de from "@/messages/de.json";
import sq from "@/messages/sq.json";

const monthPattern = /^\d{4}-(0[1-9]|1[0-2])$/;
const roles = experience.flatMap((g) => g.roles);

describe("experience data", () => {
  it("has at least one role per company", () => {
    for (const group of experience) {
      expect(group.roles.length).toBeGreaterThan(0);
    }
  });

  it("uses YYYY-MM dates with start <= end", () => {
    for (const role of roles) {
      expect(role.start).toMatch(monthPattern);
      if (role.end) {
        expect(role.end).toMatch(monthPattern);
        expect(role.start <= role.end).toBe(true);
      }
    }
  });

  it("has unique role keys", () => {
    const keys = roles.map((r) => r.key);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("detects groups with an ongoing role", () => {
    expect(isCurrentGroup(experience[0])).toBe(true);
  });

  it.each([
    ["tr", tr],
    ["en", en],
    ["de", de],
    ["sq", sq],
  ])("has every role translated in %s", (_locale, messages) => {
    const translated = (messages as { Experience: { roles: Record<string, { title?: string; description?: string }> } })
      .Experience.roles;
    for (const role of roles) {
      expect(translated[role.key]?.title).toBeTruthy();
      if (role.hasDescription) {
        expect(translated[role.key]?.description).toBeTruthy();
      }
    }
  });
});
