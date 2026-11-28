import { COMPANY } from "@/lib/content/site";
import styles from "./FactsStrip.module.css";

/**
 * Capability proof, stated as plain facts. The earlier homepage filled this position with
 * a client-logo wall and counters that could not be substantiated; nothing here is a
 * number that needs a source the company cannot produce.
 */
const FACTS = [
  {
    label: "Founded",
    value: String(COMPANY.founded),
    note: "Headquartered in Frisco, Texas",
  },
  {
    label: "Offices",
    value: COMPANY.offices.map((office) => `${office.city}, ${office.region}`).join(" · "),
    note: `Delivery teams in ${COMPANY.indiaLocations.join(" and ")}, India`,
  },
  {
    label: "Recruiting and staffing",
    value: "Technology, healthcare and professional roles",
    note: "Contract, contract-to-hire and direct hire",
  },
  {
    label: "AI and technology",
    value: "Strategy, engineering, deployment and operations",
    note: "Cloud, on-premise, air-gapped and edge",
  },
];

export default function FactsStrip() {
  return (
    <section className={`surface-ink-900 ${styles.strip}`} aria-labelledby="facts-title">
      <div className="container">
        <h2 id="facts-title" className="sr-only">
          Techsara at a glance
        </h2>
        <dl className={`${styles.list} reveal stagger`}>
          {FACTS.map((fact) => (
            <div key={fact.label} className={styles.item}>
              <dt className="label">{fact.label}</dt>
              <dd className={styles.value}>{fact.value}</dd>
              <dd className={styles.note}>{fact.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
