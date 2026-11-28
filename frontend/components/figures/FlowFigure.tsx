import Node from "@/components/home/DiagramNode";
import MotionFigure from "@/components/home/MotionFigure";
import styles from "@/components/home/diagram.module.css";

export type FlowStep = { title: string; note?: string };

type Props = {
  /** Used to keep SVG ids unique. */
  id: string;
  /** What the figure is about, for its text alternative: "How {name} works". */
  name: string;
  /** Four steps, in order. */
  steps: FlowStep[];
  /** What travels back from the last step to the first. Omit for a one-way sequence. */
  loop?: string;
  /**
   * "auto": steps across from 640px, stacked below. "vertical": stacked at every width,
   * for a figure that sits in the narrow column of a page hero.
   */
  layout?: "auto" | "vertical";
};

/**
 * A short sequence of steps, with an optional loop from the last back to the first, in
 * the same drawing language as the homepage and services figures.
 *
 * It assembles itself when the page loads, then dashes travel along the connectors for
 * as long as it is on screen. Reduced-motion visitors get the still drawing.
 */

const WIDE_X = [0, 164, 328, 492];
const STACKED_Y = [0, 70, 140, 210];

export default function FlowFigure({ id, name, steps, loop, layout = "auto" }: Props) {
  const title = `How ${name} works`;
  const description =
    `${name}, as a sequence: ` +
    steps.map((step) => (step.note ? `${step.title} (${step.note})` : step.title)).join(", then ") +
    (loop ? `. ${loop[0].toUpperCase()}${loop.slice(1)} from the last step returns to the first.` : ".");
  const last = steps.length - 1;

  const stacked = (
    <svg
      className={layout === "vertical" ? styles.vertical : styles.stacked}
      viewBox={`0 0 ${loop ? 340 : 325} 264`}
      role="img"
      aria-labelledby={`${id}-m-title ${id}-m-desc`}
    >
      <title id={`${id}-m-title`}>{title}</title>
      <desc id={`${id}-m-desc`}>{description}</desc>
      <defs>
        <marker id={`${id}-m-arrow`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0.5 7 4 0 7.5" className={styles.arrowHead} />
        </marker>
      </defs>

      <g className={styles.wires} aria-hidden="true">
        <path d="M162.5 52.5V69" markerEnd={`url(#${id}-m-arrow)`} />
        <path d="M162.5 122.5V139" markerEnd={`url(#${id}-m-arrow)`} />
        <path d="M162.5 192.5V209" markerEnd={`url(#${id}-m-arrow)`} />
        {loop ? <path d="M324.5 236H336.5V26H325.5" markerEnd={`url(#${id}-m-arrow)`} /> : null}
      </g>
      <g className={styles.flow} aria-hidden="true">
        <path d="M162.5 52.5V69" />
        <path d="M162.5 122.5V139" />
        <path d="M162.5 192.5V209" />
        {loop ? <path d="M324.5 236H336.5V26H325.5" /> : null}
      </g>

      {steps.map((step, index) => (
        <Node
          key={step.title}
          x={0}
          y={STACKED_Y[index]}
          w={324}
          h={52}
          title={step.title}
          sub={step.note}
          tone={index === last ? "gate" : "default"}
          order={index}
          pulse={index === last}
        />
      ))}
    </svg>
  );

  return (
    <MotionFigure enter>
      {layout === "auto" ? (
        <svg className={styles.wide} viewBox="0 0 620 150" role="img" aria-labelledby={`${id}-title ${id}-desc`}>
          <title id={`${id}-title`}>{title}</title>
          <desc id={`${id}-desc`}>{description}</desc>
          <defs>
            <marker
              id={`${id}-arrow`}
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="7"
              markerHeight="7"
              orient="auto"
            >
              <path d="M0 0.5 7 4 0 7.5" className={styles.arrowHead} />
            </marker>
          </defs>

          <g className={styles.wires} aria-hidden="true">
            <path d="M128.5 32H163" markerEnd={`url(#${id}-arrow)`} />
            <path d="M292.5 32H327" markerEnd={`url(#${id}-arrow)`} />
            <path d="M456.5 32H491" markerEnd={`url(#${id}-arrow)`} />
            {loop ? <path d="M556.5 64.5V110.5H64.5V66" markerEnd={`url(#${id}-arrow)`} /> : null}
          </g>
          <g className={styles.flow} aria-hidden="true">
            <path d="M128.5 32H163" />
            <path d="M292.5 32H327" />
            <path d="M456.5 32H491" />
            {loop ? <path d="M556.5 64.5V110.5H64.5V66" /> : null}
          </g>

          {steps.map((step, index) => (
            <Node
              key={step.title}
              x={WIDE_X[index]}
              y={0}
              w={128}
              h={64}
              title={step.title}
              sub={step.note}
              tone={index === last ? "gate" : "default"}
              order={index}
              pulse={index === last}
            />
          ))}

          {loop ? (
            <text className={styles.note} x="310" y="130" textAnchor="middle" aria-hidden="true">
              {loop}
            </text>
          ) : null}
        </svg>
      ) : null}
      {stacked}
    </MotionFigure>
  );
}
