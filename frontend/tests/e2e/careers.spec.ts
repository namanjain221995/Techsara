import { expect, test } from "@playwright/test";

/**
 * /careers is about working with Techsara. The live job list, search and applications are
 * on /jobsearch; this page must lead there without becoming a job board itself.
 */

test.beforeEach(async ({ page }) => {
  await page.goto("/careers");
});

test("it is a careers page, not a job list", async ({ page }) => {
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Your next role starts here.");

  for (const heading of [
    "A firm that is invested in where you go next.",
    "From application to your first day.",
    "Impact Through Employment",
    "Good people deserve good conditions.",
    "The path is yours to choose. The opportunity is yours to build.",
    "Equal opportunity",
    "See what is open.",
  ]) {
    await expect(page.getByRole("heading", { level: 2, name: heading, exact: true })).toBeVisible();
  }

  // No individual job is listed here and nothing is counted live.
  await expect(page.locator('main a[href^="/jobsearch/"]')).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText(/locations hiring|live from our recruiting system/i);
});

test("every route to the open roles works", async ({ page }) => {
  const links = page.locator('main a[href="/jobsearch"]');
  expect(await links.count()).toBeGreaterThanOrEqual(3);

  await page.getByRole("link", { name: "View open roles" }).first().click();
  await expect(page).toHaveURL(/\/jobsearch$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("the hiring steps are set out in order", async ({ page }) => {
  const steps = page.locator("#journey").getByRole("heading", { level: 3 });
  await expect(steps).toHaveText(["Apply online", "Talk with our team", "Interview and offer", "Onboard and grow"]);
});

test("the culture page is one click away, as it was on the earlier careers page", async ({ page }) => {
  const hero = page.locator("section", { has: page.getByRole("heading", { level: 1 }) });
  await hero.getByRole("link", { name: "Life at Techsara" }).click();
  await expect(page).toHaveURL(/\/life-at-techsara$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Life at Techsara.");
  // It sits under Careers: in the breadcrumb, and in the navigation's current item.
  await expect(
    page.getByRole("navigation", { name: "Breadcrumb" }).getByRole("link", { name: "Careers" }),
  ).toHaveAttribute("href", "/careers");
});

test.describe("life at Techsara", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/life-at-techsara");
  });

  test("carries the six values, the inclusion commitments and the real locations", async ({ page }) => {
    for (const value of [
      "Excellence without ego",
      "Radical transparency",
      "Growth is non-negotiable",
      "People before metrics",
      "Fairness without exception",
      "Ownership and accountability",
    ]) {
      await expect(page.getByRole("heading", { level: 3, name: value, exact: true })).toBeVisible();
    }
    await expect(page.locator("#inclusion-title")).toHaveText("Every voice.Every background.Every person.");
    const where = page.locator("section", { has: page.locator("#where-title") });
    for (const place of ["Frisco, TX", "Warren, NJ", "Ahmedabad", "Noida"]) {
      await expect(where.getByRole("heading", { level: 3, name: place, exact: true })).toBeVisible();
    }
    await expect(page.locator("#statement-title")).toHaveText(
      "The path is yours to choose.The opportunity is yours to build.",
    );
  });

  test("makes none of the unverifiable claims the earlier page did", async ({ page }) => {
    const main = page.locator("main");
    // No workforce percentages, counts, audits or certifications, and no stock photograph.
    await expect(main).not.toContainText(/\d+\s?%|\d+\s?\+/);
    await expect(main).not.toContainText(/pay equity|certified|employee resource group|4K monitor|ping-pong/i);
    // Photographs are stock pictures: described plainly, never captioned as Techsara staff.
    const photos = main.locator("figure img");
    await expect(photos).toHaveCount(2);
    await expect(photos.first()).toHaveAttribute("alt", "Five people sitting along a table, talking.");
    await expect(photos.nth(1)).toHaveAttribute("alt", "A person smiling, seated at a table.");
    await expect(main.locator("figure figcaption")).toHaveCount(0);
  });

  test("both actions lead on", async ({ page }) => {
    await expect(page.getByRole("link", { name: "View open roles" }).first()).toHaveAttribute("href", "/jobsearch");
    await page.getByRole("link", { name: "Back to careers" }).click();
    await expect(page).toHaveURL(/\/careers$/);
  });
});

test("benefits are stated in general terms, with the caveat that they vary", async ({ page }) => {
  const section = page.locator("section", { has: page.locator("#offer-title") });
  await expect(section).toContainText(
    "What applies to you depends on the role, the location and the type of employment.",
  );
  await expect(section).toContainText("Your recruiter confirms the details in writing before you accept an offer.");
  for (const term of [
    "Competitive pay",
    "Health coverage",
    "Learning and certifications",
    "Mentorship",
    "Flexible work",
    "Sponsorship support",
  ]) {
    await expect(section.getByText(term, { exact: true })).toBeVisible();
  }
});

test("the page carries none of the unverifiable claims the earlier one made", async ({ page }) => {
  const text = (await page.locator("main").innerText()).toLowerCase();
  for (const phrase of [
    "careers transformed",
    "hundreds of",
    "success stories",
    "testimonial",
    "★",
    "world-class",
    "market-beating",
    "free meals",
    "awards gala",
    "wellness allowance",
    "40+",
    "500+",
    "90-day",
  ]) {
    expect(text.includes(phrase), `"${phrase}" appears on the careers page`).toBe(false);
  }
});
