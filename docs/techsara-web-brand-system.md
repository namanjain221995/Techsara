# Techsara web brand system

The reference for how the Techsara website looks and behaves. The values here are implemented as CSS custom properties in `frontend/app/globals.css`; if the two ever disagree, the CSS is what ships and this document should be corrected.

Design idea in one line: **a precision studio for talent and technology. Designed, not decorated.** Ink surfaces for the opening of each page and for technical content, warm paper for reading, one brand colour, hairline rules instead of boxes, and a drawn, animated figure at the top of every page that shows what that page is about.

Positioning: Techsara is a recruiting and staffing firm with an AI and technology practice. Recruiting leads everywhere the two appear together: the homepage, the navigation, the footer and the metadata.

## 1. Logo

### Source

The logo comes from `Techsara NEW Logo.pdf`, which sits at the repository root but is kept out of version control. That file is true vector artwork (a navy field, the mark, and the wordmark as outlines). Every web variant was exported from those exact outlines. Nothing was redrawn, re-spaced or re-proportioned.

### Files

All in `frontend/public/brand/` unless noted.

| File | Use |
| --- | --- |
| `techsara-logo-horizontal-white.svg` | Horizontal lockup for dark surfaces |
| `techsara-logo-horizontal-navy.svg` | Horizontal lockup for light surfaces (the full-colour version) |
| `techsara-logo-horizontal-black.svg` | Monochrome, for single-colour print or fax-style contexts |
| `techsara-logo-stacked-white.svg`, `techsara-logo-stacked-navy.svg` | Stacked lockup exactly as arranged in the source file |
| `techsara-logo-tile.svg`, `techsara-logo-tile.png` | The source artwork: white stacked logo on the navy field. The PNG is used for structured data. |
| `techsara-mark-white.svg`, `techsara-mark-navy.svg` | Mark only |
| `techsara-icon.svg`, also `frontend/app/icon.svg` | Browser tab icon: navy circle, white mark centred |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Installed-app icons |
| `frontend/app/apple-icon.png` | iOS home-screen icon (full-bleed navy square; iOS applies its own mask) |
| `og-image.png` | 1200 by 630 social sharing image |

On the site itself the logo is drawn inline by `frontend/components/brand/Logo.tsx`, so it is sharp at any size, needs no request, and takes the colour of the surface it sits on.

### Rules

- **Clear space:** keep an empty margin on every side equal to the height of the letter T in the wordmark. Nothing else enters that margin.
- **Minimum size:** horizontal lockup 24px tall on screen. Mark alone 20px tall. Below that, use the icon.
- **Colour:** white on ink or navy; navy (`#272A61`) on paper or white. No other colours, gradients, outlines or shadows.
- **Do not** stretch, rotate, recolour, add effects, rearrange the mark and wordmark, or set the wordmark in a font.
- The horizontal lockup is an arrangement of the two original elements side by side for navigation bars. The stacked lockup is the original and is preferred wherever there is room.

## 2. Colour

One brand colour, taken from the logo, and an ink scale derived from it. One accent, used sparingly.

| Token | Value | Role |
| --- | --- | --- |
| `--navy` | `#272A61` | Brand colour, from the logo. Primary buttons and links on light surfaces, emphasis. |
| `--navy-700` | `#1F2251` | Pressed and deep states |
| `--navy-500` | `#3D4189` | Lighter brand tone |
| `--ink-950` | `#0A0B1F` | Primary dark surface: header, hero, footer |
| `--ink-900` | `#0F1130` | Secondary dark surface: menus, facts strip |
| `--ink-800` | `#171A45` | Raised elements on dark |
| `--periwinkle` | `#A9B0FF` | The brand hue lifted for dark surfaces: focus rings, active diagram nodes |
| `--signal` | `#E2A03F` | The only non-brand accent: small markers, the current step, live flow in diagrams |
| `--signal-deep` | `#8A5A08` | The same accent for text and small marks on light surfaces |
| `--paper` | `#F6F4EE` | Primary light surface |
| `--paper-deep` | `#EDEAE0` | Alternate light surface, for rhythm between sections |
| `--white` | `#FFFFFF` | Form fields and cards on paper |

Text and rules:

| Token | Value | Use | Contrast |
| --- | --- | --- | --- |
| `--text` | `#14152B` | Body text on light | 16.3:1 on paper |
| `--text-2` | `#44465F` | Secondary text on light | 8.4:1 on paper |
| `--text-3` | `#62647B` | Labels and metadata on light | 5.3:1 on paper, 4.8:1 on paper-deep |
| `--on-ink` | `#F4F3EE` | Body text on dark | 17.5:1 on ink-950 |
| `--on-ink-2` | `#C1C3D6` | Secondary text on dark | 11.1:1 on ink-950 |
| `--on-ink-3` | `#9092AD` | Labels on dark | 6.4:1 on ink-950 |
| `--rule`, `--rule-strong` | `#D9D5C8`, `#B8B3A2` | Hairlines on light | Decorative |
| `--rule-ink`, `--rule-ink-strong` | 14% and 30% of `#F4F3EE` | Hairlines on dark | Decorative |

All text pairings meet WCAG 2.2 AA. On the navy surface, tertiary text steps up to the secondary tone because `--on-ink-3` falls just short there.

### How to use colour

- Accent means **signal amber, and only in small amounts**: the short rule before an eyebrow, an index number, the selected tab, the gate in a diagram. Never a background, never a large area, never text longer than a label.
- No gradients as decoration. The only gradient on the site is the mask that fades the drafting grid behind the hero.
- State is never carried by colour alone. The current navigation item also changes weight and gets a rule; errors carry text; selected tabs are announced to assistive technology.

## 3. Surfaces

Components do not hard-code colours. They read semantic tokens (`--fg`, `--fg-2`, `--fg-3`, `--line`, `--link`, `--marker`, `--focus`, `--btn-bg`, and so on), and a surface class re-points those tokens.

| Class | Background | When |
| --- | --- | --- |
| `surface-ink` | `--ink-950` | Header, hero bands, deployment section, closing call to action, footer |
| `surface-ink-900` | `--ink-900` | A second dark band directly under another |
| `surface-navy` | `--navy` | The mission statement only |
| `surface-paper` | `--paper` | Default reading surface |
| `surface-paper-deep` | `--paper-deep` | Alternate reading surface |
| `surface-white` | `--white` | Rare; panels inside paper |

Rules:

- A page opens with one ink band that holds the single `h1`.
- Reading sections alternate paper and paper-deep. Ink is used for at most two sections in the body of a page.
- A light surface may sit inside a dark one (the contact form on the closing band). Light surface classes restate the light tokens so this works.

## 4. Typography

Two families, both self-hosted through `next/font`.

| Family | Role | Why |
| --- | --- | --- |
| **Newsreader** (regular and italic, one weight, a Latin subset of about 25 kB each) | Display and headings | An editorial serif that echoes the serif wordmark in the logo and separates the site from the geometric-sans look common to AI companies |
| **IBM Plex Sans** (400, 500, 600) | Body text, interface, labels | Engineered and precise, legible at small sizes, and distinct without being loud |

No third family. Technical labels use Plex Sans in uppercase with letter-spacing and tabular figures, not a monospace font.

| Style | Size | Line height | Notes |
| --- | --- | --- | --- |
| Display | 38px to 70px, fluid | 1.04 | Homepage headline only |
| H1 | 36px to 62px, fluid | 1.06 | One per page |
| H2 | 30px to 46px, fluid | 1.10 | Section headings |
| H3 | 21px to 27px, fluid | 1.20 | Group headings |
| H4 | 18px, Plex Sans 600 | 1.35 | Minor headings |
| Lead | 17.5px to 21px, fluid | 1.55 | Introductory paragraphs, 62 characters wide at most |
| Body | 17px | 1.60 | Running text, 68 characters wide at most |
| Small | 15px | 1.55 | Supporting text |
| Label | 12.5px to 13px, 600, uppercase, 0.10em to 0.14em tracking | 1.2 | Eyebrows, table headers, metadata |

Rules:

- Headings are set in regular weight. Emphasis inside a heading is **italic**, never bold and never a colour gradient. At most one phrase per heading.
- Sentence case everywhere except labels.
- Headlines use `text-wrap: balance`; lead paragraphs use `text-wrap: pretty`.
- **Loading.** Newsreader is loaded with `font-display: optional` and preloaded. If it has not arrived by the first paint it is not swapped in for that page view (it is cached for the next), so a late font can never re-wrap a headline under the reader's eyes. On a throttled phone a swap was measured to move the page by 39px. IBM Plex Sans uses `swap` with a metric-matched fallback, which does not re-wrap.
- An **eyebrow** is a label preceded by a 28px rule in the marker colour. It names the section; the heading says something about it.

## 5. Layout and spacing

- **Grid:** 12 columns, 80rem (1280px) maximum width, gutters of 20px to 56px. Column gap 16px to 32px.
- **Section rhythm:** 64px to 132px of vertical padding, fluid. A tighter variant at 62% for secondary sections.
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px (`--s-1` to `--s-10`).
- **Asymmetry on purpose:** section headings sit in columns 1 to 7 with the lead paragraph in columns 9 to 12. Split sections use a 4-column heading and a 7-column body. Avoid centring text blocks.
- **Lists over cards.** Collections of similar items (services, industries, roles) are rows separated by hairlines, not boxes. A box is reserved for something that is genuinely a separate object: a form, the booking widget, a summary panel.

Breakpoints in use: 36rem, 40rem, 48rem, 60rem, 64rem, 68.75rem (navigation), 75rem (hero).

## 6. Radius, borders and shadow

| Token | Value | Use |
| --- | --- | --- |
| `--radius-1` | 2px | Tags, small marks |
| `--radius-2` | 4px | Buttons, inputs, images |
| `--radius-3` | 8px | Panels, dialogs, the booking widget |

- No pill shapes, except true circles (the icon, step numbers).
- Structure comes from **1px hairlines**. Prefer a rule to a border, and a border to a shadow.
- One shadow exists, `--shadow-overlay`, and it is only for things that float above the page: menus, dialogs, dropdown lists, notifications.

## 7. Motion

The site moves. Every page opens with an animated figure, content arrives as it is scrolled to, and controls respond. The rule that keeps it from becoming decoration: **each animation shows something true about the page it is on**, and none of it is needed to read the page.

| Pattern | Behaviour | Where |
| --- | --- | --- |
| Hero entrance | The copy arrives in reading order (on the homepage the headline rises word by word); the figure beside it eases in. The lead paragraph is never held back, because it is the largest text on screen. | Every page |
| Hero figure | A drawing for that page, animated continuously while it is on screen. | See the table below |
| Pointer light | A patch of the drafting grid brightens under the mouse pointer. | Every hero |
| Reveal on scroll | Fade in with 18px of travel over 720ms, once. Lists arrive item by item. Content is visible by default; the hidden starting state only exists once the script that reveals it is running. | Below the fold |
| Drawn lines | Timelines draw from the first step to the last; industry icons draw their own strokes; the rule before an eyebrow extends. | Careers, staffing pages, industries, homepage |
| Photographs | Uncovered from the top while the picture eases back to size. | Where photographs are used |
| Page change | The new page eases in after an in-site navigation; a 2px bar runs along the top while it loads. Not used on first load. | Every navigation |
| Reading progress | A 2px line along the bottom of the header tracks the scroll position, driven by CSS. | Every page, in browsers that support it |
| Menus, tabs, answers | Panels ease in; FAQ answers slide open; closing is immediate. | Header, deployment explorer, FAQs |
| Swipe rails | On phones, long comparisons become cards that are swiped, with snap. | Homepage |
| Controls | Colour and border transitions at 160ms; arrows move 3px; buttons depress 1px. | Everywhere |

The figure at the top of each page:

| Page | Figure | Built with |
| --- | --- | --- |
| Home | Two lanes, talent and technology, arriving at one outcome | SVG and CSS |
| Staffing, Careers, Life at Techsara | A photograph | Image |
| Talent Solutions | A radar sweep over candidates, three picked out as the shortlist | SVG and CSS |
| Team Solutions | A delivery lead and five disciplines held around the client's roadmap | SVG and CSS |
| Project Solutions | A plan whose four stages fill in turn, from agreed scope to acceptance | SVG and CSS |
| International Talent Solutions, About | A turning dotted globe that can be dragged | Canvas, about 5 kB of script, no 3D library |
| AI Services | One system: sources, model, evaluation gate, three runtimes, feedback | SVG and CSS |
| Each AI service (15) | That service's four steps and the loop back | SVG and CSS |
| Industries | Eight sectors circling one discipline, in perspective | CSS 3D transforms |

Rules:

- Only `opacity` and `transform` are animated wherever possible, so the browser can run it off the main thread. The globe is the one script-driven animation; it draws only while it is on screen.
- The resting state of every figure is the complete picture. With animation unavailable the finished drawing is what shows.
- `prefers-reduced-motion: reduce` stops all of it: no entrances, no loops, no reveals, a still globe.
- No scroll hijacking and no custom cursor. Scrolling is the browser's own.
- Everything works with the keyboard and without hover.
- **Pausing.** Looping figures have a pause control. At the company's request it is not shown to pointer users: it is invisible until it receives keyboard focus, when it appears in the corner of the figure, and it is an ordinary button to a screen reader. A visible control would be the stronger answer to WCAG 2.2.2; this is a recorded trade-off.
- Easing: `cubic-bezier(0.2, 0.7, 0.2, 1)` for controls, `cubic-bezier(0.16, 1, 0.3, 1)` for things arriving.

## 8. Illustration and imagery

- **Drawn figures first.** The figures above share one vocabulary: 1px lines, 3px-radius boxes, uppercase labels, periwinkle for structure, amber for what is active.
- Figures must be accurate. A box labelled "Evaluation gate" has to mean something a reader could ask about. No figure contains a count, a rate or a client name.
- Every figure has a text alternative, and none puts information only in an image. The figures carry no caption or number above them.
- **Photography.** Six licensed stock photographs are used, all from one photographer so they read as a set (`docs/external-media-sources.md`). They are not Techsara staff or offices, so nothing on a page says or implies that they are: no captions naming people or places, and alt text that describes the picture and nothing more. The two founder portraits on About are the only pictures of Techsara people. Replace the stock set with the company's own photography when it exists; only `frontend/lib/content/photos.ts` needs to change.
- Do not use AI-generated people, and do not use a picture that shows a Techsara sign or office that does not exist.
- When an article has no cover image, its card shows a typeset panel on the drafting grid, not a stock picture.
- **Icons** are a small hand-drawn line set on a 24px grid (`frontend/components/ui/icons.tsx`, and one per industry in `frontend/components/figures/IndustryIcon.tsx`). No emoji in the interface.

## 9. Voice

- Plain statements over claims. Say what is built, how it is judged and who owns what.
- No statistic, client name, certification or guarantee without a source. See `docs/content-trust-audit.md`.
- Words to avoid in new copy: revolutionize, unlock, cutting-edge, seamless, world-class, best-in-class, leverage, empower, transform. One exception: the homepage headline, "Empowering business growth through AI, talent and innovation", is the company's own line and stays as written.
- American English.

## 10. Components

| Component | Location |
| --- | --- |
| Buttons (`btn`, `btn-primary`, `btn-ghost`, `btn-lg`, `btn-sm`), text links, forms, dialog, notifications, long-form text (`prose`) | `frontend/app/globals.css` |
| Header, navigation, footer, page shell | `frontend/components/site/` |
| Page hero, process, closing call to action, legal document | `frontend/components/sections/` |
| Section heading, numbered grid, statement list, check list, spec rows, link rows, tags, split layout, FAQ, icons | `frontend/components/ui/` |
| Homepage sections, and the frame shared by animated figures | `frontend/components/home/` |
| Figures: globe, flow, industry ring and icons, staffing figures | `frontend/components/figures/` |
| Photograph, step timeline, hero backdrop | `frontend/components/ui/` |
| Article and blog listing and reading views | `frontend/components/insights/` |
| Logo | `frontend/components/brand/Logo.tsx` |
