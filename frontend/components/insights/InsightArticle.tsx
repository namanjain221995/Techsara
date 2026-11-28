import Image from "next/image";
import Link from "next/link";
import ConsultationCta from "@/components/sections/ConsultationCta";
import Faq from "@/components/ui/Faq";
import { ArrowRight } from "@/components/ui/icons";
import { isOptimizableImage } from "@/lib/content-images";
import { formatInsightDate, readingMinutes, type Insight } from "@/lib/insights";
import InsightCard from "./InsightCard";
import styles from "./insights.module.css";

type Props = {
  insight: Insight;
  /** Sanitized body HTML. */
  bodyHtml: string;
  related: Insight[];
  /** The listing this piece belongs to, for the breadcrumb and the "back" link. */
  listing: { label: string; href: string; allLabel: string };
};

/** The reading view shared by /articles/[slug] and /blogs/[slug]. */
export default function InsightArticle({ insight, bodyHtml, related, listing }: Props) {
  const date = formatInsightDate(insight.publishedAt);
  const minutes = bodyHtml ? readingMinutes(bodyHtml) : 0;

  return (
    <>
      <article>
        <header className={`surface-ink ${styles.articleHero}`}>
          <div className={`container ${styles.articleHeroInner}`}>
            <nav aria-label="Breadcrumb" className={styles.crumbs}>
              <Link href={listing.href}>{listing.label}</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{insight.category || "Article"}</span>
            </nav>
            {insight.category ? <p className="eyebrow">{insight.category}</p> : null}
            <h1 className={`h1 ${styles.articleTitle}`}>{insight.title}</h1>
            {insight.excerpt ? <p className="lead">{insight.excerpt}</p> : null}
            <p className={styles.byline}>
              {insight.author ? (
                <span>
                  {insight.author.name}
                  {insight.author.title ? `, ${insight.author.title}` : ""}
                </span>
              ) : (
                <span>Techsara</span>
              )}
              {date ? <time dateTime={insight.publishedAt}>{date}</time> : null}
              {minutes ? <span>{minutes} min read</span> : null}
            </p>
          </div>
        </header>

        <div className={`surface-paper ${styles.articleBody}`}>
          <div className={`container ${styles.articleGrid}`}>
            {insight.coverImage ? (
              <figure className={styles.cover}>
                {isOptimizableImage(insight.coverImage) ? (
                  <Image
                    src={insight.coverImage}
                    alt=""
                    width={1200}
                    height={675}
                    priority
                    sizes="(min-width: 62rem) 62rem, 100vw"
                  />
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={insight.coverImage} alt="" width={1200} height={675} decoding="async" />
                )}
              </figure>
            ) : null}

            {insight.takeaways.length ? (
              <aside className={styles.takeaways} aria-labelledby="takeaways-title">
                <h2 id="takeaways-title" className="label">
                  Key takeaways
                </h2>
                <ul>
                  {insight.takeaways.map((takeaway) => (
                    <li key={takeaway}>{takeaway}</li>
                  ))}
                </ul>
              </aside>
            ) : null}

            {bodyHtml ? (
              <div className={`prose ${styles.prose}`} dangerouslySetInnerHTML={{ __html: bodyHtml }} />
            ) : (
              <p className={styles.unavailable}>
                The body of this piece could not be loaded. Please try again shortly.
              </p>
            )}

            {insight.faq.length ? (
              <section className={styles.faq} aria-labelledby="article-faq-title">
                <h2 id="article-faq-title" className="h2">
                  Questions and answers
                </h2>
                <Faq items={insight.faq} />
              </section>
            ) : null}

            <p className={styles.back}>
              <Link href={listing.href} className="link-arrow">
                {listing.allLabel}
                <ArrowRight size={15} />
              </Link>
            </p>
          </div>
        </div>
      </article>

      {related.length ? (
        <section className="surface-paper-deep section-tight" aria-labelledby="related-insights-title">
          <div className="container">
            <p className="eyebrow">Keep reading</p>
            <h2 id="related-insights-title" className={`h2 ${styles.relatedTitle}`}>
              Related pieces.
            </h2>
            <div className={styles.grid}>
              {related.map((item) => (
                <InsightCard key={item.id} insight={item} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <ConsultationCta title="Want to talk through how this applies to you?" />
    </>
  );
}
