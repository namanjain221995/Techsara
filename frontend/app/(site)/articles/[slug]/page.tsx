import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InsightArticle from "@/components/insights/InsightArticle";
import { getArticles, getInsightBody } from "@/lib/insights";
import { htmlToText } from "@/lib/sanitize-html";
import { articleJsonLd, articleOpenGraph, breadcrumbJsonLd, jsonLdScript } from "@/lib/seo";

type Props = { params: { slug: string } };

// Rendered on first request and cached, then refreshed at most every five minutes.
export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

async function findArticle(slug: string) {
  const articles = await getArticles();
  return { article: articles.find((item) => item.slug === slug), articles };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { article } = await findArticle(params.slug);
  if (!article) return { title: { absolute: "Article Not Found | Techsara" } };
  const path = `/articles/${article.slug}`;
  const title = `${article.title} | Techsara`;
  const description = article.excerpt || `An article from the Techsara team: ${article.title}.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: articleOpenGraph({
      title,
      description,
      path,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      image: article.coverImage || undefined,
      tags: article.category ? [article.category] : undefined,
    }),
  };
}

export default async function ArticlePage({ params }: Props) {
  const { article, articles } = await findArticle(params.slug);
  if (!article) notFound();

  const bodyHtml = await getInsightBody("article", article.id);
  const path = `/articles/${article.slug}`;
  const related = articles
    .filter((item) => item.id !== article.id)
    .sort((a, b) => Number(b.sectionId === article.sectionId) - Number(a.sectionId === article.sectionId))
    .slice(0, 3);

  const jsonLd = [
    articleJsonLd({
      title: article.title,
      description: article.excerpt,
      path,
      publishedDate: article.publishedAt,
      modifiedDate: article.updatedAt,
      image: article.coverImage || undefined,
      section: article.category || undefined,
      wordCount: bodyHtml ? htmlToText(bodyHtml).trim().split(/\s+/).filter(Boolean).length : undefined,
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Insights", path: "/articles" },
      { name: article.title, path },
    ]),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <InsightArticle
        insight={article}
        bodyHtml={bodyHtml}
        related={related}
        listing={{ label: "Insights", href: "/articles", allLabel: "All insights" }}
      />
    </>
  );
}
