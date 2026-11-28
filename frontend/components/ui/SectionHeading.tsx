import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  /** Optional supporting paragraph. In the "split" layout it sits in the right-hand columns. */
  lead?: ReactNode;
  /** Heading element to render. Sections use h2; nested groups can use h3. */
  as?: "h1" | "h2" | "h3";
  id?: string;
  layout?: "split" | "stacked";
  className?: string;
};

/** The standard section opener: eyebrow, serif heading and an optional lead paragraph. */
export default function SectionHeading({
  eyebrow,
  title,
  lead,
  as: Tag = "h2",
  id,
  layout = "split",
  className,
}: Props) {
  const heading = (
    <div className="stack" style={{ ["--stack" as string]: "1.125rem" }}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <Tag id={id} className={Tag === "h1" ? "h1" : "h2"}>
        {title}
      </Tag>
    </div>
  );

  if (layout === "stacked") {
    return (
      <div className={`stack reveal${className ? ` ${className}` : ""}`} style={{ ["--stack" as string]: "1.25rem" }}>
        {heading}
        {lead ? <p className="lead">{lead}</p> : null}
      </div>
    );
  }

  return (
    <div className={`section-head reveal${className ? ` ${className}` : ""}`}>
      {heading}
      {lead ? <p className="lead">{lead}</p> : null}
    </div>
  );
}
