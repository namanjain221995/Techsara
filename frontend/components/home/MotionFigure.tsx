"use client";

import { useState, type ReactNode } from "react";
import styles from "./diagram.module.css";

type Props = {
  /** Play the one-time entrance when the page loads. Use only for a figure above the fold. */
  enter?: boolean;
  children: ReactNode;
};

/**
 * The frame around an animated figure.
 *
 * It marks the figure so its looping motion runs only while it is on screen, and it holds
 * the control that pauses that motion. The site owner asked for no visible stop button and
 * no label above the figures, so the control is invisible to pointer users: it appears in
 * the corner when it receives keyboard focus and is an ordinary button to a screen reader.
 * Visitors who have asked their system for reduced motion get a still figure and no
 * control, because there is nothing to pause. The drawing itself is passed in as children
 * and stays server-rendered.
 */
export default function MotionFigure({ enter = false, children }: Props) {
  const [paused, setPaused] = useState(false);

  return (
    <figure
      className={styles.figure}
      data-inview="false"
      data-enter={enter || undefined}
      data-paused={paused || undefined}
    >
      <button
        type="button"
        className={styles.motionToggle}
        aria-pressed={paused}
        aria-label="Pause animation"
        onClick={() => setPaused((value) => !value)}
      >
        <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true" focusable="false">
          {paused ? <path d="M2.5 1.2v9.6L10.5 6z" /> : <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />}
        </svg>
      </button>
      {children}
    </figure>
  );
}
