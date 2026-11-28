import { describe, it, expect } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import EasterEgg from "@/components/Games/EasterEgg";
import { SkinProvider } from "@/components/Theme/SkinProvider";
import { SECRET_WORD, openEasterEgg } from "@/lib/easter-egg";

const type = (target: Window | Element, word: string) => {
  for (const key of word) fireEvent.keyDown(target, { key });
};

const renderEgg = () =>
  render(
    <SkinProvider>
      <EasterEgg />
      <input aria-label="field" />
    </SkinProvider>
  );

describe("EasterEgg", () => {
  it("stays hidden until the secret word is typed", async () => {
    renderEgg();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    type(window, SECRET_WORD);
    // On the Classic skin the dialog only hints at the other themes.
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("default.text")).toBeInTheDocument();
  });

  it("ignores the word typed into a form field", () => {
    renderEgg();
    type(screen.getByLabelText("field"), SECRET_WORD);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("opens from the other secrets and closes with Escape", async () => {
    renderEgg();
    act(() => openEasterEgg());
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
