import { expect, test } from "@playwright/test";
import { STATIC_ROUTES, WIDTHS } from "./routes";

/**
 * Layout holds at every supported width: nothing overflows the viewport horizontally and
 * interactive controls are large enough to tap.
 */

test.describe.configure({ mode: "parallel" });

for (const route of STATIC_ROUTES) {
  test(`${route} has no horizontal overflow from 320px to 1920px`, async ({ page }) => {
    await page.goto(route, { waitUntil: "load" });
    const overflowing: string[] = [];
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 900 });
      // Let the layout settle after the resize.
      await page.waitForTimeout(120);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      if (overflow > 0) overflowing.push(`${width}px overflows by ${overflow}px`);
    }
    expect(overflowing).toEqual([]);
  });
}

test("the homepage headline stays readable at 320px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/");
  const title = page.locator("#hero-title");
  await expect(title).toBeVisible();
  const box = await title.boundingBox();
  expect(box && box.x >= 0 && box.x + box.width <= 320, "headline fits inside the viewport").toBe(true);
  const fontSize = await title.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(fontSize).toBeGreaterThanOrEqual(36);
});

test("primary actions on the homepage meet the minimum tap size on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const targets = await page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLElement>("main .btn, header.site-header button"))
      .filter((el) => el.offsetParent !== null)
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          label: (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 40),
          h: r.height,
          w: r.width,
        };
      }),
  );
  expect(targets.length).toBeGreaterThan(0);
  const tooSmall = targets.filter((t) => t.h < 44 || t.w < 44);
  expect(tooSmall, "controls smaller than 44px").toEqual([]);
});

test("the hero diagram switches to its stacked layout on a phone", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const diagrams = page.locator("figure svg[role='img']");
  await expect(diagrams).toHaveCount(2);
  // Exactly one of the two compositions is displayed at any width.
  const visible = await diagrams.evaluateAll(
    (svgs) => svgs.filter((svg) => getComputedStyle(svg).display !== "none").length,
  );
  expect(visible).toBe(1);
});
