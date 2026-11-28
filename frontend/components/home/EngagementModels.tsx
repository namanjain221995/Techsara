import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRight } from "@/components/ui/icons";
import { SOLUTIONS } from "@/lib/content/solutions";
import styles from "./EngagementModels.module.css";

/**
 * The four engagement models side by side, so a visitor can see which one fits by what
 * they need and what they want to keep control of. A real table: the comparison is the
 * point, and assistive technology can read it by row and column.
 */
export default function EngagementModels({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return (
    <section className="surface-paper section" aria-labelledby="engagement-title">
      <div className="container">
        <SectionHeading
          as={headingLevel}
          id="engagement-title"
          eyebrow="How we engage"
          title="Four ways to work with us."
          lead="Choose by what you want to keep control of. Each model stands alone, and one often leads to the next."
        />

        <div className={`${styles.wrap} reveal`}>
          <table className={styles.table}>
            <caption className="sr-only">Comparison of Techsara engagement models</caption>
            <thead>
              <tr>
                <th scope="col">Model</th>
                <th scope="col">You need</th>
                <th scope="col">We provide</th>
                <th scope="col">You keep</th>
                <th scope="col">
                  <span className="sr-only">Details</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {SOLUTIONS.map((solution, index) => (
                <tr key={solution.slug}>
                  <th scope="row">
                    <span className={`num ${styles.index}`}>{String(index + 1).padStart(2, "0")}</span>
                    <span className={styles.name}>{solution.name}</span>
                    <span className={styles.model}>{solution.model}</span>
                  </th>
                  <td data-label="You need">{solution.comparison.need}</td>
                  <td data-label="We provide">{solution.comparison.provide}</td>
                  <td data-label="You keep">{solution.comparison.keep}</td>
                  <td className={styles.action}>
                    <Link href={`/solutions/${solution.slug}`} className="link-arrow">
                      <span>
                        Details<span className="sr-only">: {solution.name}</span>
                      </span>
                      <ArrowRight size={15} />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
