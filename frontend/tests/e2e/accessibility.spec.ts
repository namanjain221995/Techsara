import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { STATIC_ROUTES } from "./routes";

/**
 * Automated WCAG 2.2 A and AA checks with axe-core on every public page, plus the
 * interactive states that only exist after an action. Automated checks do not replace a
 * manual keyboard and screen-reader pass; they catch regressions between those.
 */
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

for (const route of STATIC_ROUTES) {
  test(`${route} has no detectable accessibility violations`, async ({ page }) => {
    await page.goto(route, { waitUntil: "networkidle" });
    // Reveal-on-scroll content must be in its final state before contrast is measured.
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += window.innerHeight) {
        window.scrollTo({ top: y, behavior: "instant" });
        await new Promise((resolve) => setTimeout(resolve, 60));
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    });
    // Long enough for the slowest staggered reveal to finish, so nothing is measured
    // while it is still part-way faded in.
    await page.waitForTimeout(2800);

    const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    const summary = results.violations.map((violation) => ({
      rule: violation.id,
      impact: violation.impact,
      nodes: violation.nodes.slice(0, 3).map((node) => node.target.join(" ")),
    }));
    expect(summary).toEqual([]);
  });
}

test("the open AI Services menu has no detectable violations", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "AI Services", exact: true }).click();
  await expect(page.locator("#nav-panel-services")).toBeVisible();
  // Let the menu finish easing in before colours are measured.
  await page.waitForTimeout(700);
  const results = await new AxeBuilder({ page }).withTags(TAGS).include("header.site-header").analyze();
  expect(results.violations.map((violation) => violation.id)).toEqual([]);
});

test("the mobile menu has no detectable violations", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.locator("[data-nav-toggle]").click();
  await expect(page.locator("#mobile-nav")).toBeVisible();
  await page.waitForTimeout(900);
  const results = await new AxeBuilder({ page }).withTags(TAGS).include("header.site-header").analyze();
  expect(results.violations.map((violation) => violation.id)).toEqual([]);
});

test("the contact dialog has no detectable violations", async ({ page }) => {
  await page.goto("/services/generative-ai");
  await page.getByRole("button", { name: "Ask a question" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  const results = await new AxeBuilder({ page }).withTags(TAGS).include('[role="dialog"]').analyze();
  expect(results.violations.map((violation) => violation.id)).toEqual([]);
});

test("every deployment tab panel has no detectable violations", async ({ page }) => {
  await page.goto("/");
  const tabs = page.getByRole("tab");
  const count = await tabs.count();
  expect(count).toBe(5);
  for (let index = 0; index < count; index += 1) {
    await tabs.nth(index).click();
    await page.waitForTimeout(700);
    const results = await new AxeBuilder({ page }).withTags(TAGS).include('[role="tabpanel"]:not([hidden])').analyze();
    expect(results.violations.map((violation) => violation.id)).toEqual([]);
  }
});

test("content is fully visible with reduced motion", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  await page.goto("/");
  await page.waitForTimeout(400);
  // Nothing may be left faded out, and the looping diagram animation must be off.
  const hidden = await page.evaluate(
    () => Array.from(document.querySelectorAll(".reveal")).filter((el) => getComputedStyle(el).opacity !== "1").length,
  );
  expect(hidden).toBe(0);
  // The moving dashes are removed outright; the arrowheads carry the direction instead.
  const flowDisplay = await page.evaluate(() => {
    const group = Array.from(document.querySelectorAll("figure svg g")).find((g) =>
      /flow/.test(g.getAttribute("class") ?? ""),
    );
    return group ? getComputedStyle(group).display : "missing";
  });
  expect(flowDisplay).toBe("none");
  // With nothing moving there is nothing to pause, so the control is not offered.
  await expect(page.getByRole("button", { name: "Pause animation" })).toHaveCount(0);
  // The headline is in place at once: no word is left waiting below its line.
  const displaced = await page
    .locator("#hero-title span > span > span")
    .evaluateAll(
      (els) =>
        els.filter((el) => !["none", "matrix(1, 0, 0, 1, 0, 0)"].includes(getComputedStyle(el).transform)).length,
    );
  expect(displaced).toBe(0);
  await context.close();
});

test("content is readable with JavaScript disabled", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  await expect(page.locator("#hero-title")).toBeVisible();
  // Reveal styling only applies once scripts run, so nothing is hidden without them.
  const hidden = await page.evaluate(
    () => Array.from(document.querySelectorAll(".reveal")).filter((el) => getComputedStyle(el).opacity !== "1").length,
  );
  expect(hidden).toBe(0);
  await expect(page.getByRole("heading", { name: "Four ways to work with us." })).toBeVisible();
  await context.close();
});
