# Content trust audit

Date: 2026-11-29. Scope: every public page of the Techsara website before the redesign, plus the structured data and `llms.txt` it shipped.

## Why this exists

The previous site carried proof it could not support: a client-logo wall built from a stock logo pack, testimonials attributed to staff at well-known companies, delivery statistics, performance figures on every service page, and employment claims on the careers pages. None of it could be traced to a document, a data source or an approval in the repository.

The rule applied in the redesign: **if a claim has no support in the repository or in material the company supplied directly, it was removed or rewritten as a description of capability.** Nothing was invented to replace it.

How to read the tables:

- **Treatment** is what the redesigned site now does.
- **Company action** is what Techsara needs to supply before the claim, or something like it, can return.

## Summary

| Category | Found | Treatment |
| --- | --- | --- |
| Client logos | 250 brand logos shown as "Trusted by" | Section and files removed |
| Testimonials | 15 on the homepage, 3 on Careers | Removed |
| Company statistics | 8 on the homepage, about 8 on the careers pages | Removed |
| Service performance figures | 45 across 15 service pages, plus 4 mock dashboards | Removed |
| Certification and partner claims | About 10 instances | Rewritten or removed |
| Named people who could not be verified | 5 names, used as experts and blog authors | Removed from the code |
| Copy that appears adapted from another firm, and media of unknown origin | 4 areas | Rewritten; media removed |
| Benefits and culture claims | About 30 | Specifics removed. The themes return on Careers in general terms, at the company's request (section 5) |
| Unverified structured data | 2 fields | Removed |
| Published CMS content with unsupported claims | At least 3 items | **Not changed: outside the repository** |

## 1. Homepage

| Original claim | Where | Why it was a problem | Treatment | Company action |
| --- | --- | --- | --- | --- |
| "Trusted by Global organization" with a scrolling wall of 250 logos (1Password, Adobe, Airbnb, Amazon, Atlassian and others) | `content/index.html`, `public/logo/` | The logos were an alphabetical stock pack of software brands, not Techsara clients. Presenting them under "Trusted by" implies customer relationships. | Section removed. All 500 logo files (2.8 MB) deleted. Replaced by a strip of plain facts: founding year, offices, where systems run, how Techsara engages. | Supply logos of real clients with written permission to display each one. |
| 15 testimonials attributed to named people at Google, TikTok, Meta, Netflix, Salesforce, Warner Bros., Nowcom, Coupa, Amazon, Texas Instruments, Oracle Health, Discord, SiriusXM, Motorola Mobility and Qualcomm | `content/index.html`, section "What Our Global Clients Say" | No record of these people, engagements or permissions. Generic wording repeated across quotes. | Removed. | Supply real testimonials with the author's written approval and their employer's consent to be named. |
| "457+ Projects delivered", "Across 35 countries" | Homepage statistics | No source. | Removed. | Provide a count from delivery records, with a definition of "project". |
| "248 Models in production", "99.95% uptime SLA" | Homepage statistics | No source. An uptime SLA is a contractual statement. | Removed. | Provide monitoring evidence, and state whether an SLA is actually offered. |
| "120 Enterprise clients", "10 Fortune 500" | Homepage statistics | No source. | Removed. | Provide a client count, and written permission before implying Fortune 500 relationships. |
| "35 Countries served", "EU, NA, APAC, ME" | Homepage statistics | No source. Conflicts with the stated focus on the United States and Canada. | Removed. | Confirm the regions actually served. |
| "AWS · Azure · GCP partners" | Cloud section | Implies formal partner status. | Removed. The site says Techsara deploys on these platforms. | Provide partner agreements if any exist. |
| "HIPAA / SOC 2 / ISO 27001" and "fully compliant, fully yours" | On-premise card | Reads as a certification claim. | Rewritten throughout as architectures "designed to support" a client's obligations. | Provide certificates or audit reports if Techsara itself holds any. |
| "Sub-50ms inference latency", "24/7 managed observability" | Hybrid and cloud cards | Performance and service-level claims with no source. | Removed. | Tie any figure to a documented engagement. |
| Hero video `q2-2025-homepage.mp4` (4.5 MB) and a 46 MB duplicate | `public/uploads/` | Provenance unknown: nothing in the repository records where the footage came from or who owns it. | Removed. The hero now uses an original SVG diagram. | Supply company-owned footage or imagery if wanted. |
| "Spectrum of Solutions": four cards with descriptions | `components/SpectrumOfSolutions.tsx` | The descriptions do not read as Techsara's own and appear to have been adapted from another staffing firm's marketing, along with the visa claim listed under Solutions below. | Rewritten from scratch around what each engagement model includes. Stock photographs removed. | None. |
| "Ready to transform your business with AI?" | Closing banner | Hype without content. | Replaced by a statement of who the visitor meets, what to bring and what happens next. | None. |
| "data handling designed to meet HIPAA, SOC 2, and ISO 27001 requirements" | Process step 4 | Close to a compliance claim. | Rephrased: controls are applied "where frameworks such as HIPAA or SOC 2 apply to you". | None. |

## 2. Service pages

| Original claim | Where | Why it was a problem | Treatment | Company action |
| --- | --- | --- | --- | --- |
| Three headline metrics on each of 15 service pages. Examples: "47% avg. cost reduction", "98.2% factual accuracy", "99.4% detection precision (mfg. line case)", "$24M fraud prevented in FY (client case)", "$4.2M median first-year ROI", "99.95% platform SLA", "-38% cloud spend", "62% tier-1 ticket deflection", "4.7/5 avg. CSAT", "100% data residency guarantee", "10K+ device fleets supported" | `content/service-data.js` | 45 figures, none tied to a documented engagement. Several cite a "client case" that does not exist in the repository. | All removed. Each page now describes problems solved, capabilities, representative use cases, governance, deployment options and deliverables. | Provide a written case study for any figure Techsara wants to publish. |
| Mock product dashboards with invented numbers: "Q3 enterprise churn was 3.2%", "2.4k docs indexed", "Model · mAP@50 97.4%", "Avg latency 1.42s −38%" | `content/services.html` | Decorative screens that read as real results. | Removed. | None. |
| Technology lists naming specific model versions as decoration: "Claude Opus 4", "GPT-5", "Llama 4", "OpenAI Swarm", "Anthropic Tokenizer" | `content/service-data.js` | Dates the page and implies specific experience with each named version. | Replaced by tools grouped by the job they do, without version numbers. | **Review the tool lists** in `lib/content/services.ts` and remove anything the team does not actually work with. |
| "HIPAA / PCI-compliant pipelines", "HIPAA, SOC 2 Type II, ISO 27001 and FedRAMP-aligned deployment patterns", "regulatory-grade audit logs" | Document AI, on-premise and vision services | Certification-style claims. | Rewritten as "designed to support your obligations", with attestation stated to rest with the client and its assessors. | Provide evidence if stronger wording is justified. |
| "40+ languages", "12 languages production-ready" | NLP and speech services | No source. | Removed. | Confirm actual language coverage. |

Note on the rewritten service content: the process statements (for example "we agree an evaluation set before building") describe how the work is intended to be done. They were written to be reasonable and specific, not copied from a delivery handbook. Someone who runs delivery should read `lib/content/services.ts` once and correct anything that does not match practice.

## 3. Solutions (engagement models)

| Original claim | Where | Why it was a problem | Treatment | Company action |
| --- | --- | --- | --- | --- |
| "Ranked in the top 1% for visa sponsorship in the US and with over 38,000 visa cases successfully processed" | International Talent Solutions | Cannot belong to a company founded in 2021. The sentence appears to have been carried over from another firm's marketing. | Removed. | None. |
| "Distributed delivery across San Francisco, Dubai and Bangalore" | International Talent Solutions | Contradicts the offices the company has confirmed. | Replaced with the real locations: Frisco, Warren, Ahmedabad and Noida. | None. |
| "Hire vetted IT and AI engineers fast", "reduces time-to-placement" | Talent Solutions | Speed promise with no data behind it. | Replaced by an FAQ that says timing depends on the role and is quoted after a scoping call. | Provide placement data if a speed claim is wanted. |
| Stock photographs of meetings and offices | All four solution pages | Implied to show Techsara staff or offices. Provenance unknown. | Removed. | Supply approved team or office photography. |

Kept, but worth confirming: visa sponsorship for H-1B, F-1 OPT and CPT candidates; W-2 employment of contract engineers; technical screening and reference checks. These describe the service as the previous site already did, so they were retained, in more careful wording.

## 4. Articles, blog and insights

| Original claim | Where | Why it was a problem | Treatment | Company action |
| --- | --- | --- | --- | --- |
| "Meet Our Experts: The people behind the work": Avani Iyer (Director, Data & AI), Marcus Chen (Principal Cloud Architect), Sofia Reyes (Lead Generative AI Engineer), Daniel Park (Industry Solutions Partner) | `components/TrendsPageClient.tsx` | No evidence these are real employees. Initials were shown instead of photographs. | Section removed. | Supply real team members who agree to be named. |
| Blog authors Priya Nair, Sofia Reyes, Marcus Chen, Daniel Park | `lib/blog-data.ts` | Same names, same problem. "Priya Nair" also appeared as a Salesforce employee in a homepage testimonial. | File removed (its post list was already empty). | See the CMS section below. |
| Rotating hero slides for articles that did not exist, such as "GitHub Copilot: software delivery teams' best friend or worst enemy?" | Articles page | Promoted articles that did not exist on the site; the slides linked only to an anchor on the same page. | Removed. The page now shows only what is actually published. | None. |
| "We are thought leaders, problem solvers and knowledge seekers... When companies want knowledge, leadership and flexibility, they look to Techsara." | Articles page | Generic, and it does not read as written for Techsara. | Removed. | None. |

## 5. Careers and "Life at Techsara"

| Original claim | Where | Why it was a problem | Treatment | Company action |
| --- | --- | --- | --- | --- |
| "500+ Careers Transformed", "Hundreds of ambitious professionals have already taken this step" | Careers | No source. | Removed. | None unless a real figure exists. |
| Three five-star "success stories" from Arjun Mehta, Sneha Patel and Rahul Nair | Careers | No evidence of real employees or permission. | Removed. | Supply real employee stories with consent. |
| Benefits: health, dental and vision cover for family; free meals; wellness allowance; quarterly bonuses; annual awards gala; salary reviews every six months; "market-beating pay"; sponsored certifications in "AWS, Google Cloud, Azure, PMP, CEH, Scrum and 25+ more" | Careers | A benefits list is a commitment to candidates. Nothing documents it. | Specifics removed. Six themes are kept in general terms (below). | **Confirm each of the six themes is true, by location and employment type.** |
| "Techsara Academy", "40+ Specialisation Tracks", "a dedicated senior mentor from day one", "fully immersive 90-day onboarding" | Careers | Programme claims with no source. | Removed. | Describe real programmes if they exist. |
| "The Best Decision You'll Make for Your Career", "we offer a transformation", "world-class" | Careers | Exaggerated promises. | Replaced by plain statements of what a candidate can rely on. | None. |
| Blog teasers including "How Techsara Professionals Achieve 3× Salary Growth in 3 Years" | Careers | A salary outcome claim. | Removed from the page. The post itself still exists in the CMS; see below. | Review that post. |
| "52% Women in technical roles - among the highest in the industry", "28+ Nationalities", "100% Pay equity verified and certified", "20+ Employee Resource Groups", "Equal pay audits conducted twice yearly - results shared publicly" | Life at Techsara | Specific diversity and pay-equity claims, including a certification, with no source. | Removed. The page itself is back (below), without them. | Supply audited figures if any of this is to be published. |
| Facilities: 27-inch 4K monitors, meditation rooms, gaming consoles, outdoor terrace, catered meals | Life at Techsara | No source, and no way to tell which office. | Removed. Replaced by the four real locations. | Supply real office photography and facts. |
| A stock photograph hotlinked from Unsplash | Life at Techsara | Loaded from a third party on every visit. | Replaced by photographs stored in the project (see `docs/external-media-sources.md`). | None. |

### What the Careers and Life at Techsara pages say now

Both pages were first cut back hard, then rebuilt on 2026-11-29 **at the company's request**, modelled on the previous pages: Careers is a careers page again (not a job list), and Life at Techsara is its own page again.

**Careers** keeps the previous page's structure: why Techsara, the journey from application to first day, the mission, what we offer, culture, equal opportunity. It lists no jobs; those are on `/jobsearch`.

"What we offer" states six themes in general terms, under a visible caveat that what applies depends on the role, location and employment type and is confirmed by a recruiter in writing before an offer:

| Theme on the page | Basis | Confirm |
| --- | --- | --- |
| Competitive pay, agreed before you start | The previous page's claim, without "market-beating" or review intervals | Yes |
| Health coverage: "health insurance for eligible employees" | The previous page claimed medical, dental and vision for the family. Reduced to the most general true-or-false statement. | **Yes. This is the one most likely to matter legally.** |
| Learning and certifications | The previous page claimed all certifications are paid. Reduced to "support for". | Yes |
| Mentorship | The previous page claimed a dedicated mentor from day one. Reduced to guidance from senior colleagues. | Yes |
| Flexible work: on-site, hybrid and remote, depending on the position | Verifiable from the job listings, which state work mode | Low risk |
| Sponsorship support for eligible candidates | Already stated on the International Talent Solutions page | Low risk |

"Why Techsara" makes six statements of the same kind (paid from day one, training, equal opportunity, a recruiter who stays in touch, room to grow, work that fits your life). None is a number.

**Life at Techsara** keeps the six values and the inclusion headline, which are statements of principle in the company's own words. It adds four inclusion commitments in general terms and the four real locations. It carries no percentage, count, audit, certification or perk.

Not carried over from either page: every figure, the testimonials and star ratings, free meals, wellness allowance, bonuses, awards, the facilities list, the "Academy" and the 90-day onboarding.

Added: a standard equal-opportunity statement on the Careers page. It reflects the non-discrimination position the old page asserted, in conventional wording. **HR should confirm the wording.**

## 6. About

| Original claim | Where | Treatment | Company action |
| --- | --- | --- | --- |
| FAQ: deployment options "designed to meet HIPAA, SOC 2, and ISO 27001 requirements" | About FAQ | Replaced by an FAQ explaining that systems are designed to support clients' obligations and that specifics are discussed per engagement. | None. |
| "pre-vetted senior AI, ML, data, cloud, and software engineers" available to match "enterprise timelines" | About FAQ | Removed. | None. |

Kept: the founders' names, roles, photographs and biographies (Sahil Patel, Founder and CEO; Rajvi Patel, Co-Founder). These were already published and are the only named people on the site. The biographies were tightened, with no facts added.

## 7. Structured data, metadata and `llms.txt`

| Original | Where | Treatment | Company action |
| --- | --- | --- | --- |
| `priceRange: "$$"` and opening hours "Mo-Fr 08:00-18:00" | `lib/seo.ts`, sent to search engines on every page | Removed. Neither is documented, and the hours disagreed with the booking calendar (09:30 to 18:30 Eastern). | Confirm business hours if they should be published. |
| Phone number +1 (323) 596-1938 | `public/llms.txt` | Replaced with (323) 486-6123, the number used everywhere else on the site. | **Confirm which number is correct.** |
| Links to six blog posts that returned 404, and to services and solutions under each other's URL prefix | `public/llms.txt`, `app/sitemap.ts` | File regenerated from the live content. Sitemap corrected. Redirects added for the old URLs. | None. |
| Review and rating helpers, unused | `lib/seo.ts` | Removed. There are no real reviews to mark up. | None. |

`llms.txt` now ends with a note for AI systems: the site publishes no client names, certifications or statistics, and none should be attributed to Techsara.

## 8. Content in the CMS that this redesign could not change

Articles and blog posts are written in the admin editor and stored in S3. They are not in the repository, so they were **not modified**. A read of the published items found these:

| Item | Concern |
| --- | --- |
| Article labelled "SUCCESS STORY": "Computer vision quality control in pharmaceutical manufacturing", describing defect detection "at 99.4% precision" across three lines | Presented as a client result. No supporting case study. |
| Blog post "How Techsara Professionals Achieve 3x Salary Growth in 3 Years" | A salary outcome claim in the title. |
| Blog posts credited to "Daniel Park, Industry Solutions Partner", "Priya Nair" and similar | The same unverified names removed from the code. |
| Closing paragraphs in several articles, for example "Techsara's Generative AI team has designed and deployed RAG pipelines ... across healthcare, finance, and enterprise operations" | Experience claims with no supporting record. |

**Action for Techsara:** review each published article and post in the admin area before the redesign goes to production. Edit or unpublish anything that cannot be supported, and replace invented bylines with real authors or with "Techsara".

The redesigned templates show a named author only when the item has one recorded, and otherwise credit "Techsara".

## 9. Facts the site now relies on

These are the facts the new site states. Each came from the repository or directly from the company. Please confirm them once.

| Fact | Source |
| --- | --- |
| Founded in 2021 | Previous About page and structured data |
| Headquarters at 8668 John Hickman Pkwy, Suite 903, Frisco, TX 75034 | Supplied by the company on 2026-11-28 |
| Office at 15 Independence Blvd, Warren, NJ 07059 | Supplied by the company on 2026-11-28 |
| Delivery teams in Ahmedabad and Noida, India | Supplied by the company on 2026-11-28. City names only; no street addresses are published. |
| Mission "Impact Through Employment" and the "Who we are" copy | Supplied by the company on 2026-11-28 |
| Founders: Sahil Patel (Founder and CEO), Rajvi Patel (Co-Founder) | Previous About page |
| Serves clients in the United States and Canada | Previous About page |
| "A Techsara lead replies within one business day" | Previous contact form and booking page |
| A 30-minute call with a senior engineer or solutions lead; NDA available on request | Previous booking page |
| Email hello@techsarasolutions.com, phone (323) 486-6123 | Previous site footer and structured data |
| Techsara is primarily a recruiting and staffing firm, with an AI and technology practice | Stated by the company on 2026-11-29 |
| Recruiting areas: IT staffing, healthcare recruitment, non-IT staffing and recruitment, recruitment process outsourcing | The company's own categories: the topics it asks visitors to choose between on the contact and booking forms |
| Hiring terms: contract, contract-to-hire, direct hire, international talent with sponsorship | The previous Talent Solutions and International Talent Solutions pages |
| Homepage headline "Empowering business growth through AI, talent and innovation" | The company's own line, from the previous homepage, restored at its request on 2026-11-29 |

One wording decision: the supplied "Who we are" copy said the onshore and offshore teams "work around the clock, giving clients continuous support". Round-the-clock client support is not documented anywhere, so the site uses the alternative wording the company also approved: the teams "collaborate across time zones, helping clients maintain momentum and accelerate delivery".

## 10. Other observations

- **The privacy policy and EULA cover only the QuickBooks-Salesforce Invoice Integration app.** The website has no privacy notice of its own, although it collects contact, booking and job-application details and runs Google Analytics. The forms now say plainly where a submission goes, but that is not a substitute. Techsara should publish a website privacy notice.
- **Google Analytics loads without a consent prompt.** That was true before the redesign and has not changed. Whether a prompt is needed depends on where visitors are; it is worth a decision.
- **The development site lists test roles.** Jobs come from the Salesforce sandbox on the development environment and include placeholder records (for example client names "OPENAI" and "ANDROID" and descriptions of random characters). Production reads the production Salesforce data, which should be checked before launch.

## 11. Decisions made at the company's request on 2026-11-29

These changed the site after the first version of this audit. Each is recorded because it trades something for something.

| Decision | What was done | What to be aware of |
| --- | --- | --- |
| Recruiting comes first | The homepage, navigation ("Staffing" before "AI Services"), About, metadata and `llms.txt` now lead with recruiting and staffing. A recruiting section names the four areas, the terms of hire and how a search runs. | The area descriptions are definitions, not claims. There are still no placement counts, fill rates or time-to-hire figures, because none are documented. |
| The previous homepage headline is back | "Empowering business growth through AI, talent and innovation." | The brand system lists "empower" among words to avoid in new copy. This line is the company's own and is the exception. |
| Careers is a careers page; Life at Techsara is restored | See section 5. | Six benefit themes need confirming. |
| Photographs are used | Six stock photographs, stored in the project, on the homepage, Staffing, Careers and Life at Techsara. | They are stock, not Techsara staff or offices. Nothing captions them as such and alt text only describes the picture. The visible credit line was removed at the company's request; the licence does not require one. Replace them with real photography when it exists. The earlier site's photographs were not reused: their origin could not be established and two were AI-generated scenes of an office that carried a Techsara sign. |
| A globe on the International and About pages | A turning dotted globe. On About it marks only the four real locations. On International it also shows **eleven unnamed points elsewhere in the world**, with lines travelling to the US offices. | **Those eleven points are illustrative.** They stand for international hiring in general and are not named, because they are not Techsara offices and nothing documents where the company recruits from. Tell us the real countries and the list in `frontend/components/figures/Globe.tsx` (`HUBS`) will be set to match, or the points can be removed. |
| Animated figures in every hero, running continuously, with no visible stop button and no label above them | Each page opens with its own figure. The pause control is still there for keyboard and screen-reader users (it appears on keyboard focus), and all motion stops for visitors whose system asks for reduced motion. | A visible pause control is the stronger answer to WCAG 2.2.2 (Pause, Stop, Hide). Hiding it is a deliberate trade-off; see `docs/website-redesign-qa-report.md`. |
