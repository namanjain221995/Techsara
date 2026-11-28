import Node from "./DiagramNode";
import MotionFigure from "./MotionFigure";
import styles from "./diagram.module.css";

/**
 * Services figure: one production AI system and the three places it can run.
 *
 * Drawn as original SVG, in two compositions so the labels stay legible: a wide layout
 * from 640px and a stacked layout below it. The moving dashes show the direction of flow;
 * they pause off screen, can be paused by hand (see MotionFigure), and are removed
 * entirely for reduced-motion users, where the arrowheads carry the same information.
 */

const DESCRIPTION =
  "Diagram of a production AI system. Documents, databases and sensor streams feed a retrieval layer and a model. " +
  "Every change passes an evaluation gate before release to one of three runtimes: cloud, on-premise or edge. " +
  "Traces, drift and cost from those runtimes are observed and fed back into evaluation.";

function Wide() {
  return (
    <svg className={styles.wide} viewBox="0 0 620 420" role="img" aria-labelledby="sysdiag-title sysdiag-desc">
      <title id="sysdiag-title">A production AI system across cloud, on-premise and edge</title>
      <desc id="sysdiag-desc">{DESCRIPTION}</desc>
      <defs>
        <marker id="sysdiag-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0.5 7 4 0 7.5" className={styles.arrowHead} />
        </marker>
      </defs>

      <g className={styles.zones} aria-hidden="true">
        <text x="0" y="12">
          Sources
        </text>
        <text x="190" y="12">
          Build and evaluate
        </text>
        <text x="450" y="12">
          Run
        </text>
        <path d="M0 24H140M190 24H400M450 24H620" />
      </g>

      {/* Connectors: the static line carries the arrowhead, the overlay carries the motion. */}
      <g className={styles.wires} aria-hidden="true">
        <path d="M140.5 70H165.5V182H140.5M140.5 126H165.5" />
        <path d="M165.5 114H189" markerEnd="url(#sysdiag-arrow)" />
        <path d="M290.5 114H307" markerEnd="url(#sysdiag-arrow)" />
        <path d="M354.5 146.5V197" markerEnd="url(#sysdiag-arrow)" />
        <path d="M400.5 224H425.5M425.5 86V332" />
        <path d="M425.5 86H449" markerEnd="url(#sysdiag-arrow)" />
        <path d="M425.5 196H449" markerEnd="url(#sysdiag-arrow)" />
        <path d="M425.5 306H449" markerEnd="url(#sysdiag-arrow)" />
        <path d="M425.5 332V362H401.5" markerEnd="url(#sysdiag-arrow)" />
        <path d="M250.5 336V251.5" markerEnd="url(#sysdiag-arrow)" />
      </g>
      <g className={styles.flow} aria-hidden="true">
        <path d="M140.5 126H165.5V114H189" />
        <path d="M290.5 114H307" />
        <path d="M354.5 146.5V197" />
        <path d="M400.5 224H425.5V86H449" />
        <path d="M425.5 196H449" />
        <path d="M425.5 224V306H449" />
        <path d="M425.5 306V362H401.5" />
        <path d="M250.5 336V251.5" />
      </g>

      <Node x={0} y={48} w={140} h={44} title="Documents" />
      <Node x={0} y={104} w={140} h={44} title="Databases" />
      <Node x={0} y={160} w={140} h={44} title="Sensor streams" />

      <Node x={190} y={82} w={100} h={64} title="Retrieve" sub="index, access" />
      <Node x={308} y={82} w={92} h={64} title="Model" sub="hosted, open" />
      <Node x={190} y={198} w={210} h={52} title="Evaluation gate" sub="test set, thresholds, red-team" tone="gate" />
      <Node x={190} y={336} w={210} h={52} title="Observe" sub="traces, drift, cost" />

      <Node x={450} y={54} w={170} h={64} title="Cloud" sub="AWS, Azure, GCP" tone="run" />
      <Node x={450} y={164} w={170} h={64} title="On-premise" sub="your hardware, air-gapped" tone="run" />
      <Node x={450} y={274} w={170} h={64} title="Edge" sub="devices, offline-first" tone="run" />

      <text className={styles.note} x="258" y="298" aria-hidden="true">
        feedback
      </text>
      <circle className={styles.pulse} cx="386" cy="212" r="3.5" aria-hidden="true" />
    </svg>
  );
}

function Stacked() {
  return (
    <svg className={styles.stacked} viewBox="0 0 340 492" role="img" aria-labelledby="sysdiag-m-title sysdiag-m-desc">
      <title id="sysdiag-m-title">A production AI system across cloud, on-premise and edge</title>
      <desc id="sysdiag-m-desc">{DESCRIPTION}</desc>
      <defs>
        <marker id="sysdiag-m-arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
          <path d="M0 0.5 7 4 0 7.5" className={styles.arrowHead} />
        </marker>
      </defs>

      <g className={styles.wires} aria-hidden="true">
        <path d="M170.5 44.5V63" markerEnd="url(#sysdiag-m-arrow)" />
        <path d="M164.5 96H175" markerEnd="url(#sysdiag-m-arrow)" />
        <path d="M170.5 128.5V151" markerEnd="url(#sysdiag-m-arrow)" />
        <path d="M170.5 204.5V227" markerEnd="url(#sysdiag-m-arrow)" />
        <path d="M170.5 398.5V421" markerEnd="url(#sysdiag-m-arrow)" />
        <path d="M324.5 448H336.5V178H325.5" markerEnd="url(#sysdiag-m-arrow)" />
      </g>
      <g className={styles.flow} aria-hidden="true">
        <path d="M170.5 44.5V63" />
        <path d="M170.5 128.5V151" />
        <path d="M170.5 204.5V227" />
        <path d="M170.5 398.5V421" />
        <path d="M324.5 448H336.5V178H325.5" />
      </g>

      <Node x={0} y={0} w={104} h={44} title="Documents" />
      <Node x={112} y={0} w={104} h={44} title="Databases" />
      <Node x={224} y={0} w={100} h={44} title="Streams" />

      <Node x={0} y={64} w={164} h={64} title="Retrieve" sub="index, access" />
      <Node x={176} y={64} w={148} h={64} title="Model" sub="hosted, open" />

      <Node x={0} y={152} w={324} h={52} title="Evaluation gate" sub="test set, thresholds, red-team" tone="gate" />

      <Node x={0} y={228} w={324} h={52} title="Cloud" sub="AWS, Azure, GCP" tone="run" />
      <Node x={0} y={287} w={324} h={52} title="On-premise" sub="your hardware, air-gapped" tone="run" />
      <Node x={0} y={346} w={324} h={52} title="Edge" sub="devices, offline-first" tone="run" />

      <Node x={0} y={422} w={324} h={52} title="Observe" sub="traces, drift, cost" />
      <circle className={styles.pulse} cx="308" cy="166" r="3.5" aria-hidden="true" />
    </svg>
  );
}

export default function SystemDiagram() {
  return (
    <MotionFigure enter>
      <Wide />
      <Stacked />
    </MotionFigure>
  );
}
