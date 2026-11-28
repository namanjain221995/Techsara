"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Loads the booking widget's script and re-runs it after client-side navigation.
 *
 * /public/legacy/book.js is a plain script that draws the calendar, validates the form
 * and posts the booking. It executes once when first loaded; on a later soft navigation
 * to /book the widget markup is new but the script is not run again, so it exposes its
 * renderer on window.__techsaraLegacy.book and this component calls it.
 *
 * ASSET_VERSION busts the browser cache for the script. Bump it whenever book.js or
 * content/booking-widget.html changes, so a returning visitor never runs an old script
 * against new markup.
 */
const ASSET_VERSION = "2026-11-29.2";

declare global {
  interface Window {
    __techsaraLegacy?: Record<string, undefined | (() => void)>;
  }
}

export default function BookingScript() {
  const pathname = usePathname();

  useEffect(() => {
    // On the first load the script initializes itself and has not registered yet.
    const run = window.__techsaraLegacy?.book;
    if (typeof run !== "function") return;
    const frame = requestAnimationFrame(() => {
      try {
        run();
      } catch {
        // A failure in the widget script must not take the page down with it.
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  return <Script src={`/legacy/book.js?v=${ASSET_VERSION}`} strategy="afterInteractive" />;
}
