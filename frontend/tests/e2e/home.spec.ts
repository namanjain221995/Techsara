import { expect, test } from "@playwright/test";

/** Homepage content and the two interactive pieces on it. */

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("the hero carries the company line, leads with recruiting and serves both audiences", async ({ page }) => {
  // The headline is split into words for its entrance; it must still read as one sentence.
  await expect(page.locator("#hero-title")).toHaveText("Empowering business growth through AI, talent and innovation.");
  await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName(
    "Empowering business growth through AI, talent and innovation.",
  );
  const hero = page.locator("section", { has: page.locator("#hero-title") });
  await expect(hero).toContainText("Techsara is a recruiting and staffing firm with an AI and technology practice.");
  // One action for someone hiring, one for someone looking for work.
  await expect(hero.getByRole("link", { name: "Hire talent" })).toHaveAttribute("href", "/solutions/talent");
  await expect(hero.getByRole("link", { name: "Find a job" })).toHaveAttribute("href", "/jobsearch");
  await expect(hero.getByRole("link", { name: "Book a 30-minute consultation" })).toHaveAttribute("href", "/book");
  // The diagram has a text alternative.
  await expect(hero.locator("svg[role='img'] title").first()).toHaveText(/talent and technology, one outcome/i);
  await expect(hero.locator("svg[role='img'] desc").first()).toHaveText(/sourcing, screening and placing people/i);
});

test("the hero entrance ends with every word in place", async ({ page }) => {
  // The words rise out of clipped boxes; once the entrance has run none may stay displaced.
  const words = page.locator("#hero-title span > span > span");
  await expect(words).toHaveCount(8);
  await expect
    .poll(async () =>
      words.evaluateAll(
        (els) =>
          els.filter((el) => !["none", "matrix(1, 0, 0, 1, 0, 0)"].includes(getComputedStyle(el).transform)).length,
      ),
    )
    .toBe(0);
});

test("the hero figure can be paused from the keyboard", async ({ page }) => {
  const hero = page.locator("section", { has: page.locator("#hero-title") });
  // The control is not shown to pointer users (the owner's choice); it appears when it
  // receives keyboard focus and is an ordinary button to a screen reader.
  const toggle = hero.getByRole("button", { name: "Pause animation" });
  await expect(toggle).toHaveAttribute("aria-pressed", "false");
  await expect(toggle).toHaveCSS("opacity", "0");
  await toggle.focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(toggle).toBeFocused();
  await expect(toggle).toHaveCSS("opacity", "1");
  await page.keyboard.press("Enter");
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  const state = await hero
    .locator("figure svg g[class*='flow'] path")
    .first()
    .evaluate((el) => getComputedStyle(el).animationPlayState);
  expect(state).toBe("paused");
});

test("the sections appear in the intended order", async ({ page }) => {
  const order = await page.evaluate(() =>
    [
      "hero-title",
      "facts-title",
      "positioning-title",
      "recruiting-title",
      "engagement-title",
      "capabilities-title",
      "deployment-title",
      "systems-title",
      "industries-title",
      "candidates-title",
      "cta-title",
    ].map((id) => document.getElementById(id)?.getBoundingClientRect().top ?? -1),
  );
  expect(order.every((top) => top >= 0)).toBe(true);
  expect([...order].sort((a, b) => a - b)).toEqual(order);
});

test.describe("who we are", () => {
  test("carries the approved copy, the mission and both actions", async ({ page }) => {
    const section = page.locator("section", { has: page.locator("#positioning-title") });
    await expect(section.getByText("Who we are", { exact: true })).toBeVisible();
    await expect(page.locator("#positioning-title")).toHaveText(
      "The right talent.The right technology.Real business impact.",
    );
    await expect(section).toContainText(
      "At Techsara, we help enterprises build, scale, and innovate by giving them the right talent and the right technology.",
    );
    await expect(section).toContainText(
      "Our onshore and offshore teams collaborate across time zones, helping clients maintain momentum and accelerate delivery.",
    );
    // The unverified round-the-clock wording is not used.
    await expect(section).not.toContainText(/around the clock|24\/7/i);

    const mission = section.getByRole("group", { name: "Our mission" });
    await expect(mission).toContainText("Impact Through Employment");
    await expect(mission).toContainText("Creating meaningful careers while solving real business problems");

    await expect(section.getByRole("link", { name: "Build your technology team" })).toHaveAttribute(
      "href",
      "/solutions",
    );
    await expect(section.getByRole("link", { name: "Explore our AI capabilities" })).toHaveAttribute(
      "href",
      "/services",
    );

    for (const theme of ["Talent", "AI and Technology", "Global Delivery"]) {
      await expect(section.getByRole("heading", { level: 3, name: theme, exact: true })).toBeVisible();
    }
    // The pathway is real text in order, so it reads correctly without styles or motion.
    await expect(
      section.getByRole("list", { name: "How the Techsara model connects" }).getByRole("listitem"),
    ).toHaveText(["Talent", "Technology", "Business impact"]);
  });

  test("both actions lead to working pages", async ({ page }) => {
    const section = page.locator("section", { has: page.locator("#positioning-title") });
    await section.getByRole("link", { name: "Build your technology team" }).click();
    await expect(page).toHaveURL(/\/solutions$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Talent, teams and delivered projects.");
    await page.goBack();
    await section.getByRole("link", { name: "Explore our AI capabilities" }).click();
    await expect(page).toHaveURL(/\/services$/);
  });
});

test.describe("recruiting and staffing", () => {
  test("names what the firm recruits for, how a search runs and the terms of hire", async ({ page }) => {
    const section = page.locator("section", { has: page.locator("#recruiting-title") });
    await expect(page.locator("#recruiting-title")).toHaveText("We find and place the people your business needs.");
    await expect(section).toContainText("Recruiting is the core of Techsara.");

    for (const area of [
      "IT staffing",
      "Healthcare recruitment",
      "Non-IT staffing and recruitment",
      "Recruitment process outsourcing",
    ]) {
      await expect(section.getByRole("heading", { level: 4, name: area, exact: true })).toBeVisible();
    }
    for (const step of ["Role brief", "Source", "Screen", "Place and support"]) {
      await expect(section.getByRole("heading", { level: 4, name: step, exact: true })).toBeVisible();
    }
    for (const term of ["Contract", "Contract-to-hire", "Direct hire", "International talent with sponsorship"]) {
      await expect(section.getByText(term, { exact: true })).toBeVisible();
    }

    await expect(section.getByRole("link", { name: "Start a search" })).toHaveAttribute("href", "/solutions/talent");
    await expect(section.getByRole("link", { name: "Search open roles" })).toHaveAttribute("href", "/jobsearch");
    // No placement counts, fill rates or speed promises.
    await expect(section).not.toContainText(/\d+\s*(\+|%|days|hours|placements)/i);
  });
});

test("the deployment explorer is operable with arrow keys", async ({ page }) => {
  const tabs = page.getByRole("tab");
  await expect(tabs).toHaveCount(5);
  await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText("Elastic capacity in a cloud account you control.");

  await tabs.nth(0).focus();
  await page.keyboard.press("ArrowRight");
  await expect(tabs.nth(1)).toBeFocused();
  await expect(tabs.nth(1)).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText("Open-weight models on hardware you own.");

  await page.keyboard.press("End");
  await expect(tabs.nth(4)).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("tabpanel")).toContainText("Models that run where the data is produced.");

  await page.keyboard.press("Home");
  await expect(tabs.nth(0)).toHaveAttribute("aria-selected", "true");
  // Only the selected tab is in the tab order.
  expect(await tabs.evaluateAll((els) => els.filter((el) => el.getAttribute("tabindex") === "0").length)).toBe(1);
});

test("the page makes no unsupported proof claims", async ({ page }) => {
  const text = (await page.locator("main").innerText()).toLowerCase();
  for (const phrase of [
    "trusted by",
    "fortune 500",
    "uptime sla",
    "projects delivered",
    "countries served",
    "testimonial",
  ]) {
    expect(text.includes(phrase), `"${phrase}" appears on the homepage`).toBe(false);
  }
  await expect(page.locator("main")).toContainText("These are patterns, not client case studies.");
});

test("the footer shows the current year and all office locations", async ({ page }) => {
  const footer = page.locator("footer.site-footer");
  await expect(footer).toContainText(`2021–${new Date().getFullYear()} Techsara Solutions, Inc.`);
  for (const text of [
    "8668 John Hickman Pkwy, Suite 903",
    "Frisco, TX 75034",
    "15 Independence Blvd",
    "Warren, NJ 07059",
    "Ahmedabad",
    "Noida",
  ]) {
    await expect(footer).toContainText(text);
  }
});
