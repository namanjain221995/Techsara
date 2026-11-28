import { expect, test, type Locator, type Page } from "@playwright/test";

/**
 * The animated figures in each page hero: the globe, the flow figures, the system figure
 * and the industry ring, plus the drawn timelines and icons further down. Each must be
 * there, must say in text what it shows, and must stop for anyone who asks.
 */

const SERVICE_SLUGS = [
  "generative-ai",
  "ai-agents",
  "document-ai",
  "computer-vision",
  "nlp",
  "speech-ai",
  "chatbots",
  "predictive-ml",
  "recommendations",
  "mlops",
  "cloud-deployment",
  "on-premise",
  "hybrid-edge",
  "ai-strategy",
  "cloud-consulting",
];

const hero = (page: Page) => page.locator("section", { has: page.getByRole("heading", { level: 1 }) });

/** How many sampled pixels of a canvas have been painted. */
const paintedPixels = (globe: Locator) =>
  globe.evaluate((canvas: HTMLCanvasElement) => {
    const context = canvas.getContext("2d");
    if (!context || !canvas.width) return 0;
    const { data } = context.getImageData(0, 0, canvas.width, canvas.height);
    let painted = 0;
    for (let index = 3; index < data.length; index += 4 * 97) if (data[index] > 0) painted += 1;
    return painted;
  });

const snapshot = (globe: Locator) =>
  globe.evaluate((canvas: HTMLCanvasElement) => {
    const url = canvas.toDataURL();
    return `${url.length}:${url.slice(-400)}`;
  });

test.describe("the globe", () => {
  test("opens the International page, in the hero, with a text alternative", async ({ page }) => {
    await page.goto("/solutions/international");
    const globe = hero(page).getByRole("img", { name: /A turning globe/ });
    await expect(globe).toBeVisible();
    // The drawing names only the places Techsara actually works from.
    await expect(globe).toHaveAccessibleName(
      /illustrating international hiring.*Frisco, Texas and Warren, New Jersey, and Ahmedabad and Noida in India/,
    );
    await expect.poll(() => paintedPixels(globe), { timeout: 8000 }).toBeGreaterThan(200);

    // The facts that used to sit beside the headline are in the strip under it.
    const strip = page.locator("section", { has: page.locator("#structure-title") });
    await expect(strip).toContainText(
      "In the United States, or with our delivery teams in Ahmedabad and Noida, India.",
    );
    // The earlier separate globe section is gone.
    await expect(page.getByRole("heading", { name: "Two countries, one team." })).toHaveCount(0);
  });

  test("turns continuously, and can be paused from the keyboard", async ({ page }) => {
    await page.goto("/solutions/international");
    const globe = hero(page).getByRole("img", { name: /A turning globe/ });
    await expect.poll(() => paintedPixels(globe), { timeout: 8000 }).toBeGreaterThan(200);

    // Moving: frames taken apart differ, and keep differing.
    const first = await snapshot(globe);
    await page.waitForTimeout(700);
    const second = await snapshot(globe);
    expect(second).not.toBe(first);
    await page.waitForTimeout(700);
    expect(await snapshot(globe)).not.toBe(second);

    // No visible stop button; the control is there for keyboard and screen-reader users.
    const toggle = hero(page).getByRole("button", { name: "Pause animation" });
    await expect(toggle).toHaveCSS("opacity", "0");
    await toggle.focus();
    await page.keyboard.press("Enter");
    await expect(toggle).toHaveAttribute("aria-pressed", "true");
    await page.waitForTimeout(300);
    const held = await snapshot(globe);
    await page.waitForTimeout(700);
    expect(await snapshot(globe)).toBe(held);
  });

  test("also opens the About page, marking only the company's own locations", async ({ page }) => {
    await page.goto("/about");
    const globe = hero(page).getByRole("img", { name: /A turning globe marking Techsara's offices/ });
    await expect(globe).toBeVisible();
    await expect.poll(() => paintedPixels(globe), { timeout: 8000 }).toBeGreaterThan(200);
    const strip = page.locator("section", { has: page.locator("#facts-title") });
    await expect(strip).toContainText("Frisco, TX · Warren, NJ");
    await expect(strip).toContainText("Ahmedabad · Noida, India");
  });

  test("is not on the other staffing pages", async ({ page }) => {
    for (const slug of ["talent", "team", "project"]) {
      await page.goto(`/solutions/${slug}`);
      await expect(page.locator("canvas")).toHaveCount(0);
    }
  });

  test("holds still for visitors who ask for reduced motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/solutions/international");
    const globe = page.getByRole("img", { name: /A turning globe/ });
    await expect.poll(() => paintedPixels(globe), { timeout: 8000 }).toBeGreaterThan(200);
    const first = await snapshot(globe);
    await page.waitForTimeout(700);
    expect(await snapshot(globe)).toBe(first);
    await expect(page.getByRole("button", { name: "Pause animation" })).toBeHidden();
    await context.close();
  });
});

test("each staffing model opens with a figure of its own", async ({ page }) => {
  const seen = new Set<string>();
  for (const [slug, title, description] of [
    ["talent", "How a search narrows to a shortlist", /three are picked out as the shortlist/],
    ["team", "A dedicated team around your roadmap", /delivery lead and data, ML, QA, application and platform/],
    ["project", "A project from agreed scope to acceptance", /discovery, scope and plan, build and review/],
  ] as const) {
    await page.goto(`/solutions/${slug}`);
    const figure = hero(page).locator("figure svg[role='img']");
    await expect(figure).toHaveCount(1);
    await expect(figure.locator("title")).toHaveText(title);
    await expect(figure.locator("desc")).toHaveText(description);
    // Different drawings, not one drawing with different labels.
    const shape = await figure.evaluate((svg) =>
      Array.from(svg.querySelectorAll("circle, rect, path"))
        .map((node) => node.tagName)
        .join(""),
    );
    expect(seen.has(shape), `${slug} repeats another model's figure`).toBe(false);
    seen.add(shape);
    // Nothing in it is a number that would need a source.
    expect((await figure.locator("text").allTextContents()).join(" ")).not.toMatch(/\d/);
  }
});

test("no figure carries a label row above it", async ({ page }) => {
  for (const route of [
    "/",
    "/services",
    "/services/mlops",
    "/solutions/talent",
    "/solutions/international",
    "/industries",
  ]) {
    await page.goto(route);
    // The figure that opens the page has no caption, and no "Fig. 01" appears anywhere.
    await expect(hero(page).locator("figure figcaption"), route).toHaveCount(0);
    await expect(page.locator("main"), route).not.toContainText(/Fig\. 0\d/);
  }
});

test("every service page opens with its own flow figure and a text alternative", async ({ page }) => {
  for (const slug of SERVICE_SLUGS) {
    await page.goto(`/services/${slug}`);
    const figure = hero(page).locator("figure");
    await expect(figure, slug).toHaveCount(1);
    await expect(figure.locator(`#flow-${slug}-m-title`)).toHaveText(/^How .+ works$/);
    await expect(figure.locator(`#flow-${slug}-m-desc`)).toHaveText(
      /as a sequence: .+, then .+ returns to the first\.$/,
    );
    await expect(figure.locator("svg[role='img'] g[data-tone]")).toHaveCount(4);
    // The facts that used to sit beside the headline are in the strip under it.
    await expect(page.locator("section", { has: page.locator("#glance-title") })).toContainText("You receive");
  }
});

test("flow labels fit inside their boxes", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  for (const slug of SERVICE_SLUGS) {
    await page.goto(`/services/${slug}`);
    const overflowing = await hero(page)
      .locator("figure svg[role='img']")
      .first()
      .evaluate((svg) => {
        const out: string[] = [];
        svg.querySelectorAll("g[data-tone]").forEach((group) => {
          const box = group.querySelector("rect")!.getBoundingClientRect();
          group.querySelectorAll("text").forEach((text) => {
            const rect = text.getBoundingClientRect();
            if (rect.right > box.right - 2) out.push(text.textContent ?? "");
          });
        });
        return out;
      });
    expect(overflowing, `${slug}: labels wider than their box`).toEqual([]);
  }
});

test("the services index and the industries page open with their own figures", async ({ page }) => {
  await page.goto("/services");
  await expect(hero(page).locator("figure svg[role='img'] title").first()).toHaveText(/production AI system/i);

  await page.goto("/industries");
  const ring = hero(page).getByRole("img", { name: /Eight sectors arranged in a ring around AI engineering/ });
  await expect(ring).toBeVisible();
  // The ring is one image; the sectors are real links in the strip under the hero.
  const jump = page.getByRole("navigation", { name: "Industries on this page" });
  await expect(jump.getByRole("link")).toHaveCount(8);
  await jump.getByRole("link", { name: "Manufacturing" }).click();
  await expect(page).toHaveURL(/#manufacturing$/);
  await expect(page.locator("#manufacturing")).toBeInViewport();
});

test("onboarding and hiring steps are ordered lists with a drawn line", async ({ page }) => {
  for (const [route, first] of [
    ["/solutions/talent", "Scope the role"],
    ["/solutions/international", "Assess the need"],
    ["/careers", "Apply online"],
  ] as const) {
    await page.goto(route);
    const list = page.locator("main ol", { has: page.getByRole("heading", { level: 3, name: first, exact: true }) });
    await expect(list, route).toHaveCount(1);
    await expect(list.getByRole("listitem")).toHaveCount(4);
    await list.scrollIntoViewIfNeeded();
    // Once reached, every step is fully visible.
    await expect
      .poll(
        () =>
          list.evaluate(
            (el) =>
              Array.from(el.querySelectorAll("h3, p")).filter((node) => getComputedStyle(node).opacity !== "1").length,
          ),
        { timeout: 6000 },
      )
      .toBe(0);
  }
});

test("each industry has an icon and still names itself in text", async ({ page }) => {
  await page.goto("/industries");
  const sections = page.locator("main section[id]");
  await expect(sections).toHaveCount(8);
  for (let index = 0; index < 8; index += 1) {
    const section = sections.nth(index);
    await expect(section.locator("svg[aria-hidden='true']").first()).toBeAttached();
    await expect(section.getByRole("heading", { level: 2 })).not.toBeEmpty();
  }
});

test("every inner page hero finishes its entrance fully visible", async ({ page }) => {
  for (const route of ["/about", "/careers", "/services", "/industries", "/contact", "/solutions/talent"]) {
    await page.goto(route);
    const section = hero(page);
    await expect
      .poll(
        () =>
          section.evaluate(
            (el) =>
              Array.from(el.querySelectorAll("h1, p, .btn-row, figure")).filter(
                (node) => getComputedStyle(node).opacity !== "1" && !node.closest("[aria-hidden='true']"),
              ).length,
          ),
        { timeout: 6000 },
      )
      .toBe(0);
  }
});
