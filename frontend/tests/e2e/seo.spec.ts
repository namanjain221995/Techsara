import { expect, test } from "@playwright/test";
import { STATIC_ROUTES } from "./routes";

/** Discoverability: robots, sitemap, redirects, canonical URLs and internal links. */

const SITE = "https://www.techsarasolutions.com";

test("robots.txt allows crawling and points to the sitemap", async ({ request }) => {
  const body = await (await request.get("/robots.txt")).text();
  expect(body).toContain("Allow: /");
  expect(body).toContain("Disallow: /api/");
  expect(body).toContain("Disallow: /auth");
  expect(body).toContain(`Sitemap: ${SITE}/sitemap.xml`);
});

test("the sitemap lists real URLs under the right prefixes", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((match) => match[1]);
  expect(urls.length).toBeGreaterThanOrEqual(30);

  for (const expected of ["/services/generative-ai", "/solutions/talent", "/industries", "/careers", "/articles"]) {
    expect(urls).toContain(`${SITE}${expected}`);
  }
  // These prefixes were swapped before the redesign and returned 404.
  expect(urls).not.toContain(`${SITE}/services/talent`);
  expect(urls).not.toContain(`${SITE}/solutions/generative-ai`);

  // Every listed path resolves on this host.
  const failures: string[] = [];
  for (const url of urls) {
    const response = await request.get(url.replace(SITE, ""), { maxRedirects: 0 });
    if (response.status() !== 200) failures.push(`${response.status()} ${url}`);
  }
  expect(failures).toEqual([]);
});

test("mis-prefixed and retired URLs redirect permanently", async ({ request }) => {
  const cases: [string, string][] = [
    ["/services/talent", "/solutions/talent"],
    ["/services/international", "/solutions/international"],
    ["/solutions/generative-ai", "/services/generative-ai"],
    ["/solutions/mlops", "/services/mlops"],
    ["/solutions/data-ai", "/services"],
    ["/contact-us", "/contact"],
  ];
  for (const [from, to] of cases) {
    const response = await request.get(from, { maxRedirects: 0 });
    expect(response.status(), `${from} status`).toBe(308);
    expect(response.headers()["location"], `${from} target`).toBe(to);
  }
});

test("each page declares its own canonical URL on the production host", async ({ page }) => {
  for (const route of STATIC_ROUTES) {
    await page.goto(route);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical, route).toBe(route === "/" ? SITE : `${SITE}${route}`);
  }
});

test("titles and descriptions are unique across pages", async ({ page }) => {
  const titles = new Map<string, string>();
  const descriptions = new Map<string, string>();
  for (const route of STATIC_ROUTES) {
    await page.goto(route);
    const title = await page.title();
    const description = (await page.locator('meta[name="description"]').getAttribute("content")) ?? "";
    expect(titles.has(title), `duplicate title on ${route} and ${titles.get(title)}`).toBe(false);
    expect(descriptions.has(description), `duplicate description on ${route}`).toBe(false);
    titles.set(title, route);
    descriptions.set(description, route);
    // Social sharing metadata is present.
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
  }
});

test("no internal link on any page is broken", async ({ page, request }) => {
  const links = new Set<string>();
  for (const route of STATIC_ROUTES) {
    await page.goto(route);
    const hrefs = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href]"))
        .map((a) => a.getAttribute("href") ?? "")
        .filter((href) => href.startsWith("/") && !href.startsWith("//")),
    );
    hrefs.forEach((href) => links.add(href.split("#")[0] || "/"));
  }
  expect(links.size).toBeGreaterThan(30);

  const broken: string[] = [];
  for (const href of links) {
    const response = await request.get(href);
    if (response.status() >= 400) broken.push(`${response.status()} ${href}`);
  }
  expect(broken).toEqual([]);
});

test("in-page anchors point at elements that exist", async ({ page }) => {
  for (const route of ["/", "/industries", "/careers"]) {
    await page.goto(route);
    const missing = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'))
        .map((a) => a.getAttribute("href")!.slice(1))
        .filter((id) => id && !document.getElementById(id)),
    );
    expect(missing, route).toEqual([]);
  }
  // Homepage links into the industries page land on real sections.
  await page.goto("/");
  const targets = await page.evaluate(() =>
    Array.from(document.querySelectorAll<HTMLAnchorElement>('a[href^="/industries#"]')).map(
      (a) => a.getAttribute("href")!.split("#")[1],
    ),
  );
  await page.goto("/industries");
  for (const id of targets) await expect(page.locator(`#${id}`)).toHaveCount(1);
});

test("brand assets and the social image are served", async ({ request }) => {
  for (const path of [
    "/icon.svg",
    "/apple-icon.png",
    "/brand/og-image.png",
    "/brand/techsara-logo-tile.png",
    "/manifest.webmanifest",
    "/llms.txt",
  ]) {
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

test("no source maps or secrets are exposed to the browser", async ({ page, request }) => {
  await page.goto("/");
  const scripts = await page.evaluate(() =>
    Array.from(document.scripts)
      .map((script) => script.src)
      .filter((src) => src.includes("/_next/static/")),
  );
  expect(scripts.length).toBeGreaterThan(0);
  for (const src of scripts) {
    const path = new URL(src).pathname;
    expect((await request.get(`${path}.map`)).status(), `${path}.map`).toBe(404);
    const body = await (await request.get(path)).text();
    // Server-only configuration must never reach a client bundle.
    for (const secret of ["SF_CLIENT_SECRET", "AWS_SECRET_ACCESS_KEY", "JWT_SECRET", "ADMIN_PASSWORD"]) {
      expect(body.includes(secret), `${secret} referenced in ${path}`).toBe(false);
    }
  }
});
