import { PlusIcon } from "./icons";
import styles from "./Faq.module.css";

export type FaqItem = { question: string; answer: string };

/**
 * Questions and answers as native <details> elements: keyboard accessible, searchable
 * with find-in-page, and working without any script. Pair with faqPageJsonLd() only when
 * these same questions are visible on the page.
 */
export default function Faq({ items }: { items: FaqItem[] }) {
  return (
    <div className={styles.faq}>
      {items.map((item) => (
        <details key={item.question} className={styles.item}>
          <summary className={styles.question}>
            <span>{item.question}</span>
            <PlusIcon size={18} className={styles.icon} />
          </summary>
          <p className={styles.answer}>{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
