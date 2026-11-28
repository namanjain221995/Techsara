import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, CheckIcon } from "./icons";
import styles from "./blocks.module.css";

/**
 * Content blocks shared by the inner pages. Each is a small presentational component over
 * plain data, so a page is assembled from content modules without one-off markup.
 */

type Titled = { title: string; desc: string };

/** Items with an index number, a title and a sentence. Used for capabilities and steps. */
export function NumberedGrid({
  items,
  columns = 2,
  as: Tag = "ol",
  headingLevel = "h3",
}: {
  items: Titled[];
  columns?: 2 | 3 | 4;
  as?: "ol" | "ul";
  headingLevel?: "h3" | "h4";
}) {
  const Heading = headingLevel;
  return (
    <Tag className={styles.numbered} data-columns={columns}>
      {items.map((item, index) => (
        <li
          key={item.title}
          className={`${styles.numberedItem} reveal`}
          style={{ ["--reveal-order" as string]: index % columns }}
        >
          <span className={`num ${styles.numberedIndex}`} aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <Heading className={styles.numberedTitle}>{item.title}</Heading>
          <p className={styles.numberedText}>{item.desc}</p>
        </li>
      ))}
    </Tag>
  );
}

/** Short statements set large, for "situations you will recognize". */
export function StatementList({ items }: { items: string[] }) {
  return (
    <ul className={styles.statements}>
      {items.map((item, index) => (
        <li key={item} className={`${styles.statement} reveal`} style={{ ["--reveal-order" as string]: index }}>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** A plain list with a check mark per line. */
export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className={styles.checks}>
      {items.map((item) => (
        <li key={item}>
          <CheckIcon size={16} />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Label and value rows, for structured facts. */
export function SpecRows({ rows }: { rows: { label: string; value: ReactNode }[] }) {
  return (
    <dl className={styles.spec}>
      {rows.map((row) => (
        <div key={row.label}>
          <dt>{row.label}</dt>
          <dd>{row.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A list of links with a one-line description each. */
export function LinkRows({
  items,
  columns = 1,
}: {
  items: { href: string; title: string; text?: string; kicker?: string }[];
  columns?: 1 | 2 | 3;
}) {
  return (
    <ul className={styles.linkRows} data-columns={columns}>
      {items.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className={styles.linkRow}>
            {item.kicker ? <span className={`label ${styles.linkKicker}`}>{item.kicker}</span> : null}
            <span className={styles.linkTitle}>{item.title}</span>
            {item.text ? <span className={styles.linkText}>{item.text}</span> : null}
            <ArrowRight size={16} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Small non-interactive tags. */
export function Tags({ items, label }: { items: string[]; label?: string }) {
  return (
    <ul className={styles.tags} aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Two-column layout: a narrow heading column and a wide content column. */
export function Split({
  heading,
  children,
  reverse = false,
}: {
  heading: ReactNode;
  children: ReactNode;
  reverse?: boolean;
}) {
  return (
    <div className={styles.split} data-reverse={reverse || undefined}>
      <div className={`${styles.splitHead} reveal`}>{heading}</div>
      <div className={`${styles.splitBody} reveal`}>{children}</div>
    </div>
  );
}
