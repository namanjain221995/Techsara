import Link from "next/link";
import Photo from "@/components/ui/Photo";
import { ArrowRight } from "@/components/ui/icons";
import { PHOTOS } from "@/lib/content/photos";
import { COMPANY } from "@/lib/content/site";
import styles from "./TechsaraPositioningSection.module.css";

/**
 * "Who we are": Techsara provides both people and technology, delivered by onshore and
 * offshore teams, in service of the company mission.
 *
 * The body copy is company-approved wording. One sentence uses the approved alternative
 * ("collaborate across time zones") because round-the-clock client support is not
 * documented anywhere the site can point to.
 */

const PATHWAY = ["Talent", "Technology", "Business impact"];

type Theme = { title: string; text: string; icon: JSX.Element };

const iconProps = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  focusable: false,
};

const THEMES: Theme[] = [
  {
    title: "Talent",
    text: "Skilled professionals and engineering teams across technology disciplines.",
    icon: (
      <svg {...iconProps}>
        <circle cx="9" cy="8" r="3" />
        <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
        <circle cx="17.25" cy="9" r="2.25" />
        <path d="M16 14.3c2.9.3 5 2.7 5 5.7" />
      </svg>
    ),
  },
  {
    title: "AI and Technology",
    text: "Solutions covering strategy, architecture, engineering, deployment, and ongoing improvement.",
    icon: (
      <svg {...iconProps}>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
        <path d="M10 6.5h4.5a3 3 0 0 1 3 3V14" />
        <circle cx="6.5" cy="17.5" r="2.5" />
      </svg>
    ),
  },
  {
    title: "Global Delivery",
    text: "Onshore and offshore collaboration designed to support continuous progress and faster execution.",
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.9 3.1 2.9 14.9 0 18M12 3c-2.9 3.1-2.9 14.9 0 18" />
      </svg>
    ),
  },
];

export default function TechsaraPositioningSection() {
  return (
    <section className={`surface-paper section ${styles.section}`} aria-labelledby="positioning-title">
      <div className="container">
        <div className={styles.top}>
          <div className={styles.head}>
            <p className="eyebrow reveal">Who we are</p>
            <h2 id="positioning-title" className={`${styles.title} reveal`}>
              <span>The right talent.</span>
              <span>The right technology.</span>
              <span>
                <em>Real business impact.</em>
              </span>
            </h2>

            {/* The model as a pathway. It is a real list, so it reads correctly with no
                styles or motion; the line draws once when the section scrolls into view. */}
            <ol className={`${styles.pathway} reveal`} aria-label="How the Techsara model connects">
              {PATHWAY.map((step, index) => (
                <li key={step} className={styles.step} style={{ ["--i" as string]: index }}>
                  <span className={styles.node} aria-hidden="true" />
                  <span className={styles.stepLabel}>{step}</span>
                </li>
              ))}
            </ol>

            <Photo
              photo={PHOTOS.conversation}
              ratio="3 / 2"
              sizes="(min-width: 64rem) 46vw, 92vw"
              className={styles.photo}
            />
          </div>

          <div className={`${styles.body} reveal`}>
            <p className={styles.opening}>
              At Techsara, we help enterprises build, scale, and innovate by giving them the right talent and the right
              technology.
            </p>
            <p>
              We connect organizations with skilled IT professionals across disciplines, and we deliver technology
              solutions with a focus on AI, from strategy to deployment. Our onshore and offshore teams collaborate
              across time zones, helping clients maintain momentum and accelerate delivery.
            </p>

            <div className={styles.mission} role="group" aria-labelledby="mission-label">
              <p id="mission-label" className="label">
                Our mission
              </p>
              <p className={styles.missionStatement}>{COMPANY.mission}</p>
              <p className={styles.missionText}>
                Creating meaningful careers while solving real business problems for our clients.
              </p>
            </div>

            <p>If you&rsquo;re growing your technology team or building AI capability, let&rsquo;s connect.</p>

            <div className="btn-row">
              <Link href="/solutions" className="btn btn-primary">
                Build your technology team
                <ArrowRight size={15} />
              </Link>
              <Link href="/services" className="btn btn-ghost">
                Explore our AI capabilities
              </Link>
            </div>
          </div>
        </div>

        <ul className={styles.themes}>
          {THEMES.map((theme, index) => (
            <li key={theme.title} className={`${styles.theme} reveal`} style={{ ["--reveal-order" as string]: index }}>
              <span className={styles.themeIcon}>{theme.icon}</span>
              <h3 className={styles.themeTitle}>{theme.title}</h3>
              <p className={styles.themeText}>{theme.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
