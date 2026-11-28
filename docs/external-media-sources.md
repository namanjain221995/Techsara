# External media sources

Date: 2026-11-29.

## Summary

Every visual on the redesigned site is one of five things:

1. Original artwork drawn for the site as SVG, CSS or canvas.
2. Company-owned assets: the logo and the two founder portraits.
3. **Six licensed stock photographs**, listed below with their source and licence.
4. Two open-licence typefaces.
5. Images uploaded by Techsara's editors to the content store, shown on article and blog pages.

Nothing is loaded from a third party when a visitor opens a page: photographs and fonts are stored in the project and served from the site's own domain.

## Photographs

Six photographs from one photographer, so they read as a set. They are stock: **not Techsara staff, clients or offices**. Nothing on the site captions them as such, and their alt text describes only what is in the picture.

| Local file (`frontend/assets/photos/`) | Source page | Creator | Licence | Retrieved | Page used | Alt text |
| --- | --- | --- | --- | --- | --- | --- |
| `conversation-by-window.jpg` | unsplash.com/photos/LQ1t-8Ms5PY | Christina @ wocintechchat.com | Unsplash License | 2026-11-29 | Home, "Who we are" | Two people in conversation across a small table beside a window. |
| `colleagues-talking.jpg` | unsplash.com/photos/eF7HN40WbAQ | Christina @ wocintechchat.com | Unsplash License | 2026-11-29 | Staffing, hero | Two people talking at a small table in an office. |
| `working-at-laptop.jpg` | unsplash.com/photos/1Kf3jFemsPk | Christina @ wocintechchat.com | Unsplash License | 2026-11-29 | Careers, hero | A person working at a laptop. |
| `colleagues-standing.jpg` | unsplash.com/photos/-DS414aIHt8 | Christina @ wocintechchat.com | Unsplash License | 2026-11-29 | Careers, "Our culture" | Three colleagues standing and talking. |
| `team-meeting.jpg` | unsplash.com/photos/jzonFmreWok | Christina @ wocintechchat.com | Unsplash License | 2026-11-29 | Life at Techsara, hero | Five people sitting along a table, talking. |
| `smiling-at-table.jpg` | unsplash.com/photos/wKtu9VLr5JM | Christina @ wocintechchat.com | Unsplash License | 2026-11-29 | Life at Techsara, inclusion | A person smiling, seated at a table. |

Notes:

- **Licence.** Read from unsplash.com/license on 2026-11-29: images can be downloaded and used free for commercial and non-commercial purposes, with no permission needed. Attribution is appreciated but not required. Not permitted: selling the images without significant modification, or compiling them to replicate a similar or competing service. None of the six was marked as Unsplash+ (the paid tier, which has different terms) on the photographer's profile page.
- **No credit is shown on the page.** The first version showed a credit line under each photograph. It was removed at the company's request; the licence allows that. This file is the record.
- **Processing.** Each file was resized to 1600 pixels wide and saved as JPEG. Pages serve it through the image optimizer as AVIF or WebP at the size the layout needs, with a blurred preview and reserved dimensions. A slight desaturation is applied in CSS so the set sits with the site's palette.
- **Replace when possible.** Real photography of Techsara's own people and offices would be better than any stock picture. To swap a picture, replace the file and its entry in `frontend/lib/content/photos.ts`; no page needs to change.

### Why the previous site's photographs were not reused

The company asked for the earlier images to be used. They are still in the Git history, and were reviewed again on 2026-11-29:

| Earlier file | What it is | Decision |
| --- | --- | --- |
| `techsara-office-meeting.png`, `hero_talentsolution.webp` | AI-generated office scenes, each with a "Techsara" sign on the wall in the old logo | Not used. They depict an office and people that do not exist as shown. |
| `talent-solution-hero.png`, `articles-section-image.png` | AI-generated meeting scenes | Not used, for the same reason. |
| `hero_1` to `hero_4`, `hero_teamsolutions`, `hero_projectsolution`, `international_Talent_Solutions`, `hero_talentsolution.jpg` | Professional stock photographs | Not used. Nothing in the repository records where they came from or under what licence, and the pages they sat on carried copy that appears to have been adapted from another staffing firm's website. If Techsara holds a licence for them, they can be put back. |
| `manger.*` | A portrait captioned "Engagement Manager", of a person identified nowhere | Not used. |

## Typefaces

| Typeface | Source | Creator | Licence | Retrieved | Where used |
| --- | --- | --- | --- | --- | --- |
| Newsreader | Google Fonts | Production Type | SIL Open Font License 1.1 | 2026-11-28 | Headings on every page |
| IBM Plex Sans | Google Fonts | IBM (Mike Abbink, Bold Monday) | SIL Open Font License 1.1 | 2026-11-28, at build time | Text and interface on every page |

Newsreader is stored in the project as a subset (`frontend/app/fonts/`, with its licence file): one weight, the Latin character set, about 25 kB per style. IBM Plex Sans is downloaded at build time by `next/font`. Both are served from the site's own domain, and no request goes to Google when a visitor loads a page. The Open Font License permits commercial use, subsetting and self-hosting.

## Data

| Data | Source | Licence | Where used |
| --- | --- | --- | --- |
| Land outline for the globe | Natural Earth 1:110m, through the `world-atlas` package (a development dependency only) | Public domain | `frontend/lib/content/land-mask.ts`, generated by `frontend/scripts/generate-land-mask.mjs`. About 1 kB; no map data is loaded in the browser. |

## Company-owned assets

| Local file | Origin | Page used | Alt text |
| --- | --- | --- | --- |
| `frontend/public/brand/*` and `frontend/app/icon.svg`, `apple-icon.png` | Exported from `Techsara NEW Logo.pdf` (vector) | Every page | "Techsara" on the logo |
| `frontend/public/brand/og-image.png` | Composed from the logo and the site's type | Social sharing previews | Not applicable |
| `frontend/public/uploads/CEO.webp` | Already published on the previous About page | About | "Sahil Patel, Founder and CEO of Techsara" |
| `frontend/public/uploads/COO.webp` | Already published on the previous About page | About | "Rajvi Patel, Co-Founder of Techsara" |

## Original artwork

All drawn for this site. Each has a text alternative.

| Artwork | File | Page used |
| --- | --- | --- |
| Two practices, one outcome: talent and technology lanes | `frontend/components/home/GrowthDiagram.tsx` | Home, hero |
| One AI system and three places to run it | `frontend/components/home/SystemDiagram.tsx` | AI Services, hero |
| Four steps and a loop, one per service | `frontend/components/figures/FlowFigure.tsx`, steps in `frontend/lib/content/service-flows.ts` | Each AI service, hero |
| Radar over candidates; team around a roadmap; project plan | `frontend/components/figures/SolutionFigures.tsx` | Talent, Team and Project Solutions, hero |
| Dotted globe | `frontend/components/figures/Globe.tsx` | International Talent Solutions and About, hero |
| Eight sectors circling one discipline, and one line icon per sector | `frontend/components/figures/IndustryOrbit.tsx`, `IndustryIcon.tsx` | Industries |
| Deployment schematic: where data and models sit for each target | `frontend/components/home/DeploymentExplorer.tsx` | Home, AI Services |
| Pathway: Talent, Technology, Business impact | `frontend/components/home/TechsaraPositioningSection.tsx` | Home |
| Step timelines | `frontend/components/ui/StepTimeline.tsx` | Careers, staffing pages |
| Line icons | `frontend/components/ui/icons.tsx` | Throughout |

On the globe: the four named points are Techsara's real locations. On the International page it also shows eleven unnamed points in other parts of the world. Those are illustrative and are not offices; see `docs/content-trust-audit.md`, section 11.

## Media removed in the redesign

These files were deleted because their origin could not be established or because they supported claims that were removed. They remain in the Git history if any are needed.

| Removed | Size | Reason |
| --- | --- | --- |
| `frontend/public/logo/` (500 files, 250 brand logos) | 2.8 MB | A stock pack of software company logos shown as "Trusted by". Not Techsara clients. |
| `frontend/public/uploads/q2-2025-homepage.mp4` and `q2-2025-homepage1.mp4` | 4.5 MB and 46 MB | Hero video of unknown origin. The larger file was not referenced anywhere. |
| The photographs listed above under "Why the previous site's photographs were not reused", and `map.*` | 9.2 MB | See that table. |
| `frontend/public/uploads/CEO.jpg`, `COO.png` | 0.4 MB | Duplicates of the two portraits kept as WebP. |
| `frontend/public/assets/` (previous logo rasters, previous social image, `TEST.png`) | 0.3 MB | Replaced by `frontend/public/brand/`. |
| `frontend/public/legacy/vendor/` (GSAP, ScrollTrigger, Lenis) and `legacy/app.js`, `service.js`, `service-data.js` | 0.2 MB | Animation and scroll libraries the new design does not use. Its motion is CSS, plus one small canvas script for the globe. |

The public folder went from 63.8 MB to 0.3 MB. The six photographs add 0.8 MB of source files outside the public folder; what a visitor downloads is the optimized version, typically 20 to 60 kB each.

## Adding media later

Record each new asset in the photographs table above before it ships.

Rules, from the brand system:

- Prefer company-owned photography of real, named, consenting people and real offices.
- Use a reputable source with clear commercial terms. Download the file into the project; never hotlink.
- Do not use AI-generated people, and do not let a picture imply that someone works at Techsara or show an office that does not exist.
- Put the file in `frontend/assets/photos/`, add it to `frontend/lib/content/photos.ts` with honest alt text, and let the `Photo` component handle sizing, formats and loading.
