import styles from "./StepTimeline.module.css";

type Props = {
  steps: { title: string; desc: string }[];
  headingLevel?: "h3" | "h4";
};

/**
 * Steps in order, joined by a line. The line draws from the first step to the last when
 * the list is scrolled to, and each marker fills as the line reaches it. Down the side on
 * a phone, across the top from 64rem.
 *
 * It is an ordered list of headings and sentences first: with no script, no styles or
 * reduced motion it reads the same, with the line already drawn.
 */
export default function StepTimeline({ steps, headingLevel: Heading = "h3" }: Props) {
  return (
    <ol className={`${styles.timeline} reveal`} style={{ ["--count" as string]: steps.length }}>
      {steps.map((step, index) => (
        <li key={step.title} className={styles.step} style={{ ["--i" as string]: index }}>
          <span className={styles.dot} aria-hidden="true" />
          <span className={`num ${styles.index}`} aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
          <Heading className={styles.title}>{step.title}</Heading>
          <p className={styles.text}>{step.desc}</p>
        </li>
      ))}
    </ol>
  );
}
