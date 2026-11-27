import { describe, it, expect, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import SkinPicker from "@/components/Theme/SkinPicker";
import { SkinProvider, SKINS } from "@/components/Theme/SkinProvider";

function renderPicker(mobile = false) {
  return render(
    <SkinProvider>
      <SkinPicker mobile={mobile} />
    </SkinProvider>
  );
}

describe("SkinPicker", () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.skin;
  });

  it("lists every skin when opened", async () => {
    const user = userEvent.setup();
    renderPicker();

    const trigger = screen.getByRole("button", { name: "picker" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(trigger);

    const options = screen.getAllByRole("option");
    expect(options).toHaveLength(SKINS.length);
    // Classic is active by default
    expect(screen.getByRole("option", { name: /default\.name/ })).toHaveAttribute("aria-selected", "true");
  });

  it("applies and remembers the chosen skin", async () => {
    const user = userEvent.setup();
    renderPicker();

    await user.click(screen.getByRole("button", { name: "picker" }));
    await user.click(screen.getByRole("option", { name: /mentalist\.name/ }));

    expect(document.documentElement.dataset.skin).toBe("mentalist");
    expect(localStorage.getItem("skin")).toBe("mentalist");
    // the menu closes after choosing
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("offers the same choices as radio buttons on mobile", async () => {
    const user = userEvent.setup();
    renderPicker(true);

    const radios = screen.getAllByRole("radio");
    expect(radios).toHaveLength(SKINS.length);
    await user.click(screen.getByRole("radio", { name: /blood\.name/ }));
    expect(document.documentElement.dataset.skin).toBe("blood");
    expect(screen.getByRole("radio", { name: /blood\.name/ })).toHaveAttribute("aria-checked", "true");
  });
});

describe("SkinProvider", () => {
  beforeEach(() => {
    localStorage.clear();
    delete document.documentElement.dataset.skin;
  });

  it("restores the saved skin when the init script did not run", () => {
    localStorage.setItem("skin", "chem");
    renderPicker(true);
    expect(document.documentElement.dataset.skin).toBe("chem");
    expect(screen.getByRole("radio", { name: /chem\.name/ })).toHaveAttribute("aria-checked", "true");
  });

  it("restores the Rick and Morty skin", () => {
    localStorage.setItem("skin", "portal");
    renderPicker(true);
    expect(document.documentElement.dataset.skin).toBe("portal");
    expect(screen.getByRole("radio", { name: /portal\.name/ })).toHaveAttribute("aria-checked", "true");
  });

  it("falls back to the default skin for unknown saved values", () => {
    localStorage.setItem("skin", "not-a-skin");
    renderPicker(true);
    expect(document.documentElement.dataset.skin).toBe("default");
  });
});
