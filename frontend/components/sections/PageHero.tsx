import Link from "next/link";
import type { ReactNode } from "react";
import Backdrop from "@/components/ui/Backdrop";
import styles from "./PageHero.module.css";

export type Crumb = { name: string; path: string };

type Props = {
  /** Trail from the homepage to this page. The last entry is the current page. */
  breadcrumbs?: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  actions?: ReactNode;
  /** Optional right-hand content from 64rem: a figure, a photograph or a panel. */
  aside?: ReactNode;
  /**
   * "wide" gives the aside the larger share, for a figure whose labels need the room. It
   * then sits beside the copy only from 75rem and under it below that.
   */
  asideSize?: "default" | "wide";
  titleId?: string;
};

/**
 * The ink header band that opens every inner page. Holds the page's single h1.
 *
 * On load the copy arrives in order and the aside eases in beside it; the drafting grid
 * behind responds to the pointer. All of it is CSS on top of server-rendered content, so
 * the page reads the same before, during and without the motion.
 */
export default function PageHero({
  breadcrumbs,
  eyebrow,
  title,
  lead,
  actions,
  aside,
  asideSize = "default",
  titleId = "page-title",
}: Props) {
  return (
    <section className={`surface-ink ${styles.hero}`} aria-labelledby={titleId}>
      <Backdrop />
      <div className={`container ${styles.inner}`} data-has-aside={aside ? asideSize : undefined}>
        <div className={styles.copy}>
          {breadcrumbs && breadcrumbs.length > 1 ? (
            <nav aria-label="Breadcrumb" className={styles.crumbs}>
              <ol>
                {breadcrumbs.map((crumb, index) => {
                  const isLast = index === breadcrumbs.length - 1;
                  return (
                    <li key={crumb.path}>
                      {isLast ? (
                        <span aria-current="page">{crumb.name}</span>
                      ) : (
                        <Link href={crumb.path}>{crumb.name}</Link>
                      )}
                    </li>
                  );
                })}
              </ol>
            </nav>
          ) : null}
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1 id={titleId} className={`h1 ${styles.title}`}>
            {title}
          </h1>
          {lead ? <p className={`lead ${styles.lead}`}>{lead}</p> : null}
          {actions ? <div className={`btn-row ${styles.actions}`}>{actions}</div> : null}
        </div>
        {aside ? <div className={styles.aside}>{aside}</div> : null}
      </div>
    </section>
  );
}
