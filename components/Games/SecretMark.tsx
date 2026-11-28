"use client";

import { useRef, type ReactNode } from "react";

import { openEasterEgg, secretClicker } from "@/lib/easter-egg";

/**
 * Wraps a navbar skin mark. Nothing gives it away, but clicking it a few
 * times in quick succession opens the hidden mini game.
 */
export default function SecretMark({ className = "", children }: { className?: string; children: ReactNode }) {
  const clicker = useRef<ReturnType<typeof secretClicker> | null>(null);

  return (
    <span
      className={`inline-flex select-none ${className}`}
      onClick={() => {
        clicker.current ??= secretClicker();
        if (clicker.current(performance.now())) openEasterEgg();
      }}
    >
      {children}
    </span>
  );
}
