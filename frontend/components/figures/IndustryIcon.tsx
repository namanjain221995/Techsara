import type { ReactNode } from "react";
import styles from "./IndustryIcon.module.css";

/**
 * One line icon per industry, on a 24px grid. Each stroke is given a length of 1, so CSS
 * can draw it in from nothing when the section it sits in is scrolled to. Decorative:
 * the industry is named in the heading beside it.
 */

const shape = { pathLength: 1 };

const ICONS: Record<string, ReactNode> = {
  healthcare: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="3" {...shape} />
      <path d="M6 12h3l1.5-3.5 3 7L15 12h3" {...shape} />
    </>
  ),
  "financial-services": (
    <>
      <path d="M3 9.5 12 4l9 5.5" {...shape} />
      <path d="M5.5 10v7M10 10v7M14 10v7M18.5 10v7" {...shape} />
      <path d="M3 20h18" {...shape} />
    </>
  ),
  manufacturing: (
    <>
      <path d="M3 20V11l5 3v-3l5 3V5h5v15z" {...shape} />
      <path d="M7 17h2M12 17h2" {...shape} />
    </>
  ),
  software: (
    <>
      <path d="m8 8-4 4 4 4" {...shape} />
      <path d="m16 8 4 4-4 4" {...shape} />
      <path d="m13.5 5-3 14" {...shape} />
    </>
  ),
  "public-sector": (
    <>
      <path d="M7 12a5 5 0 0 1 10 0" {...shape} />
      <path d="M12 7V3.5" {...shape} />
      <path d="M4 12h16M6 12v8M10 12v8M14 12v8M18 12v8" {...shape} />
      <path d="M3 20h18" {...shape} />
    </>
  ),
  cybersecurity: (
    <>
      <path d="M12 3 5 6v5c0 4.4 2.9 8.4 7 10 4.1-1.6 7-5.6 7-10V6z" {...shape} />
      <path d="m9 12 2 2 4-4" {...shape} />
    </>
  ),
  energy: <path d="M13 2 5 14h6l-1 8 8-12h-6z" {...shape} />,
  retail: (
    <>
      <path d="M5 8h14l-1 12H6z" {...shape} />
      <path d="M9 8V6.5a3 3 0 0 1 6 0V8" {...shape} />
    </>
  ),
};

export default function IndustryIcon({ slug, size = 40 }: { slug: string; size?: number }) {
  const icon = ICONS[slug];
  if (!icon) return null;
  return (
    <svg
      className={styles.icon}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {icon}
    </svg>
  );
}
