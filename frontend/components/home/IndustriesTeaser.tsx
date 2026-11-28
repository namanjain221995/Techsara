import Link from "next/link";
import SectionHeading from "@/components/ui/SectionHeading";
import { ArrowRight } from "@/components/ui/icons";
import { INDUSTRIES } from "@/lib/content/industries";
import styles from "./IndustriesTeaser.module.css";

/** Industries, each with the use cases that make it concrete. Links into /industries. */
export default function IndustriesTeaser() {
  return (
    <section className="surface-paper section" aria-labelledby="industries-title">
      <div className="container">
        <SectionHeading
          id="industries-title"
          eyebrow="Industries"
          title="Built for regulated and operational environments."
          lead="The work changes with the sector: what the data is, who may see it, and where a model is allowed to run."
        />

        <ul className={styles.list}>
          {INDUSTRIES.map((industry) => (
            <li key={industry.slug} className="reveal">
              <Link href={`/industries#${industry.slug}`} className={styles.item}>
                <span className={styles.name}>{industry.name}</span>
                <span className={styles.cases}>{industry.useCases.map((useCase) => useCase.title).join(" · ")}</span>
                <ArrowRight size={16} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
