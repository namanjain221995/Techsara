/** The public routes every suite iterates over. */
export const STATIC_ROUTES = [
  "/",
  "/services",
  "/services/generative-ai",
  "/services/on-premise",
  "/services/ai-strategy",
  "/solutions",
  "/solutions/talent",
  "/solutions/team",
  "/solutions/project",
  "/solutions/international",
  "/industries",
  "/about",
  "/careers",
  "/life-at-techsara",
  "/jobsearch",
  "/articles",
  "/blogs",
  "/contact",
  "/book",
  "/privacy-policy",
  "/eula",
];

/** Widths the layout is checked at, from the smallest supported phone to a wide desktop. */
export const WIDTHS = [320, 360, 390, 430, 768, 1024, 1280, 1440, 1920];

/** Third-party hosts the site talks to, whose availability is not under test. */
export const IGNORED_HOSTS = ["googletagmanager.com", "google-analytics.com", "analytics.google.com"];

export const isIgnored = (url: string) => IGNORED_HOSTS.some((host) => url.includes(host));
