# Website redesign: QA report

Date: 2026-11-29. Branch `dev`. This records what was tested on the redesigned Techsara website, how, and what the results were. Everything below was run; nothing is assumed.

The "before" picture is in `docs/website-redesign-baseline.md`. What changed and why is in `docs/website-redesign-final-report.md`.

## 1. Summary

| Check | Result |
| --- | --- |
| Type check (`npm run typecheck`) | Clean |
| Lint (`npm run lint`) | 0 errors. 2 warnings, both in the admin editor, which this redesign did not touch |
| Formatting (`npm run format:check`) | Clean |
| Production build (`npm run build`) | Succeeds. 54 pages generated. First-load JavaScript 96 to 112 kB per page |
| End-to-end tests (Playwright) | 191 tests: 181 passed, 10 skipped by design, 0 failed. The result is the same against the local production build and against the live dev site. |
| Automated accessibility (axe-core, WCAG 2.2 A and AA) | No violations on any of the 21 public routes tested, or in the open menus, the contact dialog and the deployment tabs |
| Lighthouse, desktop, 15 pages, local production build | Performance 100, accessibility 100, best practices 100, SEO 100 |
| Lighthouse, mobile, 15 pages, local production build | Performance 90 to 95, accessibility 100, best practices 100, SEO 100 |
| Lighthouse against the live dev site, 7 pages | Desktop performance 89 to 96, mobile 73 to 93; accessibility 100, best practices 100, SEO 92 (see section 5) |
| Horizontal overflow, 320 to 1920 px | None on any route |
| Broken internal links | None |
| Console errors and failed requests | None on any route |
| Dev deployment | See section 11 |

Targets set for this work: desktop performance at least 90, accessibility, best practices and SEO at least 95, and mobile to stay strong. On the local production build every page meets all four on desktop, and mobile performance is 90 or above on every page. Measured against the live dev site over a real connection, one desktop page scores 89 for performance and SEO reads 92 because of a line Cloudflare adds to `robots.txt`; both are explained in section 5.

## 2. How it was tested

All tests run against a production build (`next build` then `next start`), not the development server.

| Tool | Version | Purpose |
| --- | --- | --- |
| Playwright | 1.65 | End-to-end tests in Chromium, at a 1440×900 desktop size and a Pixel 7 phone |
| axe-core (through `@axe-core/playwright`) | 4.14 | Automated WCAG 2.2 A and AA checks |
| Lighthouse | 12 | Performance, accessibility, best practices and SEO, with desktop and mobile emulation |
| ESLint, TypeScript, Prettier | 8, 5, 3 | Static checks |

No test submits a real booking, contact message or job application. Those requests are intercepted in the browser and answered by the test, so nothing reaches the booking system, the mail sender or Salesforce.

## 3. End-to-end tests

191 tests in eleven suites. The final run against the local production build: 181 passed, 10 skipped, 0 failed, in about two minutes. The same suite pointed at `https://dev.techsarasolutions.com` after deployment: 181 passed, 10 skipped, 0 failed, in about four minutes.

| Suite | What it covers |
| --- | --- |
| `pages.spec.ts` | Every public route loads with status 200, one `h1`, a title, a description, a canonical URL, landmarks, valid structured data, image dimensions and alt text, no console errors and no failed requests. Unknown URLs return a real 404. |
| `home.spec.ts` | The hero headline, the recruiting lead and both audience actions; section order; the approved "Who we are" copy; the recruiting section; the deployment explorer from the keyboard; no unsupported proof claims; footer addresses. |
| `navigation.spec.ts` | Staffing first in the navigation; menus from the keyboard; the mobile menu isolating the page behind it; the skip link. Runs on desktop and phone. |
| `careers.spec.ts` | Careers is a careers page and lists no jobs; every route to the open roles works; benefits carry their caveat; none of the earlier unverifiable claims appear; Life at Techsara carries the values and real locations and none of the old figures. |
| `figures.spec.ts` | The globe is drawn, turns continuously, can be paused from the keyboard and holds still under reduced motion; each staffing model has a figure of its own; all 15 service pages have a flow figure with a text alternative and labels that fit; no figure has a label row; hero entrances finish fully visible. |
| `motion.spec.ts` | Everything revealed on scroll ends fully visible; pages ease in after navigation but not on first load; the reading progress bar tracks the scroll; reduced motion leaves nothing hidden. |
| `forms.spec.ts` | Contact form, booking flow and job application: validation, the payload sent, confirmation and failure messages, and the spam trap on both endpoints. Runs on desktop and phone. |
| `accessibility.spec.ts` | axe-core on every route and on the interactive states; content fully visible with reduced motion and with JavaScript disabled. |
| `responsive.spec.ts` | No horizontal overflow at nine widths from 320 to 1920 px on every route; headline size and tap-target size on a phone. Runs on desktop and phone. |
| `seo.spec.ts` | Sitemap and robots; redirects for retired and mis-prefixed URLs; canonical URLs; no broken internal links; structured data. |
| `insights.spec.ts` | Articles and blog: listing or empty state, server-rendered reading view, canonical URL, wrapping on a small phone. |

The 10 skipped tests are desktop-only navigation tests when run on the phone, and phone-only tests when run on desktop. That is by design.

## 4. Accessibility

Automated checks (axe-core, tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`) found no violations on any public route, in either open menu, in the mobile menu, in the contact dialog, or in any of the five deployment tabs. Lighthouse accessibility is 100 on every page measured, desktop and mobile. Before the redesign it was 94 to 95 on six of seven pages, from contrast and heading-order failures.

What the redesign fixed, from the baseline list: a skip link on every page; menus that are real buttons with an expanded state and Escape; a mobile menu that makes the page behind it inert; dialogs that keep and return focus; no dialog opening by itself; one `h1` per page with headings in order; text alternatives on every figure; articles in the server-rendered HTML.

Checked beyond the automated rules:

- **Keyboard.** Menus, mobile menu, tabs (arrow keys, Home, End), dialogs and forms are tested from the keyboard.
- **Reduced motion.** With `prefers-reduced-motion: reduce`, tests confirm nothing is left faded, the headline is in place at once, travelling dashes are removed, the globe holds still and the reading progress bar is hidden.
- **Without JavaScript.** The homepage is readable: nothing is hidden, because the hidden starting state for reveals only exists once the script is running.
- **Text alternatives.** Each animated figure is one image with a title and a description; the globe's canvas has an `aria-label`; the places and sectors the figures show are also on the page as text.

### One deliberate trade-off: the pause control

Several figures loop for as long as they are on screen. WCAG 2.2.2 (Pause, Stop, Hide) asks that moving content which starts by itself and lasts more than five seconds can be paused. Each looping figure has a pause control. **At the site owner's request it is not shown**: it is invisible and ignores the pointer until it receives keyboard focus, when it appears in the corner of the figure; to a screen reader it is an ordinary button named "Pause animation". Motion also stops entirely for anyone whose system asks for reduced motion.

That gives keyboard and screen-reader users a way to stop the motion, and gives anyone the system setting, but a mouse or touch user who is distracted by the movement and has not set that preference has no visible control. A visible control would be the stronger answer. The industry ring on the Industries page is a pure CSS animation with no pause control at all; it is decorative and its content is repeated as links beneath it. If an accessibility audit is planned, expect this to be raised; restoring a visible control is a one-line CSS change in `frontend/components/home/diagram.module.css`.

### Not done

A manual pass with a screen reader (NVDA, JAWS or VoiceOver) was not carried out. Automated checks do not replace it.

## 5. Performance

Lighthouse 12 against the local production build, one run per page.

Desktop:

| Route | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 100 | 100 | 100 | 100 | 0.7 s | 0 | 0 ms |
| `/about` | 100 | 100 | 100 | 100 | 0.6 s | 0 | 0 ms |
| `/careers` | 100 | 100 | 100 | 100 | 0.6 s | 0 | 0 ms |
| `/life-at-techsara` | 100 | 100 | 100 | 100 | 0.7 s | 0 | 0 ms |
| `/articles` | 100 | 100 | 100 | 100 | 0.6 s | 0 | 0 ms |
| `/services` | 100 | 100 | 100 | 100 | 0.6 s | 0 | 0 ms |
| `/services/generative-ai` | 100 | 100 | 100 | 100 | 0.6 s | 0 | 0 ms |
| `/solutions` | 100 | 100 | 100 | 100 | 0.7 s | 0 | 0 ms |
| `/solutions/talent` | 100 | 100 | 100 | 100 | 0.7 s | 0 | 0 ms |
| `/solutions/team` | 100 | 100 | 100 | 100 | 0.6 s | 0 | 0 ms |
| `/solutions/project` | 100 | 100 | 100 | 100 | 0.5 s | 0 | 0 ms |
| `/solutions/international` | 100 | 100 | 100 | 100 | 0.6 s | 0 | 0 ms |
| `/book` | 100 | 100 | 100 | 100 | 0.6 s | 0.013 | 0 ms |
| `/industries` | 100 | 100 | 100 | 100 | 0.6 s | 0 | 0 ms |
| `/contact` | 100 | 100 | 100 | 100 | 0.6 s | 0 | 0 ms |

Mobile (simulated slow 4G and a 4x CPU slowdown):

| Route | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 92 | 100 | 100 | 100 | 3.1 s | 0 | 30 ms |
| `/about` | 93 | 100 | 100 | 100 | 2.9 s | 0 | 110 ms |
| `/careers` | 90 | 100 | 100 | 100 | 3.5 s | 0 | 40 ms |
| `/life-at-techsara` | 93 | 100 | 100 | 100 | 3.0 s | 0 | 50 ms |
| `/articles` | 93 | 100 | 100 | 100 | 3.1 s | 0 | 30 ms |
| `/services` | 94 | 100 | 100 | 100 | 2.9 s | 0 | 70 ms |
| `/services/generative-ai` | 95 | 100 | 100 | 100 | 2.8 s | 0 | 70 ms |
| `/solutions` | 94 | 100 | 100 | 100 | 2.9 s | 0 | 40 ms |
| `/solutions/talent` | 95 | 100 | 100 | 100 | 2.8 s | 0 | 50 ms |
| `/solutions/team` | 94 | 100 | 100 | 100 | 2.9 s | 0 | 60 ms |
| `/solutions/project` | 95 | 100 | 100 | 100 | 2.7 s | 0 | 60 ms |
| `/solutions/international` | 94 | 100 | 100 | 100 | 2.9 s | 0 | 60 ms |
| `/book` | 94 | 100 | 100 | 100 | 2.8 s | 0 | 100 ms |
| `/industries` | 93 | 100 | 100 | 100 | 3.0 s | 0 | 50 ms |
| `/contact` | 95 | 100 | 100 | 100 | 2.8 s | 0 | 50 ms |

Reading the mobile numbers:

- **They vary between runs on this machine.** The old site, rebuilt from Git and measured twice on the same day, scored 91 and 80 on the homepage, 90 and 76 on a service page and 68 and 73 on careers. Differences of a few points between two runs of the same page are noise.
- For comparison, the previous site scored 95 on the homepage, 90 on a service page and 91 on careers on its first mobile run. The new site scores 90 to 95 on all fifteen pages measured, while now carrying an animated figure at the top of each page and a photograph on four of them. Careers, which opens with a photograph, is the lowest at 90.
- Accessibility, best practices and SEO are 100 on every page, where the old site scored 94 to 95 for accessibility and 92 for SEO on the homepage.

### Against the live dev site

The same tool, pointed at `https://dev.techsarasolutions.com` from the workstation, one run per page:

Desktop:

| Route | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 95 | 100 | 100 | 92 | 1.2 s | 0 | 0 ms |
| `/solutions` | 89 | 100 | 100 | 92 | 1.6 s | 0 | 0 ms |
| `/solutions/international` | 96 | 100 | 100 | 92 | 1.1 s | 0 | 0 ms |
| `/services` | 92 | 100 | 100 | 92 | 1.3 s | 0 | 0 ms |
| `/industries` | 92 | 100 | 100 | 92 | 1.4 s | 0 | 0 ms |
| `/about` | 93 | 100 | 100 | 92 | 1.2 s | 0 | 0 ms |
| `/careers` | 93 | 100 | 100 | 92 | 1.4 s | 0 | 10 ms |

Mobile:

| Route | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 83 | 100 | 100 | 92 | 3.4 s | 0 | 240 ms |
| `/solutions` | 73 | 100 | 100 | 92 | 4.8 s | 0 | 280 ms |
| `/solutions/international` | 93 | 100 | 100 | 92 | 2.7 s | 0 | 80 ms |
| `/services` | 90 | 100 | 100 | 92 | 3.1 s | 0 | 80 ms |
| `/industries` | 77 | 100 | 100 | 92 | 4.3 s | 0 | 90 ms |
| `/about` | 88 | 100 | 100 | 92 | 3.2 s | 0 | 80 ms |
| `/careers` | 75 | 100 | 100 | 92 | 4.3 s | 0 | 190 ms |

Why these differ from the local numbers:

- **Performance** now includes a real connection to a small server in another region, through a tunnel: the first byte takes 270 to 500 ms before anything else can happen, and Lighthouse then applies its mobile slowdown on top. Mobile scores from this position ranged from 73 to 93 and would differ run to run and place to place. The dev server is a 1 GB instance; production runs on different infrastructure.
- **SEO is 92, not 100, because of Cloudflare, not the site.** Lighthouse reports "robots.txt is not valid: unknown directive" for the line `Content-Signal: search=yes,ai-train=no,use=reference`. That line is not in the site's code. Cloudflare prepends a "managed content" block to `robots.txt` for the whole domain, production included. Every other SEO check passes.
- **That same Cloudflare block matters beyond the score.** It tells a list of AI crawlers (GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot and others) not to crawl the site at all. The site's own `robots.txt` rules, further down the same file, explicitly allow several of those crawlers, and the site publishes an `llms.txt` for them. The two contradict each other, and a crawler reading from the top meets Cloudflare's block first. Whether AI crawlers are welcome is the company's decision, made in the Cloudflare dashboard (AI crawler and managed `robots.txt` settings), not in this repository.
- Google Analytics accounts for about 180 kB of the JavaScript on every page. It was there before the redesign and was not changed.

What changed underneath:

| Measure | Before | After |
| --- | --- | --- |
| Public folder | 63.8 MB | 0.3 MB |
| Transferred to render the homepage on a phone | 6.7 MB (a 3.7 MB hero video among it) | About 0.5 MB |
| CSS loaded on every page | 11,272 lines in 7 files, all on every page | One global stylesheet plus per-component CSS modules, loaded where used |
| Animation libraries | GSAP, ScrollTrigger, Lenis | None. CSS, plus about 5 kB of script for the globe on two pages |
| Fonts | Four families | Two; the display face is a 25 kB subset |
| Article cover images | 0.5 to 2.4 MB PNG each, unoptimized | Served as AVIF or WebP at the size needed, about 40 kB |
| Articles page largest paint, desktop | 2.6 s (content fetched after load) | 0.6 s (server-rendered) |

Photographs: six, served through the image optimizer as AVIF or WebP at the width the layout needs, with a blurred preview shown at once and their dimensions reserved so nothing shifts. The ones at the top of a page are preloaded. The first request for each size is generated on the server and then cached for 30 days.

Animated figures: SVG and CSS (which the browser runs off the main thread), except the globe. The globe and the industry ring were each measured at 60 frames per second with no long tasks, at desktop and phone sizes, in headless Chromium. The globe stops drawing when it is off screen.

## 6. Responsive

Every route was loaded at 320, 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px. None overflows horizontally. On a phone the homepage headline stays at least 36 px, buttons and header controls are at least 44 px, and each figure switches to a composition drawn for a narrow screen.

The homepage on a phone is about 15,800 px tall. It was about 19,900 px before two long comparisons were turned into swipeable rails; the previous site's homepage was 10,969 px. It is longer than before because it carries more real content.

One bug was found and fixed during this testing: the swipe rails widened the page, because visually hidden labels inside the cards escaped the scroller. The rails are now the containing block for those labels.

## 7. SEO

- The sitemap lists only URLs that exist. Before, 19 of its URLs returned 404.
- Mis-prefixed and retired URLs redirect permanently (for example `/services/talent` to `/solutions/talent`). `/life-at-techsara` is a real page again, not a redirect.
- Every page has one `h1`, a unique title and description, and a canonical URL on the production host.
- Structured data parses on every page. Price range, opening hours and review markup, none of which could be supported, were removed. The "how to" data for the delivery method now sits on the AI Services page, where those steps are shown.
- Titles, descriptions, structured data and `llms.txt` lead with recruiting and staffing.
- No internal link on any page is broken.
- Lighthouse SEO is 100 on every page measured.

Not changed: the development site is indexable. Its canonical URLs point at production, which limits the harm; blocking it is a deployment decision for the company.

Not in the repository: Cloudflare adds its own block to the top of `robots.txt` on the whole domain, which blocks AI crawlers and contains a directive Lighthouse does not recognise. See section 5.

## 8. Forms and integrations

| Flow | Tested | Result |
| --- | --- | --- |
| Contact form (page, homepage and dialog) | Validation, payload, confirmation, failure message | Pass |
| Consultation booking | Picking a time, missing-detail prompts, payload, confirmation, failure message | Pass |
| Job application | Validation before anything is sent | Pass |
| Spam trap on the booking and contact endpoints | A request that fills the hidden field is refused | Pass |
| Rate limit | 6 requests per address per 10 minutes, per endpoint | Implemented; not load-tested |

The code review found that the hidden spam-trap field was named `website`, which a browser's form-fill or a password manager can complete for a genuine visitor, who would then be refused. It was renamed to a meaningless name with a label that says to leave it empty, in both forms and on the server.

Live integrations (Zoom and calendar booking, mail sending, Salesforce roles and applications, address lookup) are unchanged by the redesign and were not exercised against their real backends from these tests.

## 9. Security checks

- `.gitignore` covers `*.pem`, `*.key`, `.env` and `.env.*` (with `.env.example` allowed). The private key file and the local environment file are ignored and were never staged.
- The key file was never opened, read or copied. Deployment uses the existing GitHub Actions workflow and its stored secrets; no deployment credential was changed.
- No `.env` file is tracked except `backend/.env.example`.
- The two values the dev workflow now exports are addresses, not secrets: the public origin articles are read from, and the host covers may be optimized from.
- The image optimizer only fetches from that one host and only under `/images/`; other hosts and paths are refused (checked: 400).
- Article HTML from the content store is sanitized on the server before it is rendered.
- Production source maps are off.
- Production (`main`, `deploy.yml`) was not touched.

## 10. Motion checks

Covered by `motion.spec.ts` and `figures.spec.ts`: reveals always finish; nothing is hidden when the script has not run; a page eases in after navigation but not on first load, and the wrapper carries no leftover transform; the globe keeps turning until paused and holds still under reduced motion; the hero entrance leaves every word of the headline in place.

One measurement shaped the design. A browser counts an element as painted only once it is visible, so when the hero's lead paragraph and photograph faded in from transparent, the measured loading time on a phone was one to three seconds later than what a visitor saw, and mobile performance scores were 83 to 94. The headline, lead paragraph and hero image now slide into place fully visible instead; only the smaller pieces fade. The desktop homepage scores 100 and the mobile scores are the ones in section 5.

## 11. Dev deployment verification

Deployed only to the development environment, by pushing `dev`, which runs the existing GitHub Actions workflow "Deploy to Dev (EC2)". No SSH session was opened from the workstation and the private key file was not opened or used; the workflow uses its own stored secrets, which were not changed.

| | |
| --- | --- |
| URL | https://dev.techsarasolutions.com |
| Branch | `dev` |
| Commit verified live | `d4a583c` |
| Workflow runs | 46196989130 for `1b7f96f` and 46198476006 for `d4a583c`, both completed with success |
| Production | Not deployed. `main` is still at `2fdb843` and `deploy.yml` is unchanged |

Checked on the live site after the second run:

- **The whole test suite, against the live site**: 181 passed, 10 skipped, 0 failed. That covers every public page, navigation on desktop and phone, the mobile menu, the staffing and service pages, About, Careers, Life at Techsara, articles with data, the contact form and the booking flow (with submissions intercepted in the browser), the accessibility checks on every route, and console and network errors.
- **Every address** returned 200 after the first run: 19 pages plus `/sitemap.xml`, `/robots.txt` and `/llms.txt`. An unknown address returns 404, and `/services/talent` redirects permanently to `/solutions/talent`.
- **Screenshots** of 20 routes at four screen sizes were captured from the live site with no console error, no failed request and no horizontal overflow on any of them.
- **Articles and blog** show 9 and 9 items, read from production's public feed.
- **Photographs** are served as AVIF through the image optimizer; a request naming another host is refused with 400.
- **Transport and headers**: HTTPS with HSTS, `X-Content-Type-Options` and `X-Frame-Options`. No source map is served. No Salesforce client code or credential name is present in the JavaScript sent to the browser.
- **Fonts**: the server build preloads the font files.
- **Lighthouse against the live site** is in the QA report, section 5.

The commit that adds this report changes documentation and one helper script only, and deploys the same site again.

## 12. Known issues and limitations

1. The pause control for looping figures is hidden from pointer users (section 4).
2. No manual screen-reader pass was done.
3. Mobile performance is strong but below the desktop scores on pages that open with a photograph or the booking widget.
4. Six benefit themes on Careers, and the eleven illustrative points on the International globe, need the company to confirm or correct them (`docs/content-trust-audit.md`, sections 5 and 11).
5. The six photographs are stock. They are not Techsara staff or offices.
6. The development site reads articles from production's public feed, read-only, because it holds no credentials for the content store. The article editor in the admin area therefore cannot save on the development site.
7. Open roles on the development site come from the Salesforce sandbox and include placeholder records.
8. The privacy policy and EULA cover only the QuickBooks-Salesforce app; the website has no privacy notice of its own, and Google Analytics loads without a consent prompt. Neither was changed.
9. Several published articles and blog posts contain claims that could not be verified. They live in the content store, outside the repository, and were not edited.
10. The code review covered the API routes, the spam guard, the contact form, the sitemap, robots, structured data and the article and job pages. The remaining new components were not independently reviewed, though they are covered by the test suite.
11. Cloudflare's managed `robots.txt` block tells AI crawlers to stay out, on dev and production, and contradicts the site's own rules. It also costs 8 points on Lighthouse's SEO score for the live site. A Cloudflare setting, not code.
12. On a first visit over a slow connection the heading typeface may not arrive in time for the first paint; headings then show in the fallback serif for that page view and in Newsreader from the next. That is the price of headlines never jumping.
13. A production build made on Windows does not emit the font preload tags; the Linux build on the server does. Local screenshots can therefore show the fallback heading font where the live site shows Newsreader.

## 13. How to reproduce

From `frontend/`:

```
npm install
npm run typecheck
npm run lint
npm run format:check
npm run build
npm run test:e2e
node scripts/lighthouse-audit.mjs http://localhost:3100 <folder> --form=desktop
node scripts/lighthouse-audit.mjs http://localhost:3100 <folder> --form=mobile
node scripts/capture-screenshots.mjs http://localhost:3100 <folder>
```

`npm run test:e2e` starts the built site on port 3100 by itself. To test a deployed environment instead: `BASE_URL=https://dev.techsarasolutions.com npm run test:e2e`.

To see articles locally without content-store credentials, build and start with `INSIGHTS_FALLBACK_ORIGIN=https://www.techsarasolutions.com` and `INSIGHTS_IMAGE_HOSTS=techsara-website-content.s3.us-east-1.amazonaws.com`.

Screenshots and raw Lighthouse reports are kept locally under `docs/redesign-screenshots/` and are not committed, because of their size:

| What | Folder |
| --- | --- |
| Before: 16 routes at four sizes, with the console and network audit | `docs/redesign-screenshots/baseline/` |
| After, from the live dev site: 20 routes at four sizes (desktop 1440, tablet 1024, phone 390, small phone 360), the open mobile menu, and `audit.json` | `docs/redesign-screenshots/final-dev/` |
| Lighthouse reports, local build, 15 pages, desktop and mobile | `docs/redesign-screenshots/final/lighthouse-v2/` |
| Lighthouse reports, live dev site, 7 pages, desktop and mobile | `docs/redesign-screenshots/final/lighthouse-dev/` |

In the live capture, every page loaded with no console error, no failed request and no horizontal overflow; the only flagged entries are the deliberate 404 page.
