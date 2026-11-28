import type { MetadataRoute } from "next";
import { getArticles, getBlogPosts } from "@/lib/insights";
import { getServiceSlugs } from "@/lib/content/services";
import { SOLUTION_SLUGS } from "@/lib/content/solutions";
import { SITE } from "@/lib/seo";

// The date the static pages last changed materially. A fixed value keeps the sitemap
// stable between builds; articles and posts carry their own dates.
const LAST_MODIFIED = new Date("2026-11-29");

// Articles and posts are edited outside the build, so the sitemap is refreshed hourly.
export const revalidate = 3600;

type Frequency = MetadataRoute.Sitemap[number]["changeFrequency"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entry = (path: string, priority: number, changeFrequency: Frequency): MetadataRoute.Sitemap[number] => ({
    url: `${SITE.url}${path}`,
    lastModified: LAST_MODIFIED,
    changeFrequency,
    priority,
  });

  const staticPages: MetadataRoute.Sitemap = [
    entry("/", 1.0, "weekly"),
    entry("/services", 0.9, "monthly"),
    entry("/solutions", 0.9, "monthly"),
    entry("/industries", 0.7, "monthly"),
    entry("/about", 0.7, "monthly"),
    entry("/articles", 0.7, "weekly"),
    // The blog is deliberately absent from the site navigation but is meant to be indexed.
    entry("/blogs", 0.7, "weekly"),
    entry("/contact", 0.8, "monthly"),
    entry("/book", 0.8, "monthly"),
    entry("/careers", 0.6, "weekly"),
    entry("/life-at-techsara", 0.5, "monthly"),
    entry("/jobsearch", 0.6, "daily"),
    entry("/privacy-policy", 0.3, "yearly"),
    entry("/eula", 0.3, "yearly"),
  ];

  // /services/{generative-ai, ...} are the AI services; /solutions/{talent, ...} are the
  // engagement models. (These two were previously listed under each other's prefix,
  // which put URLs that return 404 into the sitemap.)
  const servicePages = getServiceSlugs().map((slug) => entry(`/services/${slug}`, 0.8, "monthly"));
  const solutionPages = SOLUTION_SLUGS.map((slug) => entry(`/solutions/${slug}`, 0.8, "monthly"));

  const [articles, posts] = await Promise.all([getArticles(), getBlogPosts()]);
  const dated = (path: string, iso: string): MetadataRoute.Sitemap[number] => {
    const date = new Date(iso);
    return {
      url: `${SITE.url}${path}`,
      lastModified: Number.isNaN(date.getTime()) ? LAST_MODIFIED : date,
      changeFrequency: "monthly",
      priority: 0.7,
    };
  };
  const articlePages = articles.map((article) => dated(`/articles/${article.slug}`, article.updatedAt));
  const blogPages = posts.map((post) => dated(`/blogs/${post.slug}`, post.updatedAt));

  return [...staticPages, ...servicePages, ...solutionPages, ...articlePages, ...blogPages];
}
