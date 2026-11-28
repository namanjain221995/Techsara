"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { ArrowRight } from "@/components/ui/icons";
import { DEPLOYMENT_OPTIONS, ZONE_LABELS, type DeploymentOption, type Zone } from "@/lib/content/deployment";
import styles from "./DeploymentExplorer.module.css";

const ZONES: Zone[] = ["site", "network", "cloud"];

/**
 * Tabs over the five deployment targets. Every panel is in the server-rendered HTML
 * (inactive ones carry `hidden`), so the content is readable by crawlers and before
 * hydration; scripting only changes which panel is shown.
 */
export default function DeploymentExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const last = DEPLOYMENT_OPTIONS.length - 1;
    let next = active;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = active === last ? 0 : active + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = active === 0 ? last : active - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;
    else return;
    event.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className={styles.explorer}>
      <div className={styles.tabs} role="tablist" aria-label="Deployment targets" onKeyDown={onKeyDown}>
        {DEPLOYMENT_OPTIONS.map((option, index) => (
          <button
            key={option.id}
            ref={(el) => {
              tabs.current[index] = el;
            }}
            type="button"
            role="tab"
            id={`deploy-tab-${option.id}`}
            className={styles.tab}
            aria-selected={index === active}
            aria-controls={`deploy-panel-${option.id}`}
            tabIndex={index === active ? 0 : -1}
            onClick={() => setActive(index)}
          >
            <span className={`num ${styles.tabIndex}`}>{String(index + 1).padStart(2, "0")}</span>
            {option.label}
          </button>
        ))}
      </div>

      {DEPLOYMENT_OPTIONS.map((option, index) => (
        <div
          key={option.id}
          role="tabpanel"
          id={`deploy-panel-${option.id}`}
          aria-labelledby={`deploy-tab-${option.id}`}
          className={styles.panel}
          hidden={index !== active}
          tabIndex={0}
        >
          <Schematic option={option} />

          <div className={styles.detail}>
            <p className={styles.summary}>{option.summary}</p>
            <dl className={styles.facts}>
              <div>
                <dt>Data stays</dt>
                <dd>{option.dataStays}</dd>
              </div>
              <div>
                <dt>Models run</dt>
                <dd>{option.modelsRun}</dd>
              </div>
              <div>
                <dt>Fits when</dt>
                <dd>{option.fitsWhen}</dd>
              </div>
              <div>
                <dt>We set up</dt>
                <dd>{option.weSetUp}</dd>
              </div>
            </dl>
            <Link href={`/services/${option.serviceSlug}`} className="link-arrow">
              <span>
                How we deliver this<span className="sr-only">: {option.label}</span>
              </span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

type GapState = "live" | "intermittent" | "none";

/**
 * Three fixed zones with a connection between each neighbouring pair. Each target lights
 * the zones that hold data and models and draws the connections it relies on.
 */
function Schematic({ option }: { option: DeploymentOption }) {
  const { data, model, links, note } = option.schematic;

  // A link from "site" to "cloud" passes through both gaps.
  const gapState = (gapIndex: number): GapState => {
    const link = links.find((candidate) => {
      const from = ZONES.indexOf(candidate.from);
      const to = ZONES.indexOf(candidate.to);
      return Math.min(from, to) <= gapIndex && Math.max(from, to) > gapIndex;
    });
    return link?.kind ?? "none";
  };

  const description =
    `${option.label}: data in ${data.map((z) => ZONE_LABELS[z].toLowerCase()).join(" and ")}, ` +
    `models in ${model.map((z) => ZONE_LABELS[z].toLowerCase()).join(" and ")}. ${note}`;

  return (
    <figure className={styles.schematic}>
      <div className={styles.zones} role="img" aria-label={description}>
        {ZONES.map((zone, index) => {
          const hasData = data.includes(zone);
          const hasModel = model.includes(zone);
          const isActive = hasData || hasModel;
          const touched = index > 0 ? gapState(index - 1) !== "none" : gapState(0) !== "none";
          const touchedRight = index < ZONES.length - 1 && gapState(index) !== "none";
          return (
            <span key={zone} className={styles.zoneGroup} aria-hidden="true">
              <span className={styles.zone} data-active={isActive || undefined}>
                <span className={styles.zoneLabel}>{ZONE_LABELS[zone]}</span>
                <span className={styles.chips}>
                  {hasData ? <span className={styles.chip}>Data</span> : null}
                  {hasModel ? <span className={`${styles.chip} ${styles.chipModel}`}>Model</span> : null}
                  {!isActive ? (
                    <span className={styles.idle}>{touched || touchedRight ? "Connected" : "Not used"}</span>
                  ) : null}
                </span>
              </span>
              {index < ZONES.length - 1 ? <span className={styles.gap} data-state={gapState(index)} /> : null}
            </span>
          );
        })}
      </div>
      <figcaption className={styles.note}>{note}</figcaption>
    </figure>
  );
}
