"use client";

import { useEffect, useRef } from "react";
import styles from "./Backdrop.module.css";

/**
 * The drafting grid behind every hero band. Under a mouse pointer a patch of the grid
 * brightens, like a lamp moved across a drawing. Place it as the first child of a section
 * that is positioned and clips its overflow.
 *
 * Purely decorative, and skipped entirely on touch devices and for reduced-motion users.
 * The pointer position is written to two CSS variables at most once per frame; layout is
 * read once when the pointer arrives, not while it moves.
 */
export default function Backdrop() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let originX = 0;
    let originY = 0;
    let x = 0;
    let y = 0;

    const apply = () => {
      frame = 0;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };
    const onEnter = () => {
      const rect = host.getBoundingClientRect();
      originX = rect.left + window.scrollX;
      originY = rect.top + window.scrollY;
    };
    const onMove = (event: PointerEvent) => {
      x = event.pageX - originX;
      y = event.pageY - originY;
      el.dataset.active = "true";
      if (!frame) frame = window.requestAnimationFrame(apply);
    };
    const onLeave = () => {
      el.dataset.active = "false";
    };

    host.addEventListener("pointerenter", onEnter);
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    return () => {
      window.cancelAnimationFrame(frame);
      host.removeEventListener("pointerenter", onEnter);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className={styles.backdrop} data-active="false" aria-hidden="true">
      <div className={styles.grid} />
      <div className={styles.spot} />
    </div>
  );
}
