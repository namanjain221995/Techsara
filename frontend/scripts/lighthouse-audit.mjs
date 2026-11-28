// Runs Lighthouse against a list of routes and writes the four category scores plus the
// core lab metrics to <outDir>/lighthouse-summary.json and .md.
//
//   node scripts/lighthouse-audit.mjs <baseUrl> <outDir> [--routes=/,/about] [--form=desktop|mobile]
//
// Lighthouse is invoked through npx so it is not a project dependency.

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [, , baseUrlArg, outDir, ...flags] = process.argv;
if (!baseUrlArg || !outDir) {
  console.error("usage: node scripts/lighthouse-audit.mjs <baseUrl> <outDir> [--routes=..] [--form=desktop|mobile]");
  process.exit(1);
}
const baseUrl = baseUrlArg.replace(/\/+$/, "");
const flag = (name) => flags.find((f) => f.startsWith(`--${name}=`))?.split("=")[1];
const routes = flag("routes")?.split(",") ?? [
  "/",
  "/about",
  "/careers",
  "/articles",
  "/services/generative-ai",
  "/solutions/talent",
  "/book",
];
const form = flag("form") ?? "desktop";

mkdirSync(outDir, { recursive: true });
const slug = (route) => (route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "_"));
const rows = [];

for (const route of routes) {
  const out = join(outDir, `lh-${form}-${slug(route)}.json`);
  const args = [
    "--yes",
    "lighthouse@12",
    `${baseUrl}${route}`,
    "--output=json",
    `--output-path=${out}`,
    "--quiet",
    "--only-categories=performance,accessibility,best-practices,seo",
    "--chrome-flags=--headless=new --no-sandbox --disable-gpu",
  ];
  if (form === "desktop") args.push("--preset=desktop");
  // On Windows Lighthouse can exit non-zero while cleaning its temp profile even though the
  // report was written, so success is judged by the report file, not the exit code.
  spawnSync("npx", args, { stdio: "ignore", shell: true, timeout: 240000 });
  if (!existsSync(out)) {
    rows.push({ route, form, error: "no report produced" });
    continue;
  }
  const lhr = JSON.parse(readFileSync(out, "utf8"));
  const score = (key) => Math.round((lhr.categories[key]?.score ?? 0) * 100);
  const metric = (key) => lhr.audits[key]?.displayValue ?? "n/a";
  rows.push({
    route,
    form,
    performance: score("performance"),
    accessibility: score("accessibility"),
    bestPractices: score("best-practices"),
    seo: score("seo"),
    lcp: metric("largest-contentful-paint"),
    cls: metric("cumulative-layout-shift"),
    tbt: metric("total-blocking-time"),
    failedAudits: Object.values(lhr.audits)
      .filter(
        (a) =>
          a.score !== null &&
          a.score < 0.9 &&
          a.scoreDisplayMode !== "informative" &&
          a.scoreDisplayMode !== "manual" &&
          a.scoreDisplayMode !== "notApplicable",
      )
      .map((a) => a.id),
  });
  console.log(
    `${form} ${route}: perf ${score("performance")} a11y ${score("accessibility")} bp ${score("best-practices")} seo ${score("seo")}`,
  );
}

writeFileSync(join(outDir, `lighthouse-summary-${form}.json`), JSON.stringify(rows, null, 2));
const md = [
  `| Route | Perf | A11y | Best practices | SEO | LCP | CLS | TBT |`,
  `| --- | --- | --- | --- | --- | --- | --- | --- |`,
  ...rows.map((r) =>
    r.error
      ? `| ${r.route} | ${r.error} | | | | | | |`
      : `| ${r.route} | ${r.performance} | ${r.accessibility} | ${r.bestPractices} | ${r.seo} | ${r.lcp} | ${r.cls} | ${r.tbt} |`,
  ),
].join("\n");
writeFileSync(join(outDir, `lighthouse-summary-${form}.md`), md + "\n");
