import styles from "./diagram.module.css";

export type DiagramNodeProps = {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  /** A small index shown above the title, used where there is no room for arrows. */
  index?: string;
  /** "gate" carries the amber bar; "run" is tinted to mark where work lands. */
  tone?: "default" | "gate" | "run";
  /** Tighter padding and type, for the narrow composition. */
  compact?: boolean;
  /** Position in the entrance sequence, where a figure animates in. */
  order?: number;
  /** Show the small "live" dot in the top-right corner. */
  pulse?: boolean;
};

/** One labelled box in a diagram. Shared by the homepage figure and the services figure. */
export default function DiagramNode({
  x,
  y,
  w,
  h,
  title,
  sub,
  index,
  tone = "default",
  compact,
  order = 0,
  pulse,
}: DiagramNodeProps) {
  const pad = compact ? 9 : 14;
  const middle = y + h / 2;
  const titleY = sub ? middle - 3 : index ? middle + 11 : middle + 4.5;
  return (
    <g
      className={styles.node}
      data-tone={tone}
      data-compact={compact || undefined}
      style={{ ["--n" as string]: order }}
    >
      <rect x={x + 0.5} y={y + 0.5} width={w} height={h} rx={3} />
      {tone === "gate" ? <rect className={styles.gateBar} x={x + 0.5} y={y + 0.5} width={3} height={h} /> : null}
      {index ? (
        <text className={styles.index} x={x + pad} y={middle - 7}>
          {index}
        </text>
      ) : null}
      <text className={styles.title} x={x + pad} y={titleY}>
        {title}
      </text>
      {sub ? (
        <text className={styles.sub} x={x + pad} y={middle + 14}>
          {sub}
        </text>
      ) : null}
      {pulse ? <circle className={styles.pulse} cx={x + w - 16} cy={y + 14} r={3.5} /> : null}
    </g>
  );
}
