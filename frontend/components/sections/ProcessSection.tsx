import SectionHeading from "@/components/ui/SectionHeading";
import { PROCESS_STEPS } from "@/lib/content/home";
import styles from "./ProcessSection.module.css";

type Props = {
  eyebrow?: string;
  title?: string;
  lead?: string;
  surface?: "surface-paper" | "surface-paper-deep";
};

/** The six-step delivery method, used on the homepage and on delivery-focused pages. */
export default function ProcessSection({
  eyebrow = "How we deliver",
  title = "A method built around evidence.",
  lead = "The same six steps on every engagement, so quality is something we measure together, not something you take on trust.",
  surface = "surface-paper-deep",
}: Props) {
  return (
    <section className={`${surface} section`} aria-labelledby="process-title">
      <div className="container">
        <SectionHeading id="process-title" eyebrow={eyebrow} title={title} lead={lead} />
        <ol className={styles.steps}>
          {PROCESS_STEPS.map((step, index) => (
            <li
              key={step.title}
              className={`${styles.step} reveal`}
              style={{ ["--reveal-order" as string]: index % 3 }}
            >
              <span className={`num ${styles.number}`} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.text}>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
