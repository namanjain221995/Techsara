import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { SERVICE_GROUPS, getServicesByGroup } from "@/lib/content/services";
import styles from "./Capabilities.module.css";

/**
 * The service catalogue as an index, grouped by where each service sits in the life of a
 * system. Deliberately a list, not a wall of cards: fifteen services read faster as rows.
 */
export default function Capabilities() {
  return (
    <section className="surface-paper-deep section" aria-labelledby="capabilities-title">
      <div className="container">
        <SectionHeading
          id="capabilities-title"
          eyebrow="AI and technology"
          title="Engineering for every stage of an AI system."
          lead="Grouped by where the work sits: building a system, running it in production, and deciding what is worth building in the first place."
        />

        <div className={styles.groups}>
          {SERVICE_GROUPS.map((group, groupIndex) => {
            const services = getServicesByGroup(group.id);
            return (
              <div key={group.id} className={`${styles.group} reveal`}>
                <div className={styles.groupHead}>
                  <p className={`num ${styles.groupIndex}`}>{String(groupIndex + 1).padStart(2, "0")}</p>
                  <h3 className={styles.groupTitle}>{group.label}</h3>
                  <p className={styles.groupText}>{group.description}</p>
                </div>
                <ul className={styles.rows}>
                  {services.map((service) => (
                    <li key={service.slug}>
                      <Link href={`/services/${service.slug}`} className={styles.row}>
                        <span className={styles.rowName}>{service.name}</span>
                        <span className={styles.rowSummary}>{service.summary}</span>
                        <ArrowUpRight size={18} className={styles.rowArrow} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <p className={styles.all}>
          <Link href="/services" className="link-arrow">
            See how each service is delivered
            <ArrowRight size={15} />
          </Link>
        </p>
      </div>
    </section>
  );
}
