import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRight } from "@/components/ui/icons";
import { HIRING_TERMS, RECRUITING_AREAS, SEARCH_STEPS } from "@/lib/content/recruiting";
import styles from "./RecruitingSection.module.css";

type Props = {
  /** Where the two actions lead. The staffing page already is the "start a search" page. */
  primary?: { label: string; href: string };
};

/**
 * Recruiting and staffing: the core of the business, set on the brand navy so it reads as
 * the main statement of the page it is on.
 *
 * Left: what the firm recruits for. Right: how a search runs, as a short timeline whose
 * line draws in when the section is reached, and the terms a hire can be made on. Every
 * statement describes what the service is; none is a count, a speed or a success rate.
 */
export default function RecruitingSection({ primary = { label: "Start a search", href: "/solutions/talent" } }: Props) {
  return (
    <section className={`surface-navy section ${styles.section}`} aria-labelledby="recruiting-title">
      <div className="container">
        <SectionHeading
          id="recruiting-title"
          eyebrow="Recruiting and staffing"
          title="We find and place the people your business needs."
          lead="Recruiting is the core of Techsara. Our recruiters fill technology, healthcare and professional roles for US employers, and stay in touch after the start date."
        />

        <div className={styles.layout}>
          <div className={styles.areas}>
            <h3 className={`label ${styles.groupLabel}`}>What we recruit for</h3>
            <ul className={`${styles.areaList} reveal stagger`}>
              {RECRUITING_AREAS.map((area, index) => (
                <li key={area.title} className={styles.area}>
                  <span className={`num ${styles.areaIndex}`} aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h4 className={styles.areaTitle}>{area.title}</h4>
                  <p className={styles.areaText}>{area.desc}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.search}>
            <h3 className={`label ${styles.groupLabel}`}>How a search runs</h3>
            <ol className={`${styles.steps} reveal`}>
              {SEARCH_STEPS.map((step, index) => (
                <li key={step.title} className={styles.step} style={{ ["--i" as string]: index }}>
                  <span className={styles.dot} aria-hidden="true" />
                  <h4 className={styles.stepTitle}>{step.title}</h4>
                  <p className={styles.stepText}>{step.desc}</p>
                </li>
              ))}
            </ol>

            <h3 className={`label ${styles.groupLabel}`}>Ways to hire</h3>
            <ul className={`${styles.terms} reveal stagger`}>
              {HIRING_TERMS.map((term) => (
                <li key={term}>{term}</li>
              ))}
            </ul>

            <div className={`btn-row ${styles.actions}`}>
              <Link href={primary.href} className="btn btn-primary">
                {primary.label}
                <ArrowRight size={15} />
              </Link>
              <Link href="/jobsearch" className="btn btn-ghost">
                Search open roles
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
