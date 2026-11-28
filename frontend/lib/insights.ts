/**
 * Server-side access to editorial content: articles (shown at /articles, grouped into
 * sections) and blog posts (shown at /blogs). Both are written in the admin editor and
 * stored in S3 as an index.json plus one content.html per item.
 *
 * Pages read through here on the server, so the content is in the HTML that search
 * engines and assistive technology receive.
 *
 * Where the content comes from, in order:
 *
 *  1. The S3 content store, when this environment is configured for it. Production is.
 *  2. Otherwise, the site named in INSIGHTS_FALLBACK_ORIGIN, read through its public,
 *     read-only article API. This is for review environments that have no store of their
 *     own (the development site), so they show the same published articles as production
 *     without holding any credentials. Nothing is ever written through this path.
 *  3. Otherwise nothing. Every function returns an empty result and pages render an empty
 *     state rather than failing. The same happens if a source cannot be reached.
 */

import { readFromS3 } from "@/lib/s3";
import { htmlToText, sanitizeAuthoredHtml, stripPrivateImages } from "@/lib/sanitize-html";

export type InsightKind = "article" | "blog";

export type Insight = {
  kind: InsightKind;
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  /** Absolute image URL, or an empty string when the item has no cover. */
  coverImage: string;
  category: string;
  /** Articles belong to a section; blog posts do not. */
  sectionId?: string;
  publishedAt: string;
  updatedAt: string;
  author?: { name: string; title?: string };
  takeaways: string[];
  faq: { question: string; answer: string }[];
  keywords: string[];
  seoTitle?: string;
  metaDescription?: string;
};

export type InsightSection = {
  id: string;
  name: string;
  heading: string;
  description: string;
  order: number;
};

type RawRecord = Record<string, unknown>;

const text = (value: unknown): string => (typeof value === "string" ? value.trim() : "");

function isInsightStoreConfigured(): boolean {
  return Boolean(process.env.AWS_S3_BUCKET_NAME && process.env.AWS_REGION);
}

/** Matches the page-level revalidation, so a fallback read is cached for five minutes. */
const FALLBACK_REVALIDATE_SECONDS = 300;
const FALLBACK_TIMEOUT_MS = 8000;

/** The https origin to read published content from when there is no store, if one is set. */
function fallbackOrigin(): string | null {
  const value = process.env.INSIGHTS_FALLBACK_ORIGIN?.trim().replace(/\/+$/, "");
  return value && /^https:\/\/[a-z0-9.-]+$/i.test(value) ? value : null;
}

async function readFallback(path: string): Promise<Record<string, unknown> | null> {
  const origin = fallbackOrigin();
  if (!origin) return null;
  try {
    const response = await fetch(`${origin}${path}`, {
      headers: { accept: "application/json" },
      next: { revalidate: FALLBACK_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(FALLBACK_TIMEOUT_MS),
    });
    if (!response.ok) return null;
    const data: unknown = await response.json();
    return data && typeof data === "object" ? (data as Record<string, unknown>) : null;
  } catch (error) {
    console.error(`[insights] fallback read of ${path} failed:`, error);
    return null;
  }
}

/** Reads one index: "articles/index.json", "blogs/index.json" or "sections/index.json". */
async function readIndex(key: string): Promise<RawRecord[]> {
  if (!isInsightStoreConfigured()) {
    // The public API exposes each index under the name of its folder.
    const collection = key.split("/")[0];
    const data = await readFallback(`/api/${collection}`);
    const records = data?.[collection];
    return Array.isArray(records) ? (records as RawRecord[]) : [];
  }
  try {
    const parsed: unknown = JSON.parse((await readFromS3(key)) || "[]");
    return Array.isArray(parsed) ? (parsed as RawRecord[]) : [];
  } catch (error) {
    console.error(`[insights] could not read ${key}:`, error);
    return [];
  }
}

function toInsight(kind: InsightKind, raw: RawRecord): Insight | null {
  const id = text(raw.id);
  const slug = text(raw.slug);
  const title = text(raw.title);
  if (!id || !slug || !title || text(raw.status) !== "published") return null;

  const author = raw.author as RawRecord | undefined;
  const faq = Array.isArray(raw.faq) ? (raw.faq as RawRecord[]) : [];
  const created = text(raw.createdAt);
  // Blog posts carry an editorial publish date (YYYY-MM-DD); articles only a timestamp.
  const published = text(raw.publishedDate) || created;

  return {
    kind,
    id,
    slug,
    title,
    excerpt: text(raw.excerpt),
    coverImage: text(raw.coverImage),
    category: text(raw.categoryLabel) || text(raw.category) || text(raw.kicker),
    sectionId: text(raw.sectionId) || undefined,
    publishedAt: published,
    updatedAt: text(raw.updatedAt) || published,
    author:
      author && text(author.name) ? { name: text(author.name), title: text(author.title) || undefined } : undefined,
    takeaways: Array.isArray(raw.takeaways) ? raw.takeaways.map(text).filter(Boolean) : [],
    faq: faq
      .map((item) => ({ question: text(item.question), answer: text(item.answer) }))
      .filter((item) => item.question && item.answer),
    keywords: Array.isArray(raw.keywords) ? raw.keywords.map(text).filter(Boolean) : [],
    seoTitle: text(raw.seoTitle) || undefined,
    metaDescription: text(raw.metaDescription) || undefined,
  };
}

const newestFirst = (a: Insight, b: Insight) => b.publishedAt.localeCompare(a.publishedAt);

export async function getArticles(): Promise<Insight[]> {
  const records = await readIndex("articles/index.json");
  return records
    .map((raw) => toInsight("article", raw))
    .filter((item): item is Insight => item !== null)
    .sort(newestFirst);
}

export async function getBlogPosts(): Promise<Insight[]> {
  const records = await readIndex("blogs/index.json");
  return records
    .map((raw) => toInsight("blog", raw))
    .filter((item): item is Insight => item !== null)
    .sort(newestFirst);
}

export async function getArticleSections(): Promise<InsightSection[]> {
  const records = await readIndex("sections/index.json");
  return records
    .map((raw) => ({
      id: text(raw.id),
      name: text(raw.name),
      heading: text(raw.heading) || text(raw.name),
      description: text(raw.description),
      order: typeof raw.order === "number" ? raw.order : 99,
    }))
    .filter((section) => section.id && section.name)
    .sort((a, b) => a.order - b.order);
}

/** The stored body of one item, cleaned for rendering. Empty string if unavailable. */
export async function getInsightBody(kind: InsightKind, id: string): Promise<string> {
  const folder = kind === "article" ? "articles" : "blogs";
  if (!isInsightStoreConfigured()) {
    const data = await readFallback(`/api/${folder}/${encodeURIComponent(id)}`);
    const content = typeof data?.content === "string" ? data.content : "";
    return stripPrivateImages(sanitizeAuthoredHtml(content));
  }
  try {
    const raw = await readFromS3(`${folder}/${id}/content.html`);
    return stripPrivateImages(sanitizeAuthoredHtml(raw));
  } catch (error) {
    console.error(`[insights] could not read body for ${kind} ${id}:`, error);
    return "";
  }
}

/** Estimated reading time in whole minutes, at 220 words a minute. */
export function readingMinutes(html: string): number {
  const words = htmlToText(html).trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export function formatInsightDate(iso: string): string {
  const date = new Date(iso.length === 10 ? `${iso}T00:00:00Z` : iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

export function insightHref(insight: Pick<Insight, "kind" | "slug">): string {
  return `${insight.kind === "article" ? "/articles" : "/blogs"}/${insight.slug}`;
}
