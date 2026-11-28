import type { ReactNode } from "react";
import PageHero, { type Crumb } from "./PageHero";
import styles from "./LegalDocument.module.css";

type Props = {
  breadcrumbs: Crumb[];
  title: string;
  /** What the document applies to, shown above the title. */
  scope: string;
  updated: string;
  lead: ReactNode;
  /** The document body. Authored and reviewed as HTML; rendered exactly as written. */
  bodyHtml: string;
};

/** Layout for legal documents: an ink header, then the text at a comfortable measure. */
export default function LegalDocument({ breadcrumbs, title, scope, updated, lead, bodyHtml }: Props) {
  return (
    <>
      <PageHero breadcrumbs={breadcrumbs} eyebrow={scope} title={title} lead={updated} />
      <section className={`surface-paper ${styles.section}`} aria-label={title}>
        <div className={`container ${styles.inner}`}>
          <div className={styles.lead}>{lead}</div>
          <div className={`prose ${styles.body}`} dangerouslySetInnerHTML={{ __html: bodyHtml }} />
        </div>
      </section>
    </>
  );
}
