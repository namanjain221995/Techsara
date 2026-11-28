import { expect, test } from "@playwright/test";
import { STATIC_ROUTES, isIgnored } from "./routes";

/**
 * Every public page: it loads, it is structurally sound, and nothing errors in the browser.
 */
for (const route of STATIC_ROUTES) {
  test(`page ${route} loads cleanly`, async ({ page }) => {
    const consoleErrors: string[] = [];
    const failedRequests: string[] = [];

    page.on("console", (message) => {
      if (message.type() === "error" && !isIgnored(message.location().url)) consoleErrors.push(message.text());
    });
    page.on("pageerror", (error) => consoleErrors.push(`uncaught: ${error.message}`));
    page.on("response", (response) => {
      if (response.status() >= 400 && !isIgnored(response.url())) {
        failedRequests.push(`${response.status()} ${response.url()}`);
      }
    });

    const response = await page.goto(route, { waitUntil: "networkidle" });
    expect(response?.status(), "HTTP status").toBe(200);

    // One h1, a title, a description and a canonical URL on every page.
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/Techsara/);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description?.length ?? 0, "meta description length").toBeGreaterThan(60);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);

    // Landmarks and the skip link.
    await expect(page.locator("header.site-header")).toBeVisible();
    await expect(page.locator("main#main")).toBeVisible();
    await expect(page.locator("footer.site-footer")).toBeVisible();
    await expect(page.locator("a.skip-link")).toHaveAttribute("href", "#main");

    // Structured data must be valid JSON.
    for (const raw of await page.locator('script[type="application/ld+json"]').allTextContents()) {
      expect(() => JSON.parse(raw), "JSON-LD parses").not.toThrow();
    }

    // Images declare their dimensions and carry an alt attribute.
    const imageProblems = await page.evaluate(() =>
      Array.from(document.images)
        .filter((img) => !img.hasAttribute("alt") || !img.getAttribute("width") || !img.getAttribute("height"))
        .map((img) => img.currentSrc || img.src),
    );
    expect(imageProblems, "images missing alt or dimensions").toEqual([]);

    expect(consoleErrors, "console errors").toEqual([]);
    expect(failedRequests, "failed requests").toEqual([]);
  });
}

test("an unknown URL returns a real 404 with the site shell", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "This page is not here." })).toBeVisible();
  // Next.js marks not-found responses noindex on its own.
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute("content", /noindex/);
  await expect(page.getByRole("link", { name: "Back to the homepage" })).toHaveAttribute("href", "/");
});

test("an unknown service or solution slug is a 404, not an empty page", async ({ request }) => {
  expect((await request.get("/services/does-not-exist")).status()).toBe(404);
  expect((await request.get("/solutions/does-not-exist")).status()).toBe(404);
  expect((await request.get("/articles/does-not-exist")).status()).toBe(404);
});
