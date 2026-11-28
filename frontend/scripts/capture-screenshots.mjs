// Captures full-page screenshots of the principal routes at the review viewports and
// records console errors, failed requests and horizontal overflow for each page.
//
//   node scripts/capture-screenshots.mjs <baseUrl> <outDir> [--routes=/,/about] [--sizes=desktop,mobile]
//
// Used for the before/after record of the redesign and for post-deployment checks.
// Screenshots are written as JPEG so a full run stays small enough to keep around.

import { chromium } from "@playwright/test";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const [, , baseUrlArg, outDirArg, ...flags] = process.argv;
if (!baseUrlArg || !outDirArg) {
  console.error("usage: node scripts/capture-screenshots.mjs <baseUrl> <outDir> [--routes=..] [--sizes=..]");
  process.exit(1);
}
const baseUrl = baseUrlArg.replace(/\/+$/, "");
const flag = (name) => flags.find((f) => f.startsWith(`--${name}=`))?.split("=")[1];

const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  tablet: { width: 1024, height: 768 },
  mobile: { width: 390, height: 844 },
  "mobile-small": { width: 360, height: 800 },
};

const DEFAULT_ROUTES = [
  "/",
  "/about",
  "/careers",
  "/life-at-techsara",
  "/jobsearch",
  "/articles",
  "/blogs",
  "/services",
  "/services/generative-ai",
  "/services/on-premise",
  "/solutions",
  "/solutions/talent",
  "/solutions/team",
  "/solutions/project",
  "/solutions/international",
  "/industries",
  "/book",
  "/contact",
  "/privacy-policy",
  "/this-page-does-not-exist",
];

const routes = flag("routes")?.split(",") ?? DEFAULT_ROUTES;
const sizes = flag("sizes")?.split(",") ?? Object.keys(VIEWPORTS);

const slug = (route) => (route === "/" ? "home" : route.replace(/^\//, "").replace(/\//g, "_"));

/** Scroll the page in steps so scroll-triggered content has rendered before capture. */
async function settle(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, Math.floor(window.innerHeight * 0.8));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    await new Promise((r) => setTimeout(r, 250));
  });
}

mkdirSync(outDirArg, { recursive: true });
const report = [];
const browser = await chromium.launch();

for (const size of sizes) {
  const viewport = VIEWPORTS[size];
  if (!viewport) continue;
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  const dir = join(outDirArg, size);
  mkdirSync(dir, { recursive: true });

  for (const route of routes) {
    const page = await context.newPage();
    const consoleErrors = [];
    const failedRequests = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text().slice(0, 300));
    });
    page.on("pageerror", (err) => consoleErrors.push(`pageerror: ${String(err).slice(0, 300)}`));
    page.on("response", (res) => {
      if (res.status() >= 400) failedRequests.push(`${res.status()} ${res.url().replace(baseUrl, "")}`);
    });
    page.on("requestfailed", (req) => {
      const failure = req.failure()?.errorText ?? "";
      // Aborted media range requests are normal browser behaviour, not failures.
      if (!failure.includes("ERR_ABORTED")) failedRequests.push(`failed ${req.url().replace(baseUrl, "")} ${failure}`);
    });

    let status = 0;
    try {
      const res = await page.goto(`${baseUrl}${route}`, { waitUntil: "load", timeout: 45000 });
      status = res?.status() ?? 0;
      await page.waitForTimeout(1200);
      await settle(page);
      // A full-page capture makes Chromium re-run one-time entrance animations, which
      // would photograph the hero figures half-drawn. Settling animations first captures
      // each figure complete. (In a real browser they run once and stay.)
      await page.screenshot({
        path: join(dir, `${slug(route)}.jpg`),
        fullPage: true,
        type: "jpeg",
        quality: 72,
        animations: "disabled",
      });
    } catch (err) {
      consoleErrors.push(`capture failed: ${String(err).slice(0, 200)}`);
    }

    const overflow = await page
      .evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
      .catch(() => 0);

    report.push({ size, route, status, horizontalOverflowPx: overflow, consoleErrors, failedRequests });
    await page.close();
  }

  // Mobile navigation, opened, on the two phone sizes.
  if (size.startsWith("mobile")) {
    const page = await context.newPage();
    try {
      await page.goto(`${baseUrl}/`, { waitUntil: "load", timeout: 45000 });
      await page.waitForTimeout(1200);
      const toggle = page.locator("[data-nav-toggle], .nav-toggle").first();
      await toggle.click({ timeout: 5000 });
      await page.waitForTimeout(500);
      await page.screenshot({ path: join(dir, "mobile-nav-open.jpg"), type: "jpeg", quality: 72 });
    } catch (err) {
      report.push({
        size,
        route: "mobile-nav",
        status: 0,
        consoleErrors: [`nav capture failed: ${String(err).slice(0, 200)}`],
        failedRequests: [],
      });
    }
    await page.close();
  }

  await context.close();
}

await browser.close();
writeFileSync(join(outDirArg, "audit.json"), JSON.stringify(report, null, 2));

const problems = report.filter(
  (r) =>
    r.consoleErrors.length ||
    r.failedRequests.length ||
    r.horizontalOverflowPx > 1 ||
    (r.status >= 400 && !r.route.includes("does-not-exist")),
);
console.log(`captured ${report.length} pages -> ${outDirArg}`);
console.log(`pages with console errors, failed requests or overflow: ${problems.length}`);
