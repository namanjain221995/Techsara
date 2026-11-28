import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Globe from "@/components/figures/Globe";
import ConsultationCta from "@/components/sections/ConsultationCta";
import DetailStrip from "@/components/sections/DetailStrip";
import PageHero from "@/components/sections/PageHero";
import Faq from "@/components/ui/Faq";
import SectionHeading from "@/components/ui/SectionHeading";
import { NumberedGrid, Split } from "@/components/ui/blocks";
import { ArrowRight } from "@/components/ui/icons";
import { COMPANY } from "@/lib/content/site";
import { aboutPageJsonLd, breadcrumbJsonLd, faqPageJsonLd, jsonLdScript, pageOpenGraph, personJsonLd } from "@/lib/seo";
import styles from "./about.module.css";

const title = "About Techsara | Recruiting, Staffing and AI Solutions";
const description =
  "Techsara Solutions is a recruiting and staffing firm with an AI and technology practice, founded in 2021, with offices in Frisco, Texas and Warren, New Jersey and delivery teams in India.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/about" },
  openGraph: pageOpenGraph({ title, description, path: "/about" }),
};

const FOUNDERS = [
  {
    slug: "sahil-patel",
    name: "Sahil Patel",
    role: "Founder and CEO",
    photo: "/uploads/CEO.webp",
    bio: [
      "Sahil Patel founded Techsara Solutions in 2021 and leads the company as Founder and CEO.",
      "His focus is creating impact through employment. Under his leadership Techsara has grown around a combined model of enterprise technology delivery, AI capability and specialist talent.",
      "The operating belief is simple: a business should not have to choose between the team that understands the technology and the team that can find the people to sustain it.",
    ],
  },
  {
    slug: "rajvi-patel",
    name: "Rajvi Patel",
    role: "Co-Founder",
    photo: "/uploads/COO.webp",
    bio: [
      "Rajvi Patel co-founded Techsara Solutions and has been part of its leadership from the start.",
      "Her work focuses on helping people navigate a competitive job market, with an emphasis on career opportunity, recruitment transparency and the human side of hiring.",
      "That people-first perspective complements the company's technology focus: growth comes from connecting businesses with the right capability while creating meaningful opportunities for the people behind it.",
    ],
  },
];

/** Principles, each tied to something the company actually does on an engagement. */
const PRINCIPLES = [
  {
    title: "Evidence before opinion",
    desc: "We agree an evaluation set and acceptance criteria before building, and we report against them as the work proceeds.",
  },
  {
    title: "The people who scope the work do the work",
    desc: "Senior engineers stay with an engagement from the first conversation through handover.",
  },
  {
    title: "Honest about limits",
    desc: "We say when a simpler approach is enough, when a project should not go ahead, and what we cannot yet show publicly.",
  },
  {
    title: "People are the point",
    desc: "We place and employ engineers with the care we would want for ourselves. Careers are the mission, not a by-product.",
  },
];

const FAQS = [
  {
    question: "What does Techsara do?",
    answer:
      "Techsara is a recruiting and staffing firm with an AI and technology practice. We recruit and place technology, healthcare and professional talent, and we build and operate enterprise AI systems. Clients work with us through individual placements, dedicated teams or fixed-scope projects.",
  },
  {
    question: "Where is Techsara based?",
    answer:
      "Our headquarters are in Frisco, Texas, with a second US office in Warren, New Jersey. Our delivery teams in India are in Ahmedabad and Noida. We serve enterprise clients in the United States and Canada.",
  },
  {
    question: "Which AI services does Techsara offer?",
    answer:
      "Generative AI and LLM systems, AI agents, computer vision, NLP, speech, document AI, predictive ML, recommendation systems, MLOps, deployment to cloud, on-premise and edge environments, and AI strategy.",
  },
  {
    question: "Does Techsara deploy AI on-premise or in air-gapped environments?",
    answer:
      "Yes. We deploy in the cloud on AWS, Azure and GCP, on customer hardware, in air-gapped networks, and in hybrid and edge configurations, so sensitive data can stay where it has to.",
  },
  {
    question: "How does Techsara handle requirements such as HIPAA or SOC 2?",
    answer:
      "We design systems to support the obligations our clients have under frameworks such as HIPAA and SOC 2, and we document how data is handled so their compliance teams can review it. Ask us about the specifics that apply to your engagement.",
  },
  {
    question: "How can a company start working with Techsara?",
    answer:
      "Book a 30-minute consultation. You will speak with a senior engineer or solutions lead, and we follow up in writing with a recommended engagement model and next steps.",
  },
];

export default function AboutPage() {
  const jsonLd = [
    aboutPageJsonLd({ title, description }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
    ]),
    ...FOUNDERS.map((founder) =>
      personJsonLd({ slug: founder.slug, name: founder.name, jobTitle: founder.role, image: founder.photo }),
    ),
    faqPageJsonLd(FAQS),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <PageHero
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
        eyebrow="Company"
        title={
          <>
            Built for <em>sustained execution.</em>
          </>
        }
        lead="Techsara is a recruiting and staffing firm with an AI and technology practice. We place the people US employers need, and build the AI systems that move their work forward."
        aside={
          <div className={styles.heroFigure}>
            <Globe label="A turning globe marking Techsara's offices in Frisco, Texas and Warren, New Jersey, and its delivery teams in Ahmedabad and Noida, India, with lines joining the two countries." />
          </div>
        }
      />

      <DetailStrip
        id="facts-title"
        label="Techsara at a glance"
        items={[
          { term: "Founded", detail: String(COMPANY.founded) },
          { term: "Headquarters", detail: "Frisco, Texas" },
          {
            term: "US offices",
            detail: COMPANY.offices.map((office) => `${office.city}, ${office.region}`).join(" \u00b7 "),
          },
          { term: "Delivery teams", detail: `${COMPANY.indiaLocations.join(" \u00b7 ")}, India` },
        ]}
      />

      <section className="surface-paper section" aria-labelledby="story-title">
        <div className="container">
          <Split
            heading={
              <>
                <p className="eyebrow">Our story</p>
                <h2 id="story-title" className="h2">
                  Why the company exists.
                </h2>
              </>
            }
          >
            <div className={styles.story}>
              <p className={styles.storyLead}>
                Most firms in this field do one thing: they build systems, or they supply people. Techsara was founded
                on a different belief, that the hardest part of enterprise AI is not the model. It is sustained
                execution.
              </p>
              <p>
                We saw enterprises spend months looking for the right engineers after a project had launched, losing
                momentum and context along the way. So we built a firm where the team that designs an AI system can also
                be the team that runs it over the long term.
              </p>
              <p>
                From Frisco, Texas, we work with enterprise teams across the United States and Canada, deploying AI in
                cloud, on-premise and hybrid environments and staffing the senior engineers who sustain it.
              </p>
            </div>
          </Split>
        </div>
      </section>

      <section className={`surface-navy ${styles.mission}`} aria-labelledby="mission-title">
        <div className="container">
          <p className="label">Our mission</p>
          <h2 id="mission-title" className={styles.missionStatement}>
            {COMPANY.mission}
          </h2>
          <p className={styles.missionText}>
            Creating meaningful careers while solving real business problems for our clients.
          </p>
        </div>
      </section>

      <section className="surface-paper-deep section" aria-labelledby="model-title">
        <div className="container">
          <SectionHeading
            id="model-title"
            eyebrow="Operating model"
            title="Two practices in one company."
            lead="Recruiting and AI engineering are usually bought from different firms. We run them together because each makes the other more dependable."
          />
          <div className={styles.model}>
            <article className="reveal">
              <p className={`num ${styles.modelIndex}`}>01</p>
              <h3 className="h3">Recruiting and staffing</h3>
              <p>
                We recruit for technology, healthcare and professional roles, place individuals and assemble dedicated
                teams, and manage the employment and onboarding behind them, onshore in the United States and offshore
                in India.
              </p>
              <Link href="/solutions" className="link-arrow">
                Staffing
                <ArrowRight size={15} />
              </Link>
            </article>
            <article className="reveal" style={{ ["--reveal-order" as string]: 1 }}>
              <p className={`num ${styles.modelIndex}`}>02</p>
              <h3 className="h3">AI and technology</h3>
              <p>
                We design, build, deploy and operate AI systems: generative AI, agents, vision, document processing,
                predictive models and the platform work that keeps them reliable.
              </p>
              <Link href="/services" className="link-arrow">
                AI services
                <ArrowRight size={15} />
              </Link>
            </article>
            <p className={`${styles.modelJoin} reveal`}>
              The engineers who build a system are often the ones best placed to run it. Having both capabilities means
              a client does not have to start a new search the day a project goes live.
            </p>
          </div>
        </div>
      </section>

      <section className="surface-paper section" aria-labelledby="principles-title">
        <div className="container">
          <SectionHeading
            id="principles-title"
            eyebrow="How we work"
            title="Principles you can check us against."
            lead="Each one describes something we do on an engagement, not something we aspire to."
          />
          <NumberedGrid items={PRINCIPLES} columns={2} />
        </div>
      </section>

      <section className={`surface-ink section ${styles.leadership}`} aria-labelledby="leadership-title">
        <div className="container">
          <SectionHeading
            id="leadership-title"
            eyebrow="Leadership"
            title="The founders."
            lead="Techsara was founded by Sahil Patel and Rajvi Patel, who bring complementary views of technology, talent and growth."
          />
          <div className={styles.founders}>
            {FOUNDERS.map((founder, index) => {
              // The last paragraph of each biography is the idea the person stands for.
              // It is set apart as a statement, in the page's own words: not as a quotation.
              const body = founder.bio.slice(0, -1);
              const belief = founder.bio[founder.bio.length - 1];
              return (
                <article
                  key={founder.slug}
                  className={`${styles.founder} reveal`}
                  style={{ ["--reveal-order" as string]: index }}
                >
                  <header className={styles.founderHead}>
                    <div className={styles.portraitFrame}>
                      <Image
                        src={founder.photo}
                        alt={`${founder.name}, ${founder.role} of Techsara`}
                        width={512}
                        height={512}
                        sizes="(min-width: 40rem) 176px, 112px"
                        className={styles.portrait}
                      />
                    </div>
                    <div className={styles.founderName}>
                      <h3 className={styles.name}>{founder.name}</h3>
                      <p className={styles.role}>{founder.role}</p>
                    </div>
                  </header>
                  <div className={styles.founderCopy}>
                    {body.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <p className={styles.belief}>{belief}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="surface-paper section" aria-labelledby="faq-title">
        <div className="container">
          <Split
            heading={
              <>
                <p className="eyebrow">Questions</p>
                <h2 id="faq-title" className="h2">
                  About the company.
                </h2>
              </>
            }
          >
            <Faq items={FAQS} />
          </Split>
        </div>
      </section>

      <ConsultationCta />
    </>
  );
}
