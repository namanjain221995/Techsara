import Link from "next/link";
import Backdrop from "@/components/ui/Backdrop";
import { ArrowRight } from "@/components/ui/icons";
import GrowthDiagram from "./GrowthDiagram";
import styles from "./Hero.module.css";

/**
 * The homepage opening. The headline is the company's own line. The copy under it leads
 * with recruiting and staffing, which is the core of the business, and the two buttons
 * serve the two people who arrive here: someone hiring and someone looking for work.
 */

/** The headline in two parts; the second is set in italic. */
const HEADLINE = [
  { text: "Empowering business growth", emphasis: false },
  { text: "through AI, talent and innovation.", emphasis: true },
];

/**
 * Each word sits in its own clipped box so the line can rise into place word by word.
 * The words stay ordinary inline text with spaces between them, so the heading is read,
 * copied and wrapped exactly like an unstyled one.
 */
function Words({ text, start }: { text: string; start: number }) {
  return (
    <>
      {text.split(" ").map((word, index) => (
        <span key={`${word}-${index}`}>
          {index > 0 ? " " : null}
          <span className={styles.word}>
            <span style={{ ["--w" as string]: start + index }}>{word}</span>
          </span>
        </span>
      ))}
    </>
  );
}

export default function Hero() {
  const firstCount = HEADLINE[0].text.split(" ").length;

  return (
    <section className={`surface-ink ${styles.hero}`} aria-labelledby="hero-title">
      <Backdrop />
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <p className="eyebrow">Recruiting, staffing and AI</p>
          <h1 id="hero-title" className={`display ${styles.title}`}>
            <Words text={HEADLINE[0].text} start={0} />{" "}
            <em>
              <Words text={HEADLINE[1].text} start={firstCount} />
            </em>
          </h1>
          <p className={`lead ${styles.lead}`}>
            Techsara is a recruiting and staffing firm with an AI and technology practice. We find and place the people
            your business needs, across IT, healthcare and professional roles, and we build the AI systems that move
            your work forward.
          </p>
          <div className="btn-row">
            <Link href="/solutions/talent" className="btn btn-primary btn-lg">
              Hire talent
              <ArrowRight size={16} />
            </Link>
            <Link href="/jobsearch" className="btn btn-ghost btn-lg">
              Find a job
            </Link>
          </div>
          <p className={styles.assurance}>
            Planning a hire or an AI project?{" "}
            <Link href="/book" className={styles.assuranceLink}>
              Book a 30-minute consultation
            </Link>
            .
          </p>
        </div>

        <div className={`${styles.visual} reveal`}>
          <GrowthDiagram />
        </div>
      </div>
    </section>
  );
}
