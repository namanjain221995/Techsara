import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { SYSTEM_PATTERNS } from "@/lib/content/home";
import { getService } from "@/lib/content/services";
import styles from "./TypicalSystems.module.css";

/**
 * "Selected work" position on the homepage. Until there are approved case studies this
 * shows the kinds of system an engagement produces, and says plainly that it is not
 * client work.
 */
export default function TypicalSystems() {
  return (
    <section className="surface-paper section" aria-labelledby="systems-title">
      <div className="container">
        <SectionHeading
          id="systems-title"
          eyebrow="Representative systems"
          title="Typical systems we deliver."
          lead="These are patterns, not client case studies. We publish customer work only with permission, so this describes the kind of system an engagement produces and how it would be judged."
        />

        <ol className={styles.list}>
          {SYSTEM_PATTERNS.map((pattern, index) => (
            <li key={pattern.title} className={`${styles.item} reveal`}>
              <div className={styles.lead}>
                <p className={`num ${styles.index}`}>{String(index + 1).padStart(2, "0")}</p>
                <h3 className={styles.title}>{pattern.title}</h3>
                <p className={styles.runs}>
                  <span className="label">Runs</span>
                  {pattern.runs}
                </p>
              </div>

              <dl className={styles.spec}>
                <div>
                  <dt>Problem</dt>
                  <dd>{pattern.problem}</dd>
                </div>
                <div>
                  <dt>What we build</dt>
                  <dd>{pattern.build}</dd>
                </div>
                <div>
                  <dt>Measured by</dt>
                  <dd>{pattern.measured}</dd>
                </div>
              </dl>

              <ul className={styles.services} aria-label={`Services used for ${pattern.title}`}>
                {pattern.services.map((slug) => {
                  const service = getService(slug);
                  return service ? (
                    <li key={slug}>
                      <Link href={`/services/${slug}`}>{service.name}</Link>
                    </li>
                  ) : null;
                })}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
