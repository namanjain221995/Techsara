import type { Metadata } from "next";
import InsightCard from "@/components/insights/InsightCard";
import InsightsEmpty from "@/components/insights/InsightsEmpty";
import PageHero from "@/components/sections/PageHero";
import ConsultationCta from "@/components/sections/ConsultationCta";
import { getArticleSections, getArticles, type Insight } from "@/lib/insights";
import { breadcrumbJsonLd, jsonLdScript, pageOpenGraph } from "@/lib/seo";
import styles from "@/components/insights/insights.module.css";

const title = "Insights on Enterprise AI, Cloud and Engineering Teams | Techsara";
const description =
  "Articles from the Techsara team on building, deploying and staffing enterprise AI: generative AI, MLOps, cloud and on-premise deployment, and how engineering teams are put together.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/articles" },
  openGraph: pageOpenGraph({ title, description, path: "/articles" }),
};

// Articles are edited in the admin area; the page picks up changes within five minutes.
export const revalidate = 300;

export default async function ArticlesPage() {
  const [articles, sections] = await Promise.all([getArticles(), getArticleSections()]);

  const jsonLd = breadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Insights", path: "/articles" },
  ]);

  const [featured, ...rest] = articles;

  // Group what is left by section, in the order editors set. Anything whose section no
  // longer exists is still shown, under a general heading, rather than dropped.
  const groups = sections
    .map((section) => ({ section, items: rest.filter((article) => article.sectionId === section.id) }))
    .filter((group) => group.items.length > 0);
  const knownIds = new Set(sections.map((section) => section.id));
  const ungrouped: Insight[] = rest.filter((article) => !article.sectionId || !knownIds.has(article.sectionId));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <PageHero
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Insights", path: "/articles" },
        ]}
        eyebrow="Insights"
        title="Notes from the work."
        lead="Articles from the Techsara team on building, deploying and staffing enterprise AI."
      />

      {!featured ? (
        <InsightsEmpty label="articles" />
      ) : (
        <section className="surface-paper section" aria-label="Articles">
          <div className="container">
            <div className={styles.featured}>
              <InsightCard insight={featured} variant="featured" headingLevel="h2" />
            </div>

            {groups.length > 1 ? (
              <nav aria-label="Topics">
                <ul className={styles.topicNav}>
                  {groups.map(({ section }) => (
                    <li key={section.id}>
                      <a href={`#topic-${section.id}`}>{section.name}</a>
                    </li>
                  ))}
                </ul>
              </nav>
            ) : null}

            {groups.map(({ section, items }) => (
              <section
                key={section.id}
                id={`topic-${section.id}`}
                className={styles.topic}
                aria-labelledby={`topic-${section.id}-title`}
              >
                <div className={styles.topicHead}>
                  <h2 id={`topic-${section.id}-title`} className="h2">
                    {section.name}
                  </h2>
                  {section.description ? <p>{section.description}</p> : null}
                </div>
                <div className={styles.grid}>
                  {items.map((article) => (
                    <InsightCard key={article.id} insight={article} />
                  ))}
                </div>
              </section>
            ))}

            {ungrouped.length ? (
              <section className={styles.topic} aria-labelledby="topic-more-title">
                <div className={styles.topicHead}>
                  <h2 id="topic-more-title" className="h2">
                    {groups.length ? "More articles" : "Latest articles"}
                  </h2>
                </div>
                <div className={styles.grid}>
                  {ungrouped.map((article) => (
                    <InsightCard key={article.id} insight={article} />
                  ))}
                </div>
              </section>
            ) : null}
          </div>
        </section>
      )}

      <ConsultationCta />
    </>
  );
}
