import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

/**
 * Articles (/articles) and blog posts (/blogs).
 *
 * What is published depends on the environment: production reads its content store, the
 * development site reads production's public feed, and an environment with neither shows
 * an empty state. These tests accept either outcome on the listing and exercise the
 * reading view only when there is something to read.
 */

const LISTINGS = [
  { path: "/articles", item: 'a[href^="/articles/"]', heading: "Notes from the work." },
  { path: "/blogs", item: 'a[href^="/blogs/"]', heading: "Longer reads on AI, cloud and engineering teams." },
];

async function firstItemHref(page: Page, selector: string) {
  const link = page.locator(`main article ${selector}`).first();
  return (await link.count()) ? link.getAttribute("href") : null;
}

for (const listing of LISTINGS) {
  test.describe(listing.path, () => {
    test("shows published items or a clear empty state, never a broken page", async ({ page }) => {
      const response = await page.goto(listing.path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(listing.heading);

      const items = page.locator(`main article ${listing.item}`);
      if ((await items.count()) === 0) {
        await expect(page.getByRole("heading", { name: /are being prepared/ })).toBeVisible();
        await expect(page.getByRole("link", { name: "Explore services" })).toHaveAttribute("href", "/services");
        return;
      }

      // Every card is one link named by its title, with a date.
      const first = items.first();
      await expect(first.getByRole("heading")).not.toBeEmpty();
      await expect(first.locator("time")).toHaveAttribute("datetime", /\d{4}-\d{2}-\d{2}/);
      await expect(page.getByRole("heading", { name: /are being prepared/ })).toHaveCount(0);
    });

    test("an item is server-rendered, readable and structurally sound", async ({ page, request }) => {
      await page.goto(listing.path);
      const href = await firstItemHref(page, listing.item);
      test.skip(!href, "nothing is published in this environment");

      // The content is in the HTML the server sends, not filled in by a script afterwards.
      const raw = await (await request.get(href!)).text();
      expect(raw).toContain("<h1");
      expect(raw).toContain('"@type":"BlogPosting"');

      await page.goto(href!);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      const body = page.locator("main article [class*='prose']");
      await expect(body).toBeVisible();
      expect((await body.innerText()).length).toBeGreaterThan(400);
      await expect(page.locator("main article time").first()).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `https://www.techsarasolutions.com${href}`,
      );

      // Long words and URLs in authored text must wrap on a small phone.
      await page.setViewportSize({ width: 320, height: 720 });
      await page.waitForTimeout(150);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });

    test("the reading view template has no detectable accessibility violations", async ({ page }) => {
      await page.goto(listing.path);
      const href = await firstItemHref(page, listing.item);
      test.skip(!href, "nothing is published in this environment");

      await page.goto(href!, { waitUntil: "networkidle" });
      // The authored body is excluded: its headings, links and images are an editorial
      // matter, checked when the piece is written. Everything around it is the template.
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
        .exclude("[class*='prose']")
        .analyze();
      expect(results.violations.map((violation) => `${violation.id}: ${violation.nodes[0]?.target}`)).toEqual([]);
    });
  });
}
