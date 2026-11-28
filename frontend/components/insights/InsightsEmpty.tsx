import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import styles from "./insights.module.css";

/**
 * Shown when there is nothing published, or when the content store cannot be reached.
 * It points the reader somewhere useful and never invents placeholder articles.
 */
export default function InsightsEmpty({ label = "articles" }: { label?: string }) {
  return (
    <section className="surface-paper section" aria-labelledby="insights-empty-title">
      <div className={`container ${styles.empty}`}>
        <p className="eyebrow">Nothing to show yet</p>
        <h2 id="insights-empty-title" className="h2">
          Our {label} are being prepared.
        </h2>
        <p className="lead">
          There is nothing published here at the moment. In the meantime, the service pages describe how we approach the
          work, and we are glad to talk through a specific question.
        </p>
        <div className="btn-row">
          <Link href="/services" className="btn btn-primary">
            Explore services
            <ArrowRight size={15} />
          </Link>
          <Link href="/contact" className="btn btn-ghost">
            Ask us a question
          </Link>
        </div>
      </div>
    </section>
  );
}
