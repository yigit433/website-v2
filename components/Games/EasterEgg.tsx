"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

import { onEasterEgg, secretTyper } from "@/lib/easter-egg";

// The dialog and the games load only once someone finds the secret.
const GameDialog = dynamic(() => import("./GameDialog"), { ssr: false });

const isTypingField = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

/** Listens for the secrets (see lib/easter-egg.ts) and opens the game dialog. */
export default function EasterEgg() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const typed = secretTyper();
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || isTypingField(e.target)) return;
      if (typed(e.key)) setOpen(true);
    };
    window.addEventListener("keydown", onKey);
    const off = onEasterEgg(() => setOpen(true));
    return () => {
      window.removeEventListener("keydown", onKey);
      off();
    };
  }, []);

  return open ? <GameDialog onClose={() => setOpen(false)} /> : null;
}
