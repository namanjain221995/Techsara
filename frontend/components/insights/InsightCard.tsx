import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import { isOptimizableImage } from "@/lib/content-images";
import { formatInsightDate, insightHref, type Insight } from "@/lib/insights";
import styles from "./insights.module.css";

type Props = {
  insight: Insight;
  variant?: "default" | "featured";
  headingLevel?: "h2" | "h3";
};

/**
 * One article or blog post in a listing. The whole card is a single link, labelled by its
 * title. When an item has no cover image the visual is a typeset panel, not stock art.
 */
export default function InsightCard({ insight, variant = "default", headingLevel: Heading = "h3" }: Props) {
  const date = formatInsightDate(insight.publishedAt);
  return (
    <article className={styles.card} data-variant={variant}>
      <Link href={insightHref(insight)} className={styles.cardLink}>
        <div className={styles.visual}>
          {!insight.coverImage ? null : isOptimizableImage(insight.coverImage) ? (
            // Editors upload covers at arbitrary sizes; the optimizer serves one that fits.
            <Image
              src={insight.coverImage}
              alt=""
              width={1200}
              height={675}
              priority={variant === "featured"}
              sizes={
                variant === "featured"
                  ? "(min-width: 60rem) 58vw, 100vw"
                  : "(min-width: 60rem) 33vw, (min-width: 40rem) 50vw, 100vw"
              }
            />
          ) : (
            // A cover hosted somewhere the optimizer is not allowed to fetch from.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={insight.coverImage}
              alt=""
              loading={variant === "featured" ? "eager" : "lazy"}
              decoding="async"
              width={1200}
              height={675}
            />
          )}
          {insight.coverImage ? null : (
            <span className={styles.placeholder} aria-hidden="true">
              {insight.category || "Techsara"}
            </span>
          )}
        </div>
        <div className={styles.cardBody}>
          {insight.category ? <p className={`label ${styles.category}`}>{insight.category}</p> : null}
          <Heading className={styles.cardTitle}>{insight.title}</Heading>
          {insight.excerpt ? <p className={styles.excerpt}>{insight.excerpt}</p> : null}
          <p className={styles.meta}>
            {date ? <time dateTime={insight.publishedAt}>{date}</time> : null}
            {insight.author ? <span>{insight.author.name}</span> : null}
            <span className={styles.read}>
              Read
              <ArrowRight size={14} />
            </span>
          </p>
        </div>
      </Link>
    </article>
  );
}
