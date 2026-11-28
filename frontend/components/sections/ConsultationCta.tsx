import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { ArrowRight } from "@/components/ui/icons";
import styles from "./ConsultationCta.module.css";

type Props = {
  title?: string;
  lead?: string;
  /** Embed the contact form beside the copy. Used where a page should end in a form. */
  withForm?: boolean;
  headingId?: string;
};

/** What a visitor can expect from a first conversation. No guarantees, only the format. */
const EXPECTATIONS = [
  {
    term: "Who you will meet",
    detail: "A Techsara lead who can talk through hiring, staffing and technology delivery.",
  },
  {
    term: "What is useful to bring",
    detail: "A brief, a rough idea, or just the problem. An NDA is available before the call if you need one.",
  },
  {
    term: "What happens next",
    detail: "A written follow-up with a recommended engagement model, scope and next steps.",
  },
];

/** The closing call to action shared by every page. */
export default function ConsultationCta({
  title = "Tell us who you need, or what you want to build.",
  lead = "A 30-minute conversation is usually enough to tell whether we can help and which engagement model fits.",
  withForm = false,
  headingId = "cta-title",
}: Props) {
  return (
    <section className={`surface-ink section ${styles.section}`} aria-labelledby={headingId}>
      <div className={`container ${styles.inner}`} data-with-form={withForm || undefined}>
        <div className={styles.copy}>
          <p className="eyebrow">Start a conversation</p>
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
          <p className="lead">{lead}</p>

          <dl className={styles.expect}>
            {EXPECTATIONS.map((item) => (
              <div key={item.term}>
                <dt>{item.term}</dt>
                <dd>{item.detail}</dd>
              </div>
            ))}
          </dl>

          <div className="btn-row">
            <Link href="/book" className="btn btn-primary btn-lg">
              Book a consultation
              <ArrowRight size={16} />
            </Link>
            {withForm ? null : (
              <Link href="/contact" className="btn btn-ghost btn-lg">
                Send a message
              </Link>
            )}
          </div>
        </div>

        {withForm ? (
          <div className={`surface-paper ${styles.form}`}>
            <h3 className={styles.formTitle}>Send a message</h3>
            <p className={styles.formLead}>A Techsara lead replies within one business day.</p>
            <ContactForm variant="inline" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
