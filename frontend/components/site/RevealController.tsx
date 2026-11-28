"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Drives the two scroll behaviours the site uses, with one IntersectionObserver:
 *
 *  .reveal            fades up once when it first enters the viewport
 *  [data-inview]      gets data-inview="true" only while visible, so looping diagram
 *                     animations stop running when they are off screen
 *
 * The page is fully visible without this. Hiding is switched on (by adding .reveal-ready
 * to <html>) only after the observer's first report has marked everything already in
 * view, so there is no flash and nothing stays hidden if the script never runs.
 *
 * It never reads layout itself: positions come from the observer's entries, which the
 * browser computes off the main thread's critical path. Reduced-motion users get the
 * content immediately; CSS handles that case.
 */
export default function RevealController() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>(".reveal:not(.is-in)"));
    const tracked = Array.from(document.querySelectorAll<HTMLElement>("[data-inview]"));

    if (!("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("is-in"));
      tracked.forEach((el) => el.setAttribute("data-inview", "true"));
      return;
    }

    let primed = false;
    const viewportHeight = window.innerHeight;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (el.hasAttribute("data-inview")) {
            el.setAttribute("data-inview", entry.isIntersecting ? "true" : "false");
          }
          if (!el.classList.contains("reveal")) continue;
          // On the first report, anything that starts above the bottom edge counts as
          // seen, including content the visitor has already scrolled past on a reload.
          const seen = entry.isIntersecting || (!primed && entry.boundingClientRect.top < viewportHeight);
          if (seen) {
            el.classList.add("is-in");
            if (!el.hasAttribute("data-inview")) observer.unobserve(el);
          }
        }
        if (!primed) {
          primed = true;
          root.classList.add("reveal-ready");
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 },
    );

    reveals.forEach((el) => observer.observe(el));
    tracked.forEach((el) => observer.observe(el));
    // With nothing to observe the callback never fires, so there is nothing to hide either.
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
