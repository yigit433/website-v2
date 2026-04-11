"use client";

import { useCallback, useEffect, useState } from "react";
import CommandPalette from "./CommandPalette";

export const COMMAND_PALETTE_EVENT = "yigit433:open-command-palette";

/** Programmatically open the command palette from anywhere on the client. */
export function openCommandPalette() {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(COMMAND_PALETTE_EVENT));
}

export default function CommandPaletteProvider() {
  const [isOpen, setIsOpen] = useState(false);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "k") {
      e.preventDefault();
      setIsOpen((prev) => !prev);
    }
  }, []);

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    const onOpen = () => setIsOpen(true);
    window.addEventListener(COMMAND_PALETTE_EVENT, onOpen);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener(COMMAND_PALETTE_EVENT, onOpen);
    };
  }, [handleKeyDown]);

  return (
    <CommandPalette isOpen={isOpen} onClose={() => setIsOpen(false)} />
  );
}
