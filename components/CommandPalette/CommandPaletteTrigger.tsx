"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

import { openCommandPalette } from "./CommandPaletteProvider";

export default function CommandPaletteTrigger() {
  const [modKey, setModKey] = useState<"⌘" | "Ctrl">("Ctrl");

  useEffect(() => {
    const isMac =
      typeof navigator !== "undefined" &&
      /Mac|iPhone|iPad|iPod/.test(navigator.platform);
    setModKey(isMac ? "⌘" : "Ctrl");
  }, []);

  return (
    <button
      type="button"
      onClick={openCommandPalette}
      className="inline-flex items-center gap-2 h-9 pl-2.5 pr-1.5 rounded-lg border border-[color:var(--card-border)] bg-[color:var(--card-bg)] text-[color:var(--muted-foreground)] hover:text-[color:var(--foreground)] hover:border-[color:var(--accent-ring)] hover:bg-[color:var(--accent-soft)] transition-colors"
      aria-label="Open command palette"
    >
      <Search className="w-[14px] h-[14px]" strokeWidth={2} />
      <kbd className="inline-flex items-center h-5 px-1.5 rounded-md bg-[color:var(--background-elevated)] border border-[color:var(--card-border)] text-[10px] font-mono font-medium tabular text-[color:var(--foreground)]">
        {modKey}K
      </kbd>
    </button>
  );
}
