# Website redesign: final report

Date: 2026-11-29. Branch `dev`, development environment only. Production was not touched.

Companion documents: the state before the work (`website-redesign-baseline.md`), what was removed and why (`content-trust-audit.md`), the design rules (`techsara-web-brand-system.md`), media sources and licences (`external-media-sources.md`) and the test results (`website-redesign-qa-report.md`).

## 1. Summary

The Techsara website was rebuilt from the ground up on the `dev` branch: one design system, one header and footer, server-rendered pages, and content that says only what the company can stand behind.

The work then changed direction three times at the company's request, all on 2026-11-29, and the site reflects the final position:

1. **Recruiting first.** Techsara is a recruiting and staffing firm with an AI and technology practice. The homepage, navigation, About page and metadata lead with staffing.
2. **The company's own headline is back**: "Empowering business growth through AI, talent and innovation."
3. **The site moves, and has pictures.** Every page opens with an animated figure drawn for it, content animates in as it is scrolled to, and six photographs are used.

Status: **COMPLETE**. Built, tested, deployed to the development site and verified there. What still needs the company's input or decision is listed in sections 14 and 15.

## 2. Design direction

A precision studio for talent and technology: "designed, not decorated".

- **Colour.** Navy `#272a61`, taken from the logo artwork, on deep ink for the opening of each page and warm paper for reading. Periwinkle for structure, amber for what is active. Hairline rules instead of card boxes.
- **Type.** Two families, down from four: Newsreader, a serif that sits with the serif wordmark in the logo, for headings; IBM Plex Sans for text and interface.
- **Figures.** Each page opens with a drawing of its own subject: two lanes converging on the homepage, a radar over candidates for Talent, a team around a roadmap for Team, a project plan for Project, a turning globe for International and About, the system diagram for AI Services, a four-step flow for each of the 15 services, and eight sectors in orbit for Industries.
- **Motion.** Entrances on every hero, reveals and drawn lines further down, page transitions, a reading-progress line, and swipeable rails on phones. It is CSS throughout, apart from about 5 kB of script for the globe. Nothing is needed to read a page, and all of it stops for visitors who ask for reduced motion.
- **Logo.** Exported from the supplied vector artwork without redrawing.
- **Details asked for along the way.** The founders on About are two framed cards on a dark band. The footer opens with one line, set as two, and no buttons. Figures carry no label row and no visible stop button. Photographs carry no credit line.

The full rules are in `techsara-web-brand-system.md`.

## 3. Credibility cleanup

The previous site presented a great deal that could not be supported. All of it is gone:

| Removed | Amount |
| --- | --- |
| Stock software logos shown as clients | 250 |
| Testimonials and "success stories" | 18 |
| Company statistics with no source | About 16 |
| Performance figures on service pages, and mock dashboards | 45, and 4 |
| Certification and partner claims | About 10 |
| Named "experts" and blog authors with no evidence they exist | 5 |
| Benefit, perk and diversity figures | About 30 |
| Structured-data fields nothing supports (price range, opening hours) | 2 |

In their place: what each service and engagement model actually includes, who owns what, how work is judged, and a statement on the homepage that the systems shown are patterns, not client case studies.

Two things were restored in softened form at the company's request and need its confirmation: six benefit themes on Careers, stated generally under a caveat; and unnamed illustrative points on the International page's globe. Both are set out in `content-trust-audit.md`, sections 5 and 11.

Content in the article store that carries unsupported claims could not be changed from the repository and is listed in section 8 of that audit.

## 4. Routes

| Route | Now |
| --- | --- |
| `/` | Hero (company headline, recruiting lead, "Hire talent" and "Find a job"), facts, Who we are, Recruiting and staffing, engagement models, AI capabilities, deployment explorer, typical systems, industries, a band for job seekers, contact form |
| `/solutions` ("Staffing") | Recruiting areas, how a search runs, four engagement models compared |
| `/solutions/talent`, `/team`, `/project`, `/international` | One page per model, each with its own figure |
| `/services` ("AI Services") | The system figure, 15 services in three groups, deployment, delivery method |
| `/services/[slug]` | 15 service pages, each with its flow figure |
| `/industries` | New. Eight sectors: use cases, constraints, related services |
| `/about` | Story, mission, two practices, principles, founders, questions |
| `/careers` | A careers page again: why Techsara, the journey, mission, what we offer, culture. No job list |
| `/life-at-techsara` | Restored: values, inclusion, where we work |
| `/jobsearch`, `/jobsearch/[id]` | Open roles and applications, live from Salesforce |
| `/articles`, `/blogs` and their reading pages | Server-rendered. `/blogs` stays out of the navigation, as before |
| `/contact`, `/book` | Contact form; consultation booking |
| `/privacy-policy`, `/eula` | Unchanged text, new layout |
| `/print` | Removed |
| `/auth/*` | Admin area, unchanged |

Permanent redirects cover the old mis-prefixed URLs (for example `/services/talent` to `/solutions/talent`), `/contact-us` and the retired `/solutions/data-ai`.

Navigation: Staffing, AI Services, Industries, Insights, Company, Careers. The Staffing menu has a column for employers and one for job seekers.

## 5. The "Who we are" section

Added to the homepage after the hero and facts and before the recruiting section, as `TechsaraPositioningSection`.

- **Copy.** The approved text, unchanged: the "Who we are" label, the three-line headline, the body, the mission "Impact Through Employment" under "Our mission", the three themes and both actions.
- **One wording choice.** The supplied body said the teams "work around the clock, giving clients continuous support". Round-the-clock support is not documented, so the approved alternative is used: the teams "collaborate across time zones, helping clients maintain momentum and accelerate delivery".
- **Pathway.** Talent, Technology, Business impact, as a real ordered list whose line draws once when the section is reached.
- **Actions.** "Build your technology team" goes to `/solutions`; "Explore our AI capabilities" goes to `/services`. Both are tested.
- **Photograph.** One stock photograph sits under the pathway.
- **Checks.** Tested for the exact copy, the absence of "24/7" or "around the clock", heading levels, both links, and no horizontal overflow from 320 px.

## 6. How it is built

- **Framework.** Next.js 14 App Router, React 18, TypeScript. Unchanged versions.
- **Structure.** Public pages share one shell (`app/(site)/layout.tsx`): skip link, header, main, footer. Fifteen hand-copied navigation blocks became one.
- **Content.** Typed modules in `frontend/lib/content/` (services, solutions, industries, recruiting, deployment, photographs, service flows). Hand-written HTML files injected into pages are gone, except the booking widget and the two legal texts.
- **Styling.** One global stylesheet of tokens and primitives plus a CSS module per component. No CSS framework.
- **Articles.** Rendered on the server from the content store, refreshed every five minutes. Where an environment has no credentials for the store, it can read another environment's public feed read-only; the dev workflow sets this so articles appear on dev.
- **Forms.** A hidden trap field and a per-address rate limit on the booking and contact endpoints.
- **Removed.** GSAP, ScrollTrigger, Lenis, the splash screen, the self-opening contact dialog, 63 MB of media.

Dependencies added, all for development only (none ships to the browser): `@playwright/test`, `@axe-core/playwright`, `eslint`, `eslint-config-next`, `prettier`, and for generating the globe's land pattern `world-atlas`, `topojson-client` and `d3-geo`. No runtime dependency was added.

## 7. Media

Six licensed stock photographs, two open-licence typefaces, public-domain land outlines for the globe, the logo and the two founder portraits. Sources, licences and the reason the previous site's images were not reused are in `external-media-sources.md`.

## 8. Performance, before and after

Lighthouse, local production build:

| | Before | After |
| --- | --- | --- |
| Desktop performance | 86 to 100 (7 pages) | 100 (15 pages) |
| Desktop accessibility | 94 to 100 | 100 |
| Desktop SEO | 92 to 100 | 100 |
| Mobile performance | 90 to 95 on the first run (3 pages); 68 to 91 when re-measured | 90 to 95 (15 pages) |
| Mobile accessibility | 94 to 95 | 100 |
| Layout shift on a throttled phone | Up to 0.045 | 0 on every page measured |
| Public folder | 63.8 MB | 0.3 MB |

Mobile scores vary by several points between runs on the test machine, for the old site and the new one alike. Full tables are in the QA report.

Measured against the live dev site over a real connection (7 pages): desktop performance 89 to 96, mobile 73 to 93, accessibility and best practices 100. SEO reads 92 there because Cloudflare adds a line to `robots.txt` that Lighthouse does not recognise; see limitation 14.

## 9. Accessibility

No violations found by axe-core against WCAG 2.2 A and AA on any public route or interactive state. Lighthouse accessibility 100 throughout. Skip link, keyboard-operable menus, focus-managed dialogs, inert page behind the mobile menu, headings in order, text alternatives on every figure, reduced motion honoured, content readable without JavaScript.

One deliberate trade-off, made at the company's request: the pause control for looping figures is not shown to pointer users. It appears on keyboard focus and is announced to screen readers. A visible control would be the stronger answer to WCAG 2.2.2. A manual screen-reader pass was not done. Both are recorded in the QA report.

## 10. Testing

191 tests: 181 passed, 10 skipped by design, 0 failed. The result is the same against the local production build and against the live dev site. Type check, lint and formatting are clean and the production build succeeds. The code review workflow was run; it found that the spam-trap field's name could be completed by a browser's form-fill, locking out genuine visitors, and that an article word count was miscounted. Both were fixed. Details are in the QA report.

## 11. Git

Six commits on `dev` on top of `9610de7`, pushed without force. A seventh adds this report and the QA report.

| Commit | What |
| --- | --- |
| `6f2bf4f` | Tooling: lint, format, type-check, test runner, ignore rules |
| `16a9451` | The site rebuild |
| `1350d3b` | The test suites |
| `11a0e6b` | Dev deployment: read articles from the public feed |
| `1b7f96f` | Baseline, content audit, brand system, media sources |
| `d4a583c` | About: the founders section |

Across those six: 830 files changed. 172 added, 635 deleted (the legacy pages, stylesheets and 63 MB of media), 21 modified, 2 renamed.

Not committed, on purpose: the private key file and local environment files (ignored), the logo source PDF (left untracked), screenshots and raw Lighthouse reports (ignored, kept locally under `docs/redesign-screenshots/`).

## 12. Deployment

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

## 13. Rollback

The commit before this work is `9610de7` on `dev`.

To return the development site to it without rewriting history:

```
git checkout dev
git revert --no-commit 9610de7..HEAD
git commit -m "Revert website redesign"
git push origin dev
```

The push starts the dev deployment workflow, which rebuilds and restarts the site at the reverted state. To undo only part of the work, revert the individual commits listed in section 11 instead. Nothing here affects production, which deploys only from `main`.

## 14. Known limitations

1. Six benefit themes on Careers need confirming, health coverage above all.
2. The eleven unnamed points on the International globe are illustrative. Supply the real countries, or ask for them to be removed.
3. The photographs are stock, not Techsara people or places.
4. The pause control for looping figures is hidden from pointer users, at the company's request.
5. No manual screen-reader test was done.
6. The dev site reads articles from production's public feed; the article editor cannot save on dev.
7. Open roles on dev are Salesforce sandbox test records.
8. The website has no privacy notice of its own, and Google Analytics loads without a consent prompt. Not changed.
9. Published articles and posts with unverifiable claims are in the content store and were not edited.
10. The dev site is indexable by search engines. Canonical URLs point at production.
11. The phone number in the old `llms.txt` differed from the rest of the site; the site-wide number, (323) 486-6123, is now used everywhere. Confirm it is the right one.
12. Tool lists on service pages and the statements about who joins a consultation call describe a normal engagement; the company should read them once.
13. The 15 AI service pages share one figure design, each with its own steps. The four staffing pages each have a design of their own.
14. **Cloudflare is telling AI crawlers to stay away, on production as well as dev.** It prepends a block to `robots.txt` that disallows GPTBot, ClaudeBot, Google-Extended and others, above the site's own rules that allow several of them, and beside an `llms.txt` written for them. It also costs 8 points on Lighthouse's SEO score for the live site. This is a setting in the Cloudflare dashboard, not in the code, and was not changed.
15. On a first visit over a slow connection, headings can show in the fallback serif for that one page view. The heading typeface is loaded so that it can never re-wrap a headline after the page has appeared.
16. Live mobile performance depends on the connection and the server. The dev server is a 1 GB instance behind a tunnel; Google Analytics adds about 180 kB of script to every page.

## 15. What would make the site stronger

In rough order of value:

1. **Real photography** of Techsara's people and offices, to replace the stock set.
2. **Approved client evidence**: even one named case study with permission, or a logo the company may show.
3. **The actual benefits** by location and employment type, for the Careers page.
4. **Where Techsara recruits from**, for the International page and its globe.
5. **Real employee stories**, with consent, for Careers and Life at Techsara.
6. **A website privacy notice** and a decision on analytics consent.
7. **An editorial pass** over published articles and posts.
8. **A decision on a visible pause control**, if an accessibility audit is planned.
9. **A decision in Cloudflare** on whether AI crawlers may read the site.
