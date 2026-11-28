import IndustryIcon from "./IndustryIcon";
import figure from "@/components/home/diagram.module.css";
import styles from "./IndustryOrbit.module.css";

/**
 * The eight sectors circling one engineering discipline: a ring tilted into the page and
 * turning slowly, with each sector's badge kept facing the viewer as it goes round.
 *
 * Built with CSS 3D transforms only: no script runs and nothing is downloaded for it.
 * The sector names are the links listed directly under the hero, so the figure itself is
 * a single image with a text alternative and its contents are hidden from screen readers.
 * With reduced motion the ring is still.
 */

const SECTORS: { slug: string; label: string }[] = [
  { slug: "healthcare", label: "Healthcare" },
  { slug: "financial-services", label: "Finance" },
  { slug: "manufacturing", label: "Manufacturing" },
  { slug: "software", label: "Software" },
  { slug: "public-sector", label: "Public sector" },
  { slug: "cybersecurity", label: "Security" },
  { slug: "energy", label: "Energy" },
  { slug: "retail", label: "Retail" },
];

export default function IndustryOrbit() {
  return (
    <figure className={figure.figure}>
      <div
        className={styles.scene}
        role="img"
        aria-label="Eight sectors arranged in a ring around AI engineering: healthcare, financial services, manufacturing, software, the public sector, cybersecurity, energy and retail."
      >
        <div className={styles.plane} aria-hidden="true">
          <div className={styles.track} />
          <div className={`${styles.track} ${styles.trackInner}`} />
          <div className={styles.ring}>
            {SECTORS.map((sector, index) => (
              <div
                key={sector.slug}
                className={styles.item}
                style={{ ["--a" as string]: `${index * 45}deg`, ["--i" as string]: index }}
              >
                <div className={styles.badge}>
                  <span className={styles.disc}>
                    <IndustryIcon slug={sector.slug} size={22} />
                  </span>
                  <span className={styles.name}>{sector.label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.core} aria-hidden="true">
          <span>AI</span>
          <small>engineering</small>
        </div>
      </div>
    </figure>
  );
}
