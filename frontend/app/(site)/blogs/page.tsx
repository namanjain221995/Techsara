import type { Metadata } from "next";
import InsightCard from "@/components/insights/InsightCard";
import InsightsEmpty from "@/components/insights/InsightsEmpty";
import ConsultationCta from "@/components/sections/ConsultationCta";
import PageHero from "@/components/sections/PageHero";
import { getBlogPosts } from "@/lib/insights";
import { blogJsonLd, breadcrumbJsonLd, jsonLdScript, pageOpenGraph } from "@/lib/seo";
import styles from "@/components/insights/insights.module.css";

/**
 * The blog listing. By the client's decision it is not linked from the header or footer,
 * but it is indexable and listed in the sitemap.
 */

const title = "Techsara Blog | Enterprise AI, Staffing, Cloud and MLOps";
const description =
  "Longer reads from Techsara on enterprise AI, technology staffing, cloud and MLOps for engineering and technology leaders at US companies.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/blogs" },
  openGraph: pageOpenGraph({ title, description, path: "/blogs" }),
};

export const revalidate = 300;

export default async function BlogIndexPage() {
  const posts = await getBlogPosts();
  const [featured, ...rest] = posts;

  const jsonLd = [
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
    ]),
    ...(posts.length
      ? [
          blogJsonLd(
            posts.map((post) => ({
              title: post.title,
              description: post.metaDescription || post.excerpt,
              path: `/blogs/${post.slug}`,
              datePublished: post.publishedAt,
            })),
          ),
        ]
      : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />

      <PageHero
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blogs" },
        ]}
        eyebrow="Blog"
        title="Longer reads on AI, cloud and engineering teams."
        lead="Guides and frameworks from the Techsara team for engineering and technology leaders."
      />

      {!featured ? (
        <InsightsEmpty label="blog posts" />
      ) : (
        <section className="surface-paper section" aria-label="Blog posts">
          <div className="container">
            <div className={rest.length ? styles.featured : undefined}>
              <InsightCard insight={featured} variant="featured" headingLevel="h2" />
            </div>
            {rest.length ? (
              <div className={styles.grid}>
                {rest.map((post) => (
                  <InsightCard key={post.id} insight={post} headingLevel="h2" />
                ))}
              </div>
            ) : null}
          </div>
        </section>
      )}

      <ConsultationCta />
    </>
  );
}
