# Website redesign: baseline audit

Date: 2026-11-28. This records the state of the Techsara website **before** the redesign, at commit `9610de7` on the `dev` branch, as measured on a local production build and on `https://dev.techsarasolutions.com`.

It is the "before" picture. What changed is in `docs/website-redesign-final-report.md`.

## 1. Stack and architecture

| Area | What was there |
| --- | --- |
| Framework | Next.js 14.2.35, App Router. One leftover `pages/_document.tsx`. React 18.3.1. |
| Language | TypeScript 5, strict mode |
| Styling | Plain global CSS, no Tailwind or CSS Modules. 11,272 lines in 7 files, all loaded on every page: `styles.css` (7,306), `jobsearch.css` (1,151), `book.css` (735), `blog.css` (704), `careers.css` (543), `service.css` (457), `showcase.css` (376). Several overlapping colour palettes defined in the same file. |
| Fonts | Four families through `next/font`: Inter, Instrument Sans, JetBrains Mono, Plus Jakarta Sans |
| Icons | Inline SVG copied per use, and emoji as icons on the careers pages and in the job application form |
| Images | Raw `<img>` elements, with a build step rewriting PNG and JPEG references to WebP |
| Animation | GSAP, ScrollTrigger and Lenis (which takes over scrolling), plus a hand-written `app.js`. A splash overlay covered each page while it loaded. |
| Page rendering | The homepage, services index, careers, culture page, job search frame, booking page, privacy policy, EULA and a print view were **hand-written HTML files** in `/content`, injected with `dangerouslySetInnerHTML`. |
| Navigation | The header and footer existed in **15 copies**: five React components and ten HTML files. A script patched the "current page" highlight onto whichever copy rendered. |
| Tests | None |
| Linting | A `lint` script existed, but ESLint was not installed or configured, so it could not run |
| Formatting | No formatter configured |

### Integrations (all preserved by the redesign)

| Feature | How it works |
| --- | --- |
| Consultation booking | `/api/book-consultation` forwards to an AWS API Gateway and Lambda, which creates a Zoom meeting and a Google Calendar event. The calendar, time-zone logic and validation live in `public/legacy/book.js`. |
| Contact form | `/api/contact-message` forwards to a Lambda that sends the message by Gmail API |
| Open roles | Read live from Salesforce through an Apex REST API (`lib/salesforce.ts`). The development environment points at a Salesforce sandbox. |
| Job applications | `/api/apply` writes to Salesforce, with a resume upload |
| Address autocomplete | AWS Location Service, through `/api/places/*` |
| Articles, blog posts, sections | Written in an admin editor at `/auth`, stored in S3, served through `/api/articles`, `/api/blogs`, `/api/sections` |
| Admin sign-in | JWT cookie, checked in `middleware.ts` |
| Analytics | Google Analytics 4, loaded when `NEXT_PUBLIC_GA_ID` is set. No consent prompt. |

### Deployment

| Environment | Branch | Mechanism |
| --- | --- | --- |
| Production (`www.techsarasolutions.com`) | `main` | GitHub Actions `deploy.yml`: SSH to EC2, pull, `npm install`, `npm run build`, restart under PM2, reload Nginx |
| Development (`dev.techsarasolutions.com`) | `dev` | GitHub Actions `deploy-dev.yml`: the same steps on a separate EC2 instance, served through a Cloudflare Tunnel |

No Docker. Nginx configuration exists for production only.

## 2. Information architecture before the redesign

| Route | What it was | Status on dev |
| --- | --- | --- |
| `/` | Homepage from `content/index.html` | 200 |
| `/services` | Services overview from `content/services.html` | 200 |
| `/services/[slug]` | 15 AI service pages from `content/service-data.js` | 200 |
| `/solutions`, `/solutions/[slug]` | Four engagement models, as large client components | 200 |
| `/about` | Company and founders | 200 |
| `/articles`, `/articles/[slug]` | Articles, loaded in the browser from the API | 200, but empty on dev |
| `/blogs`, `/blogs/[slug]` | Blog, deliberately not linked from the navigation | 200 |
| `/careers` | Careers from `content/careers.html` | 200 |
| `/life-at-techsara` | Culture page from HTML | 200 |
| `/jobsearch`, `/jobsearch/[id]` | Open roles and role detail | 200 |
| `/contact` | Contact page | 200 |
| `/book` | Booking page | 200 |
| `/privacy-policy`, `/eula` | Legal text for the QuickBooks-Salesforce app | 200 |
| `/print` | Print view of the homepage, not indexed | 200 |
| `/auth/*` | Admin area | 200 |

## 3. What worked

- The booking flow: careful time-zone handling, inline validation, and a real backend.
- Service pages were rendered on the server.
- The About page named real founders and told a plausible story.
- Structured data, a sitemap, `robots.txt` and `llms.txt` were all present.
- Lighthouse scores were already good on most pages (section 8).
- No horizontal overflow at any of the four widths captured.

## 4. Visual weaknesses

- **It looked like a template.** Dark navy with violet-to-blue gradients, glowing blobs, glass panels, rounded cards everywhere, and a stock video of people in front of floating "AI" graphics.
- **No single visual system.** The careers pages used different colours, type and components from the rest of the site, as if from another project.
- **Four typefaces**, none of them related to the serif wordmark in the logo.
- **Emoji as service and benefit icons** (💰, 🎓, 🌈, 📄, ⚠️).
- **Identical cards** for every kind of content: services, industries, benefits, steps.
- **Two marquees** scrolling continuously: client logos and testimonials. Neither could be paused.
- **A splash screen** over every page load, and smooth-scroll hijacking through Lenis.
- **Counters that started at zero** and animated up, so the server-rendered HTML and anyone reading before the animation saw "0".

## 5. Content and credibility issues

Covered in full in `docs/content-trust-audit.md`. In short: 250 stock logos presented as clients, 18 testimonials and success stories that could not be verified, about 16 company statistics with no source, 45 unsupported performance figures across the service pages, certification-style claims, named "experts" with no evidence they exist, and copy that appears to have been adapted from another staffing firm.

## 6. Accessibility problems

| Problem | Where |
| --- | --- |
| Colour contrast failures | 6 of 7 pages tested with Lighthouse |
| Heading levels out of order | 6 of 7 pages |
| A contact dialog that opened by itself after 30 seconds on the site | Every page |
| Dialogs did not keep keyboard focus inside them or return focus on close | Contact dialog, job application dialog |
| Mobile menu did not stop keyboard focus reaching the page behind it | Every page |
| The "Services" and "Solutions" menus were plain links with a panel revealed by CSS: no button, no expanded state exposed, no Escape key | Header |
| No skip link | Every page |
| Two continuously scrolling marquees with no way to pause them | Homepage |
| Emoji used as meaningful icons with no text alternative | Careers, application form |
| Calendar days in the booking widget had no accessible names beyond a number, and selection was not announced | Booking |
| Articles and blog content were not in the server HTML, so they were absent for anyone without scripts | Articles, blog |
| Empty and "not found" states styled inline, with generic links such as "Read More" | Articles |

Lighthouse accessibility: 94 to 95 on six pages, 100 on the booking page.

## 7. Mobile and tablet problems

- The hero video loaded on phones as well, at 3.7 MB transferred.
- The mobile menu was a class toggle on the header: it did not lock scrolling or isolate the page behind it.
- The careers pages did not share the rest of the site's components, so their mobile layout behaved differently from every other page.

No horizontal overflow was found at 1440, 1024, 390 or 360 pixels. Layout at other widths was not measured before the redesign.

## 8. Performance

Measured with Lighthouse 12 against a local production build.

Desktop:

| Route | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 100 | 95 | 100 | 92 | 0.6 s | 0.001 | 0 ms |
| `/about` | 100 | 94 | 100 | 100 | 0.7 s | 0 | 0 ms |
| `/careers` | 100 | 94 | 100 | 100 | 0.8 s | 0.001 | 0 ms |
| `/articles` | 86 | 94 | 96 | 100 | 2.6 s | 0 | 0 ms |
| `/services/generative-ai` | 100 | 94 | 100 | 100 | 0.7 s | 0.01 | 0 ms |
| `/solutions/talent` | 87 | 94 | 100 | 100 | 2.4 s | 0.001 | 0 ms |
| `/book` | 100 | 100 | 100 | 100 | 0.7 s | 0.001 | 30 ms |

Mobile (first run, 2026-11-28):

| Route | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 95 | 95 | 100 | 92 | 2.6 s | 0.045 | 50 ms |
| `/services/generative-ai` | 90 | 94 | 100 | 100 | 3.4 s | 0 | 30 ms |
| `/careers` | 91 | 94 | 100 | 100 | 3.3 s | 0 | 60 ms |

Mobile scores on this machine vary a good deal between runs. The old site was rebuilt from Git and measured twice more on 2026-11-29 for a like-for-like comparison with the new one: the homepage scored 91 and 80, the service page 90 and 76, and careers 68 and 73.

Performance issues, regardless of score:

- **63.8 MB in the public folder**, including a 46 MB video that nothing referenced, a 4.5 MB hero video that was preloaded on the homepage, a 2.1 MB PNG, and the 2.8 MB logo pack.
- **6.7 MB transferred** to render the homepage on a phone.
- **11,272 lines of CSS on every page**, flagged by Lighthouse as render-blocking and mostly unused per page.
- GSAP, ScrollTrigger and Lenis loaded on the homepage and services page.
- Articles and blog pages fetched their content after load, so the largest element painted late (2.6 s on desktop).

## 9. SEO issues

- **The sitemap listed URLs that return 404.** Engagement models were listed as `/services/talent` and so on, and AI services as `/solutions/generative-ai` and so on: each group under the other's prefix. 19 of the sitemap's URLs were wrong.
- **`llms.txt` had the same wrong URLs**, plus links to six blog posts that return 404, plus a phone number different from the rest of the site.
- **Published articles link to those wrong URLs** in their body text, so readers hit 404 pages.
- **Articles were invisible to crawlers** that do not run scripts, and an unknown article address returned HTTP 200 with "Article not found".
- The services index had a visually hidden `h1` and several pages had heading levels out of order.
- Structured data sent a price range and opening hours that nothing supports.
- The homepage SEO score was 92 because of link text such as "Learn More".
- The development site is indexable and is a duplicate of production. Canonical URLs point at production, which limits the harm. This was not changed; see the final report.

## 10. Errors observed

| Where | Error |
| --- | --- |
| `/articles` on local and dev | Two failed requests: `GET /api/articles` and `GET /api/sections`, both 500. The development environment has no credentials for the S3 content store. |
| Anywhere else | No console errors and no failed requests |

## 11. Screenshots and raw data

Kept locally and not committed, because of size (see `.gitignore`):

| What | Location |
| --- | --- |
| Baseline screenshots, 16 routes at four sizes plus the open mobile menu | `docs/redesign-screenshots/baseline/{desktop,tablet,mobile,mobile-small}/` |
| Console, network and overflow audit for each capture | `docs/redesign-screenshots/baseline/audit.json` |
| Lighthouse reports | `docs/redesign-screenshots/baseline/lighthouse/` and `lighthouse-mobile-home/` |

Sizes: desktop 1440×900, tablet 1024×768, mobile 390×844, small mobile 360×800.

To reproduce: check out `9610de7`, run `npm run build && npx next start -p 3100` in `frontend/`, then `node scripts/capture-screenshots.mjs http://localhost:3100 <folder>` from the current branch.
