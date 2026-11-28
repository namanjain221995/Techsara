import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import styles from "./CandidateBand.module.css";

/**
 * The homepage speaks mostly to employers. This band is for the other half of a
 * recruiting firm's audience: someone looking for work, who needs one clear way in.
 */
export default function CandidateBand() {
  return (
    <section className={`surface-navy ${styles.band}`} aria-labelledby="candidates-title">
      <div className={`container ${styles.inner} reveal`}>
        <div className={styles.copy}>
          <p className="eyebrow">For job seekers</p>
          <h2 id="candidates-title" className="h2">
            Looking for your next role?
          </h2>
          <p className="lead">
            Search current openings with our clients and on our own teams, and apply online in a few minutes.
          </p>
        </div>
        <div className={`btn-row ${styles.actions}`}>
          <Link href="/jobsearch" className="btn btn-primary btn-lg">
            Search open roles
            <ArrowRight size={16} />
          </Link>
          <Link href="/careers" className="btn btn-ghost btn-lg">
            Careers at Techsara
          </Link>
        </div>
      </div>
    </section>
  );
}
