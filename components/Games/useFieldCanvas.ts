"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Field = { width: number; height: number };

/**
 * A canvas that fills its wrapper's width, sharp on high-DPI screens, drawn
 * in the game's own field units (e.g. 360 × 300) whatever its size on screen.
 */
export function useFieldCanvas(field: Field) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [width, setWidth] = useState(0);
  const { width: fw, height: fh } = field;

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    observer.observe(wrap);
    return () => observer.disconnect();
  }, []);

  /** A cleared 2D context scaled to field units, or null before layout. */
  const context = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !width) return null;
    const dpr = window.devicePixelRatio || 1;
    const w = Math.round(width * dpr);
    const h = Math.round(((width * fh) / fw) * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    const ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.setTransform(w / fw, 0, 0, w / fw, 0, 0);
    ctx.clearRect(0, 0, fw, fh);
    return ctx;
  }, [width, fw, fh]);

  /** A pointer position in field units. */
  const toField = useCallback(
    (e: { clientX: number; clientY: number }) => {
      const rect = canvasRef.current?.getBoundingClientRect();
      if (!rect?.width) return { x: 0, y: 0 };
      return { x: ((e.clientX - rect.left) / rect.width) * fw, y: ((e.clientY - rect.top) / rect.height) * fh };
    },
    [fw, fh]
  );

  return { wrapRef, canvasRef, context, toField, ready: width > 0 };
}
