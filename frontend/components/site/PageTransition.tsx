"use client";

import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

/**
 * True until the first page has been shown. Module scope, so it survives the remounts
 * below and is reset only by a full page load.
 */
let firstLoad = true;

/**
 * Eases each page in after an in-site navigation.
 *
 * The wrapper is keyed by the path, so it is recreated when the route changes and the
 * CSS entrance plays once. The first load is left alone on purpose: server-rendered
 * content should be visible at once, with nothing fading in over it.
 */
export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const entering = !firstLoad;

  useEffect(() => {
    firstLoad = false;
  }, []);

  return (
    <div key={pathname} className={entering ? "page-enter" : undefined}>
      {children}
    </div>
  );
}
