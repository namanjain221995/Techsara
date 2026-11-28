import type { Metadata } from "next";
import { notFound } from "next/navigation";
import InsightArticle from "@/components/insights/InsightArticle";
import { getBlogPosts, getInsightBody } from "@/lib/insights";
import { htmlToText } from "@/lib/sanitize-html";
import { articleJsonLd, articleOpenGraph, breadcrumbJsonLd, faqPageJsonLd, jsonLdScript } from "@/lib/seo";

type Props = { params: { slug: string } };

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

async function findPost(slug: string) {
  const posts = await getBlogPosts();
  return { post: posts.find((item) => item.slug === slug), posts };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { post } = await findPost(params.slug);
  if (!post) return { title: { absolute: "Post Not Found | Techsara" } };
  const path = `/blogs/${post.slug}`;
  const title = `${post.seoTitle || post.title} | Techsara`;
  const description = post.metaDescription || post.excerpt;
  return {
    title: { absolute: title },
    description,
    keywords: post.keywords.length ? post.keywords : undefined,
    alternates: { canonical: path },
    openGraph: articleOpenGraph({
      title,
      description,
      path,
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      authorName: post.author?.name,
      image: post.coverImage || undefined,
      tags: post.keywords.length ? post.keywords : undefined,
    }),
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { post, posts } = await findPost(params.slug);
  if (!post) notFound();

  const bodyHtml = await getInsightBody("blog", post.id);
  const path = `/blogs/${post.slug}`;
  const related = posts
    .filter((item) => item.id !== post.id)
    .sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category))
    .slice(0, 3);

  const jsonLd: unknown[] = [
    articleJsonLd({
      title: post.title,
      description: post.metaDescription || post.excerpt,
      path,
      publishedDate: post.publishedAt,
      modifiedDate: post.updatedAt,
      authorName: post.author?.name,
      authorTitle: post.author?.title,
      image: post.coverImage || undefined,
      section: post.category || undefined,
      keywords: post.keywords,
      wordCount: bodyHtml ? htmlToText(bodyHtml).trim().split(/\s+/).filter(Boolean).length : undefined,
    }),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Blog", path: "/blogs" },
      { name: post.title, path },
    ]),
  ];
  // The questions are rendered on the page, so they may be marked up.
  if (post.faq.length) jsonLd.push(faqPageJsonLd(post.faq));

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(jsonLd) }} />
      <InsightArticle
        insight={post}
        bodyHtml={bodyHtml}
        related={related}
        listing={{ label: "Blog", href: "/blogs", allLabel: "All blog posts" }}
      />
    </>
  );
}
