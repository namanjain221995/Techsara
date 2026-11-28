import { expect, test } from "@playwright/test";

/**
 * The motion layer: it must finish, it must never leave content hidden, and it must get
 * out of the way for anyone who has asked for less movement.
 */

/** Elements still part-way through a reveal: anything marked .reveal that is not opaque. */
const fadedCount = () =>
  Array.from(document.querySelectorAll<HTMLElement>(".reveal, .reveal.stagger > *")).filter(
    (el) => getComputedStyle(el).opacity !== "1",
  ).length;

async function scrollThrough(page: import("@playwright/test").Page) {
  await page.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += Math.floor(window.innerHeight * 0.6)) {
      window.scrollTo({ top: y, behavior: "instant" });
      await new Promise((resolve) => setTimeout(resolve, 80));
    }
  });
}

for (const route of ["/", "/careers", "/services", "/solutions", "/about"]) {
  test(`${route}: everything revealed on scroll ends fully visible`, async ({ page }) => {
    await page.goto(route);
    await scrollThrough(page);
    await expect.poll(() => page.evaluate(fadedCount), { timeout: 8000 }).toBe(0);
  });
}

test("content below the fold starts hidden and is revealed by scrolling to it", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveClass(/reveal-ready/);
  const heading = page.locator("#recruiting-title");
  // Not yet reached: its block is waiting, transparent.
  const before = await heading.evaluate((el) => getComputedStyle(el.closest(".reveal")!).opacity);
  expect(before).toBe("0");
  await heading.scrollIntoViewIfNeeded();
  await expect
    .poll(() => heading.evaluate((el) => getComputedStyle(el.closest(".reveal")!).opacity), { timeout: 5000 })
    .toBe("1");
});

test("a page eases in after an in-site navigation, but not on first load", async ({ page }) => {
  await page.goto("/");
  // First load: server-rendered content is simply there.
  await expect(page.locator("main#main > div").first()).not.toHaveClass(/page-enter/);

  await page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: "Company", exact: true }).click();
  await expect(page).toHaveURL(/\/about$/);
  const wrapper = page.locator("main#main > div").first();
  await expect(wrapper).toHaveClass(/page-enter/);
  // The entrance ends: the wrapper is opaque and carries no transform that would trap
  // fixed-position children.
  await expect
    .poll(() => wrapper.evaluate((el) => `${getComputedStyle(el).opacity} ${getComputedStyle(el).transform}`), {
      timeout: 5000,
    })
    .toBe("1 none");
});

test("the reading progress bar tracks the scroll position", async ({ page }) => {
  await page.goto("/");
  const bar = page.locator("header.site-header .scroll-progress");
  const supported = await page.evaluate(() => CSS.supports("animation-timeline: scroll()"));
  test.skip(!supported, "scroll-driven animations are not available in this browser");

  const scale = () => bar.evaluate((el) => new DOMMatrixReadOnly(getComputedStyle(el).transform).a);
  expect(await scale()).toBeLessThan(0.02);
  await page.evaluate(() => window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" }));
  await expect.poll(scale, { timeout: 5000 }).toBeGreaterThan(0.98);
  // Decorative: hidden from assistive technology.
  await expect(bar).toHaveAttribute("aria-hidden", "true");
});

test("reduced motion: nothing animates in and nothing is hidden", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" });
  const page = await context.newPage();
  for (const route of ["/", "/careers"]) {
    await page.goto(route);
    await page.waitForTimeout(300);
    expect(await page.evaluate(fadedCount), `${route} has faded content`).toBe(0);
  }
  await expect(page.locator("header.site-header .scroll-progress")).toBeHidden();
  await context.close();
});

test("a menu that eases in still opens and closes immediately for the keyboard", async ({ page }) => {
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Staffing", exact: true });
  await trigger.click();
  const panel = page.locator("#nav-panel-solutions");
  await expect(panel).toBeVisible();
  await expect.poll(() => panel.evaluate((el) => getComputedStyle(el).opacity), { timeout: 3000 }).toBe("1");
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
});
