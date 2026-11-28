import type { ReactNode } from "react";
import styles from "./DetailStrip.module.css";

type Props = {
  /** Names the strip. Shown as a small label above it. */
  label: string;
  /** Used to tie the label to the section for assistive technology. */
  id: string;
  items: { term: string; detail: ReactNode }[];
};

/**
 * Key facts in a row directly under a page hero: one column on a phone, two on a tablet,
 * one per item from 64rem. The hero's side column is given to a figure, so the facts that
 * used to sit there live here.
 */
export default function DetailStrip({ label, id, items }: Props) {
  return (
    <section className={`surface-ink-900 ${styles.strip}`} aria-labelledby={id}>
      <div className="container">
        <h2 id={id} className={`label ${styles.label}`}>
          {label}
        </h2>
        <dl className={`${styles.list} reveal stagger`} style={{ ["--count" as string]: items.length }}>
          {items.map((item) => (
            <div key={item.term} className={styles.item}>
              <dt>{item.term}</dt>
              <dd>{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
