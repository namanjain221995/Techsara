import Node from "./DiagramNode";
import MotionFigure from "./MotionFigure";
import styles from "./diagram.module.css";

/**
 * Hero figure: the two practices of the firm and the outcome both serve.
 *
 * The top lane is recruiting and staffing, the bottom lane is the AI and technology
 * practice, and both arrive at the same place. Drawn as original SVG in two compositions
 * so the labels stay legible: a wide layout from 640px and a stacked layout below it,
 * where numbered steps stand in for the arrows there is no room to draw.
 *
 * The steps arrive in sequence when the page loads, then moving dashes show direction.
 * The dashes pause off screen, can be paused by hand (see MotionFigure), and are removed
 * entirely for reduced-motion users, where the arrowheads and numbers carry the same
 * information.
 */

const TITLE = "How Techsara works: talent and technology, one outcome";

const DESCRIPTION =
  "Diagram of the two practices at Techsara. The talent practice moves from a role brief to sourcing, screening " +
  "and placing people. The AI and technology practice moves from strategy to building, deploying and operating " +
  "systems. Both lead to the same outcome: business growth, through the right people and the right systems.";

type Step = { title: string; short: string; sub: string };

const TALENT: Step[] = [
  { title: "Role brief", short: "Brief", sub: "what you need" },
  { title: "Source", short: "Source", sub: "who fits" },
  { title: "Screen", short: "Screen", sub: "skills, fit" },
  { title: "Place", short: "Place", sub: "hire, onboard" },
];

const TECHNOLOGY: Step[] = [
  { title: "Strategy", short: "Strategy", sub: "what to build" },
  { title: "Build", short: "Build", sub: "data, models" },
  { title: "Deploy", short: "Deploy", sub: "cloud, on-prem" },
  { title: "Operate", short: "Operate", sub: "run, improve" },
];

/** Left edge of each of the four steps in a lane. */
const WIDE_X = [0, 118, 236, 354];
const STACKED_X = [0, 83, 166, 249];

/** The last step in each lane is tinted: it is where the work lands. */
const toneFor = (index: number, steps: Step[]) => (index === steps.length - 1 ? "run" : "default");

function Wide() {
  return (
    <svg className={styles.wide} viewBox="0 0 620 268" role="img" aria-labelledby="growth-title growth-desc">
      <title id="growth-title">{TITLE}</title>
      <desc id="growth-desc">{DESCRIPTION}</desc>
      <defs>
        <marker id="growth-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0.5 7 4 0 7.5" className={styles.arrowHead} />
        </marker>
      </defs>

      <g className={styles.zones} aria-hidden="true">
        <text x="0" y="12">
          Talent
        </text>
        <text x="0" y="174">
          AI and technology
        </text>
        <path d="M0 24H454M0 186H454" />
      </g>

      {/* Connectors: the static line carries the arrowhead, the overlay carries the motion. */}
      <g className={styles.wires} aria-hidden="true">
        <path d="M100.5 70H117" markerEnd="url(#growth-arrow)" />
        <path d="M218.5 70H235" markerEnd="url(#growth-arrow)" />
        <path d="M336.5 70H353" markerEnd="url(#growth-arrow)" />
        <path d="M454.5 70H550.5V108" markerEnd="url(#growth-arrow)" />
        <path d="M100.5 232H117" markerEnd="url(#growth-arrow)" />
        <path d="M218.5 232H235" markerEnd="url(#growth-arrow)" />
        <path d="M336.5 232H353" markerEnd="url(#growth-arrow)" />
        <path d="M454.5 232H550.5V194" markerEnd="url(#growth-arrow)" />
      </g>
      <g className={styles.flow} aria-hidden="true">
        <path d="M100.5 70H117" />
        <path d="M218.5 70H235" />
        <path d="M336.5 70H353" />
        <path d="M454.5 70H550.5V108" />
        <path d="M100.5 232H117" />
        <path d="M218.5 232H235" />
        <path d="M336.5 232H353" />
        <path d="M454.5 232H550.5V194" />
      </g>

      {TALENT.map((step, index) => (
        <Node
          key={step.title}
          x={WIDE_X[index]}
          y={38}
          w={100}
          h={64}
          title={step.title}
          sub={step.sub}
          tone={toneFor(index, TALENT)}
          order={index}
        />
      ))}
      {TECHNOLOGY.map((step, index) => (
        <Node
          key={step.title}
          x={WIDE_X[index]}
          y={200}
          w={100}
          h={64}
          title={step.title}
          sub={step.sub}
          tone={toneFor(index, TECHNOLOGY)}
          order={index + 1}
        />
      ))}

      <g className={styles.node} data-tone="gate" style={{ ["--n" as string]: 6 }}>
        <rect x={480.5} y={109.5} width={139} height={84} rx={3} />
        <rect className={styles.gateBar} x={480.5} y={109.5} width={3} height={84} />
        <text className={styles.title} x={496} y={140}>
          Business growth
        </text>
        <text className={styles.sub} x={496} y={160}>
          the right people,
        </text>
        <text className={styles.sub} x={496} y={174}>
          the right systems
        </text>
        <circle className={styles.pulse} cx={604} cy={123.5} r={3.5} />
      </g>
    </svg>
  );
}

function Stacked() {
  return (
    <svg className={styles.stacked} viewBox="0 0 340 262" role="img" aria-labelledby="growth-m-title growth-m-desc">
      <title id="growth-m-title">{TITLE}</title>
      <desc id="growth-m-desc">{DESCRIPTION}</desc>
      <defs>
        <marker id="growth-m-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0.5 7 4 0 7.5" className={styles.arrowHead} />
        </marker>
      </defs>

      <g className={styles.zones} aria-hidden="true">
        <text x="0" y="10">
          Talent
        </text>
        <text x="0" y="104">
          AI and technology
        </text>
      </g>

      <g className={styles.wires} aria-hidden="true">
        <path d="M75.5 45H83M158.5 45H166M241.5 45H249" />
        <path d="M75.5 139H83M158.5 139H166M241.5 139H249" />
        <path d="M324.5 45H336.5V233H325.5" markerEnd="url(#growth-m-arrow)" />
        <path d="M162.5 164.5V207" markerEnd="url(#growth-m-arrow)" />
      </g>
      <g className={styles.flow} aria-hidden="true">
        <path d="M324.5 45H336.5V233H325.5" />
        <path d="M162.5 164.5V207" />
      </g>

      {TALENT.map((step, index) => (
        <Node
          key={step.title}
          x={STACKED_X[index]}
          y={20}
          w={75}
          h={50}
          title={step.short}
          index={`0${index + 1}`}
          tone={toneFor(index, TALENT)}
          order={index}
          compact
        />
      ))}
      {TECHNOLOGY.map((step, index) => (
        <Node
          key={step.title}
          x={STACKED_X[index]}
          y={114}
          w={75}
          h={50}
          title={step.short}
          index={`0${index + 1}`}
          tone={toneFor(index, TECHNOLOGY)}
          order={index + 1}
          compact
        />
      ))}

      <Node
        x={0}
        y={208}
        w={324}
        h={50}
        title="Business growth"
        sub="the right people, the right systems"
        tone="gate"
        order={6}
        pulse
      />
    </svg>
  );
}

export default function GrowthDiagram() {
  return (
    <MotionFigure enter>
      <Wide />
      <Stacked />
    </MotionFigure>
  );
}
