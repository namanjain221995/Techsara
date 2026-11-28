import { expect, test } from "@playwright/test";

/** Header navigation, on a desktop viewport and on a phone. */

const isPhone = (width: number | undefined) => (width ?? 0) < 1100;

test.describe("desktop navigation", () => {
  test.beforeEach(async ({ page, viewport }) => {
    test.skip(isPhone(viewport?.width), "desktop only");
    await page.goto("/");
  });

  test("primary links lead to the right pages", async ({ page }) => {
    const nav = page.getByRole("navigation", { name: "Primary" });
    for (const [label, path, heading] of [
      ["Industries", "/industries", /shaped by your sector/i],
      ["Insights", "/articles", /Notes from the work/i],
      ["Company", "/about", /sustained execution/i],
      ["Careers", "/careers", /Your next role starts here/i],
    ] as const) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(new RegExp(`${path}$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
      // The current section is marked for assistive technology, not only by colour.
      await expect(nav.getByRole("link", { name: label, exact: true })).toHaveAttribute("aria-current", "page");
    }
  });

  test("staffing comes first in the navigation", async ({ page }) => {
    const labels = await page.getByRole("navigation", { name: "Primary" }).locator("> ul > li").allInnerTexts();
    expect(labels.map((label) => label.trim().split("\n")[0])).toEqual([
      "Staffing",
      "AI Services",
      "Industries",
      "Insights",
      "Company",
      "Careers",
    ]);
  });

  test("the AI Services menu works from the keyboard", async ({ page }) => {
    const trigger = page.getByRole("button", { name: "AI Services", exact: true });
    await trigger.focus();
    await expect(trigger).toHaveAttribute("aria-expanded", "false");

    await page.keyboard.press("Enter");
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    const panel = page.locator("#nav-panel-services");
    await expect(panel).toBeVisible();
    await expect(panel.getByRole("link", { name: "Generative AI and LLM systems" })).toBeVisible();

    // Escape closes the menu and returns focus to the control that opened it.
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(trigger).toBeFocused();

    await page.keyboard.press("Enter");
    await panel.getByRole("link", { name: "MLOps and evaluation" }).click();
    await expect(page).toHaveURL(/\/services\/mlops$/);
    await expect(panel).toBeHidden();
  });

  test("the Staffing menu serves employers and job seekers", async ({ page }) => {
    await page.getByRole("button", { name: "Staffing", exact: true }).click();
    const panel = page.locator("#nav-panel-solutions");
    for (const name of ["Talent Solutions", "Team Solutions", "Project Solutions", "International Talent Solutions"]) {
      await expect(panel.getByRole("link", { name: new RegExp(`^${name}`) })).toBeVisible();
    }
    await expect(panel.getByRole("link", { name: /^Open roles/ })).toHaveAttribute("href", "/jobsearch");
    await expect(panel.getByRole("link", { name: /^Careers/ })).toHaveAttribute("href", "/careers");
    await expect(panel.getByRole("link", { name: /^Life at Techsara/ })).toHaveAttribute("href", "/life-at-techsara");
  });

  test("the header call to action opens the booking page", async ({ page }) => {
    await page.locator("header.site-header").getByRole("link", { name: "Book a consultation" }).click();
    await expect(page).toHaveURL(/\/book$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Pick a time to talk.");
  });

  test("the skip link moves focus to the main content", async ({ page }) => {
    await page.keyboard.press("Tab");
    const skip = page.locator("a.skip-link");
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.locator("main#main")).toBeFocused();
  });
});

test.describe("mobile navigation", () => {
  test.beforeEach(async ({ page, viewport }) => {
    test.skip(!isPhone(viewport?.width), "phone only");
    await page.goto("/");
  });

  test("the menu opens, isolates the page behind it and closes", async ({ page }) => {
    const toggle = page.locator("[data-nav-toggle]");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toHaveAccessibleName("Open menu");

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(toggle).toHaveAccessibleName("Close menu");
    const sheet = page.locator("#mobile-nav");
    await expect(sheet).toBeVisible();

    // While the menu is open the page behind it cannot be reached or scrolled.
    await expect(page.locator("main#main")).toHaveAttribute("inert", "");
    await expect(page.locator("footer.site-footer")).toHaveAttribute("inert", "");
    expect(await page.evaluate(() => document.body.style.overflow)).toBe("hidden");

    await page.keyboard.press("Escape");
    await expect(sheet).toBeHidden();
    await expect(toggle).toBeFocused();
    await expect(page.locator("main#main")).not.toHaveAttribute("inert", "");
    expect(await page.evaluate(() => document.body.style.overflow)).toBe("");
  });

  test("sections expand and their links navigate", async ({ page }) => {
    await page.locator("[data-nav-toggle]").click();
    const sheet = page.locator("#mobile-nav");

    const services = sheet.getByRole("button", { name: "AI Services", exact: true });
    await services.click();
    await expect(services).toHaveAttribute("aria-expanded", "true");
    await sheet.getByRole("link", { name: "Document AI and OCR" }).click();

    await expect(page).toHaveURL(/\/services\/document-ai$/);
    // Navigating closes the menu and releases the page.
    await expect(sheet).toBeHidden();
    await expect(page.locator("main#main")).not.toHaveAttribute("inert", "");
  });

  test("the booking call to action is reachable from the menu", async ({ page }) => {
    await page.locator("[data-nav-toggle]").click();
    await page.locator("#mobile-nav").getByRole("link", { name: "Book a consultation" }).click();
    await expect(page).toHaveURL(/\/book$/);
  });
});
