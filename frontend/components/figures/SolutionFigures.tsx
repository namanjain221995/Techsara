import MotionFigure from "@/components/home/MotionFigure";
import diagram from "@/components/home/diagram.module.css";
import styles from "./SolutionFigures.module.css";

/**
 * One figure per engagement model, each drawn for what that model is:
 *
 *  - Talent: a radar sweep over a field of candidates, three of whom are picked out.
 *  - Team: a delivery lead and five disciplines held around the client's roadmap.
 *  - Project: a plan whose stages fill in turn, from agreed scope to acceptance.
 *
 * (International has the globe.) They are SVG animated with CSS only, so no script runs
 * for them. In each, the resting state is the complete picture: with reduced motion, or
 * with animation unavailable, the finished drawing is what shows. No figure contains a
 * count, a rate or a name.
 */

const round = (value: number) => Math.round(value * 10) / 10;

// Talent ---------------------------------------------------------------------------

/** Candidates on the radar: angle clockwise from the top, distance from the centre, picked. */
const CANDIDATES: [number, number, boolean][] = [
  [12, 118, false],
  [38, 72, true],
  [61, 134, false],
  [84, 96, false],
  [103, 46, false],
  [128, 122, true],
  [151, 78, false],
  [172, 140, false],
  [196, 60, false],
  [221, 108, false],
  [243, 132, false],
  [262, 86, true],
  [288, 120, false],
  [309, 54, false],
  [334, 98, false],
  [351, 142, false],
];

/** One sweep of the radar, in seconds. Each point lights as the sweep reaches its angle. */
const SWEEP_SECONDS = 6;

export function TalentFigure() {
  return (
    <MotionFigure enter>
      <svg className={styles.scene} viewBox="0 0 340 340" role="img" aria-labelledby="talent-fig-title talent-fig-desc">
        <title id="talent-fig-title">How a search narrows to a shortlist</title>
        <desc id="talent-fig-desc">
          A radar sweeps over a field of candidates around the role at its centre. Each point lights as the sweep
          passes; three are picked out as the shortlist and joined to the role.
        </desc>

        <g transform="translate(170 170)" aria-hidden="true">
          {/* Three range rings, with a short tick at each compass point of the outer one. */}
          <g className={styles.rings}>
            <circle r="150" />
            <circle r="100" />
            <circle r="50" />
            <path d="M0 -150V-142M150 0H142M0 150V142M-150 0H-142" />
          </g>

          {/* The sweep: a leading edge and a trail that fades behind it. */}
          <g className={`${styles.sweep} ${styles.loop}`}>
            <path className={styles.trail} d="M0 0V-150A150 150 0 0 0 -122.9 -86Z" />
            <path className={styles.trail} d="M0 0V-150A150 150 0 0 0 -86 -122.9Z" />
            <path className={styles.trail} d="M0 0V-150A150 150 0 0 0 -38.8 -144.9Z" />
            <path className={styles.edge} d="M0 0V-150" />
          </g>

          {CANDIDATES.map(([angle, distance, picked]) => {
            const x = round(distance * Math.sin((angle * Math.PI) / 180));
            const y = round(-distance * Math.cos((angle * Math.PI) / 180));
            const delay = `${round((angle / 360 - 1) * SWEEP_SECONDS)}s`;
            return (
              <g key={angle} style={{ ["--d" as string]: delay }}>
                {picked ? <path className={`${styles.link} ${styles.loop}`} d={`M0 0L${x} ${y}`} /> : null}
                {picked ? <circle className={`${styles.halo} ${styles.loop}`} cx={x} cy={y} r="9" /> : null}
                <circle
                  className={`${picked ? styles.picked : styles.candidate} ${styles.loop}`}
                  cx={x}
                  cy={y}
                  r={picked ? 4.5 : 3}
                />
              </g>
            );
          })}

          <circle className={styles.core} r="7" />
          <circle className={`${styles.coreRing} ${styles.loop}`} r="13" />
        </g>

        {/* The centre label sits on its own plate so no ring or line runs through it, and
            the key is centred under the radar. */}
        <g className={styles.legend} aria-hidden="true">
          <rect className={styles.plate} x="129.5" y="191.5" width="81" height="19" rx="9.5" />
          <text x="170" y="204.5" textAnchor="middle">
            Your role
          </text>
          <circle className={styles.candidate} cx="71" cy="332" r="3" />
          <text x="81" y="335.5">
            Candidates
          </text>
          <circle className={styles.picked} cx="193" cy="332" r="4" />
          <text x="204" y="335.5">
            Shortlist
          </text>
        </g>
      </svg>
    </MotionFigure>
  );
}

// Team -----------------------------------------------------------------------------

type Role = { label: string; x: number; y: number; lead?: boolean; spoke: string };

/** The delivery lead and the disciplines the page lists, placed around the roadmap. */
const ROLES: Role[] = [
  { label: "Delivery lead", x: 170, y: 36, lead: true, spoke: "M170 134V52" },
  { label: "Data", x: 286, y: 96, spoke: "M222 146L246 111" },
  { label: "ML", x: 286, y: 226, spoke: "M222 174L246 210" },
  { label: "QA", x: 170, y: 286, spoke: "M170 186V270" },
  { label: "Application", x: 54, y: 226, spoke: "M118 174L94 210" },
  { label: "Platform", x: 54, y: 96, spoke: "M118 146L94 111" },
];

export function TeamFigure() {
  return (
    <MotionFigure enter>
      <svg className={styles.scene} viewBox="0 0 340 322" role="img" aria-labelledby="team-fig-title team-fig-desc">
        <title id="team-fig-title">A dedicated team around your roadmap</title>
        <desc id="team-fig-desc">
          Your roadmap at the centre, with a Techsara delivery lead and data, ML, QA, application and platform engineers
          arranged around it, each connected to it.
        </desc>

        <circle className={`${styles.orbit} ${styles.loop}`} cx="170" cy="161" r="132" aria-hidden="true" />

        <g className={diagram.wires} aria-hidden="true">
          {ROLES.map((role) => (
            <path key={role.label} d={role.spoke} />
          ))}
        </g>
        <g className={diagram.flow} aria-hidden="true">
          {ROLES.map((role) => (
            <path key={role.label} d={role.spoke} />
          ))}
        </g>

        <g className={`${diagram.node} ${styles.hub}`} data-tone="run" style={{ ["--n" as string]: 0 }}>
          <rect x="118.5" y="134.5" width="103" height="52" rx="3" />
          <text className={diagram.title} x="170" y="158" textAnchor="middle">
            Your roadmap
          </text>
          <text className={diagram.sub} x="170" y="173" textAnchor="middle">
            backlog, reviews
          </text>
        </g>

        {ROLES.map((role, index) => (
          <g key={role.label} className={diagram.node} style={{ ["--n" as string]: index + 1 }}>
            <g
              className={`${styles.role} ${styles.loop}`}
              data-lead={role.lead || undefined}
              style={{ ["--i" as string]: index }}
            >
              <rect x={role.x - 47.5} y={role.y - 15.5} width="95" height="31" rx="15.5" />
              <text x={role.x} y={role.y + 4} textAnchor="middle">
                {role.label}
              </text>
            </g>
          </g>
        ))}
      </svg>
    </MotionFigure>
  );
}

// Project --------------------------------------------------------------------------

type Stage = { label: string; from: number; to: number; y: number; anchor?: "end" };

/** The four stages the page describes, as overlapping bars across the plan. */
const STAGES: Stage[] = [
  { label: "Discovery", from: 0, to: 110, y: 58 },
  { label: "Scope and plan", from: 70, to: 180, y: 116 },
  { label: "Build and review", from: 150, to: 290, y: 174 },
  { label: "Deploy and hand over", from: 260, to: 340, y: 232, anchor: "end" },
];

export function ProjectFigure() {
  return (
    <MotionFigure enter>
      <svg
        className={styles.scene}
        viewBox="0 0 340 284"
        role="img"
        aria-labelledby="project-fig-title project-fig-desc"
      >
        <title id="project-fig-title">A project from agreed scope to acceptance</title>
        <desc id="project-fig-desc">
          A plan in four overlapping stages: discovery, scope and plan, build and review, then deploy and hand over. A
          marker moves from the agreed scope to acceptance, and each stage fills as it passes.
        </desc>

        <g className={styles.axis} aria-hidden="true">
          <text x="0" y="11">
            Scope agreed
          </text>
          <text x="340" y="11" textAnchor="end">
            Accepted
          </text>
          <path d="M0 24.5H340" />
          <path d="M0.5 20V29M68.5 20V29M136.5 20V29M204.5 20V29M272.5 20V29M339.5 20V29" />
        </g>

        {STAGES.map((stage, index) => (
          <g key={stage.label} className={diagram.node} style={{ ["--n" as string]: index }} aria-hidden="true">
            <text
              className={styles.stageLabel}
              x={stage.anchor === "end" ? stage.to : stage.from}
              y={stage.y}
              textAnchor={stage.anchor === "end" ? "end" : "start"}
            >
              {stage.label}
            </text>
            <rect
              className={styles.track}
              x={stage.from + 0.5}
              y={stage.y + 10.5}
              width={stage.to - stage.from - 1}
              height="15"
              rx="2"
            />
            <rect
              className={`${styles.fill} ${styles.loop}`}
              data-stage={index + 1}
              x={stage.from + 0.5}
              y={stage.y + 10.5}
              width={stage.to - stage.from - 1}
              height="15"
              rx="2"
            />
          </g>
        ))}

        {/* "Now": the line that travels across the plan. */}
        <g className={`${styles.marker} ${styles.loop}`} aria-hidden="true">
          <path d="M0.5 24V270" />
          <circle cx="0.5" cy="24.5" r="3.5" />
        </g>

        <g className={`${styles.done} ${styles.loop}`} aria-hidden="true">
          <circle cx="326" cy="270" r="9" />
          <path d="m321.5 270 3.2 3.2 5.8-6.2" />
        </g>
      </svg>
    </MotionFigure>
  );
}
