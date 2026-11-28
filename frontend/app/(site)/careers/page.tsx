import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import Photo from "@/components/ui/Photo";
import SectionHeading from "@/components/ui/SectionHeading";
import StepTimeline from "@/components/ui/StepTimeline";
import { CheckList, NumberedGrid, Split } from "@/components/ui/blocks";
import { ArrowRight } from "@/components/ui/icons";
import { PHOTOS } from "@/lib/content/photos";
import { COMPANY } from "@/lib/content/site";
import { breadcrumbJsonLd, jsonLdScript, pageOpenGraph } from "@/lib/seo";
import styles from "./careers.module.css";

const title = "Careers at Techsara | Technology, Healthcare and Professional Roles";
const description =
  "Careers with Techsara: roles with our clients and on our own teams in the United States and India. Why people work with us, how hiring works, what we offer and where to find open roles.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/careers" },
  openGraph: pageOpenGraph({ title, description, path: "/careers" }),
};

/**
 * This page is about working with Techsara. It deliberately lists no jobs: the live list,
 * search and applications are on /jobsearch, one click away.
 *
 * The themes below are the ones the company has always put on its careers page. They are
 * stated in general terms, without the figures, perk lists and testimonials the earlier
 * page carried, because the specifics differ by role and could not be verified
 * (docs/content-trust-audit.md). What applies to a candidate is confirmed by a recruiter.
 */

/** Shown under the headline: the short version of the page. */
const PROMISES = [
  "Pay agreed in writing before you start",
  "A recruiter you can reach, before and after you join",
  "On-site, hybrid and remote roles",
  "Equal opportunity, without exception",
];

const REASONS = [
  {
    title: "Paid from day one",
    desc: "Your compensation is agreed in writing before you start, and it is paid from your first day.",
  },
  {
    title: "Training that keeps you current",
    desc: "We support continued learning and the professional certifications that matter in your field.",
  },
  {
    title: "Equal opportunity, without exception",
    desc: "Your gender, religion, background or address does not set your ceiling here. We do not tolerate discrimination.",
  },
  {
    title: "A recruiter who knows you",
    desc: "Our recruiters talk with you about the role, prepare you for interviews and stay in touch after you start.",
  },
  {
    title: "Room to grow",
    desc: "Contract roles can be extended or become permanent, and each one builds the experience that opens the next.",
  },
  {
    title: "Work that fits your life",
    desc: "We hire for on-site, hybrid and remote roles. Every listing says which, with its location and employment type.",
  },
];

const JOURNEY = [
  { title: "Apply online", desc: "Choose a role and apply in a few minutes. All you need is your resume." },
  {
    title: "Talk with our team",
    desc: "A recruiter reviews your application and talks with you about your goals, strengths and what you want next.",
  },
  {
    title: "Interview and offer",
    desc: "You interview with our team and, for client roles, with the client. We confirm the terms with you in writing.",
  },
  {
    title: "Onboard and grow",
    desc: "We complete the paperwork, help you get started and stay in touch as the role develops.",
  },
];

const OFFER = [
  { label: "Competitive pay", value: "Compensation set against the role and the market, and agreed before you start." },
  { label: "Health coverage", value: "Health insurance for eligible employees." },
  {
    label: "Learning and certifications",
    value: "Support for training and professional certifications relevant to your role.",
  },
  {
    label: "Mentorship",
    value: "Guidance from senior colleagues who review your work and help you plan your next step.",
  },
  { label: "Flexible work", value: "On-site, hybrid and remote arrangements, depending on the position." },
  {
    label: "Sponsorship support",
    value: "Visa sponsorship and immigration coordination for eligible candidates in the roles we place.",
  },
];

const CULTURE = [
  "Clear expectations: you know what a role involves before you say yes.",
  "Straight answers about pay, terms and timelines.",
  "Feedback from people who understand the work.",
  "Respect for every background, in hiring and at work.",
];

export default function CareersPage() {
  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Careers", path: "/careers" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <PageHero
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ]}
        eyebrow="Careers"
        title={
          <>
            Your next role <em>starts here.</em>
          </>
        }
        lead="Techsara places people in technology, healthcare and professional roles with our clients, and hires for our own teams in the United States and India. Tell us what you are looking for, and a recruiter takes it from there."
        actions={
          <>
            <Link href="/jobsearch" className="btn btn-primary btn-lg">
              View open roles
              <ArrowRight size={16} />
            </Link>
            <Link href="/life-at-techsara" className="btn btn-ghost btn-lg">
              Life at Techsara
            </Link>
          </>
        }
        aside={<Photo photo={PHOTOS.laptop} ratio="4 / 3" entrance="load" sizes="(min-width: 64rem) 36vw, 92vw" />}
      />

      <section className={`surface-ink-900 ${styles.promise}`} aria-labelledby="promise-title">
        <div className="container">
          <h2 id="promise-title" className="label">
            What you can count on
          </h2>
          <ul className={`${styles.promiseList} reveal stagger`}>
            {PROMISES.map((promise) => (
              <li key={promise}>{promise}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="surface-paper section" aria-labelledby="why-title">
        <div className="container">
          <SectionHeading
            id="why-title"
            eyebrow="Why Techsara"
            title="A firm that is invested in where you go next."
            lead="Placing people is our business, so your progress is how we measure our own. These are the things we want every candidate to be able to rely on."
          />
          <NumberedGrid items={REASONS} columns={3} as="ul" />
        </div>
      </section>

      <section id="journey" className="surface-paper-deep section" aria-labelledby="journey-title">
        <div className="container">
          <SectionHeading
            id="journey-title"
            eyebrow="Your journey"
            title="From application to your first day."
            lead="Timing varies with the role and the number of interviews. Your recruiter tells you what to expect for the role you applied to."
          />
          <StepTimeline steps={JOURNEY} />
          <p className={`${styles.after} reveal`}>
            <Link href="/jobsearch" className="link-arrow">
              See the roles open now
              <ArrowRight size={15} />
            </Link>
          </p>
        </div>
      </section>

      <section className={`surface-navy ${styles.mission}`} aria-labelledby="careers-mission">
        <div className="container reveal">
          <p className="label">Our mission</p>
          <h2 id="careers-mission" className={styles.missionStatement}>
            {COMPANY.mission}
          </h2>
          <p className={styles.missionText}>
            Creating meaningful careers while solving real business problems for our clients.
          </p>
        </div>
      </section>

      <section className="surface-paper section" aria-labelledby="offer-title">
        <div className="container">
          <Split
            heading={
              <>
                <p className="eyebrow">What we offer</p>
                <h2 id="offer-title" className="h2">
                  Good people deserve good conditions.
                </h2>
                <p className={styles.caveat}>
                  What applies to you depends on the role, the location and the type of employment. Your recruiter
                  confirms the details in writing before you accept an offer.
                </p>
              </>
            }
          >
            <dl className={`${styles.offer} reveal stagger`}>
              {OFFER.map((item) => (
                <div key={item.label}>
                  <dt>{item.label}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </Split>
        </div>
      </section>

      <section className="surface-paper-deep section" aria-labelledby="culture-title">
        <div className="container">
          <Split
            heading={
              <>
                <p className="eyebrow">Our culture</p>
                <h2 id="culture-title" className="h2">
                  The path is yours to choose. <em>The opportunity is yours to build.</em>
                </h2>
                <Photo photo={PHOTOS.standing} ratio="4 / 3" sizes="(min-width: 60rem) 30vw, 92vw" />
              </>
            }
          >
            <div className={styles.culture}>
              <p className={styles.cultureLead}>
                We work with people who care about their craft. In return we aim to be clear about what a role involves,
                honest about where it can lead, and present when you need us.
              </p>
              <CheckList items={CULTURE} />
              <p>
                <Link href="/life-at-techsara" className="link-arrow">
                  More about life at Techsara
                  <ArrowRight size={15} />
                </Link>
              </p>
            </div>
          </Split>
        </div>
      </section>

      <section className="surface-paper section-tight" aria-labelledby="eeo-title">
        <div className={`container ${styles.eeo}`}>
          <h2 id="eeo-title" className="label">
            Equal opportunity
          </h2>
          <p>
            Techsara is an equal opportunity employer. We consider every applicant without regard to race, color,
            religion, sex, sexual orientation, gender identity, national origin, age, disability, veteran status or any
            other legally protected characteristic.
          </p>
        </div>
      </section>

      <section className="surface-ink section" aria-labelledby="careers-cta">
        <div className={`container ${styles.cta} reveal`}>
          <p className="eyebrow">Next step</p>
          <h2 id="careers-cta" className="h1">
            See what is open.
          </h2>
          <p className="lead">
            Search current roles by skill, location and work mode, and apply online. If nothing fits today, send us your
            details and we will keep you in mind.
          </p>
          <div className="btn-row">
            <Link href="/jobsearch" className="btn btn-primary btn-lg">
              View open roles
              <ArrowRight size={16} />
            </Link>
            <Link href="/contact" className="btn btn-ghost btn-lg">
              Ask a question
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
