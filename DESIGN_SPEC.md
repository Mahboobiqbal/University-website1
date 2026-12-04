# University of Swat Website — Design & Implementation Spec

**Status:** Planning document. No application code changed yet.
**Decision date:** 2026-11-29

---

## 1. Decision, sources & non-goals

### Direction (agreed)
- **Keep** the HBKU-inspired *structure* (two-tier header, mega-menu, full-bleed hero,
  "In Numbers" counters, event/news card grids, generous whitespace).
- **Keep** the official **University of Swat maroon + dark green** palette. This is authentic:
  the live `uswat.edu.pk` site uses `#74201e` for the nav bar, links and logo text, and
  `#1f3624` / `#233623` for accent bars.
- **Do NOT adopt** the competitor's cream `#eef3f0` + gold palette. It is polished but is
  *not* the UoS brand, and it would make us the second-best version of their idea.
- **Do NOT clone HBKU's skin** (navy/blue, giant architecture-only hero, centred borrowed
  language). HBKU was inspiration only, not a requirement.

### Source of truth for all facts
`https://uswat.edu.pk` — verified live on 2026-11-29:
- Established **2010**; motto **"Aspiring for Quality Education with Relevance"**
- **22 teaching departments**, **49 academic programs**, **2 sub-campuses**
- Vice Chancellor: **Prof. Dr. Husnul Amin** (assumed office October 2026)
- Main Campus: **Charbagh, Swat**; second campus: **Women Campus**
- Faculties: Religious/Languages/Humanities & Legal; Physical/Numerical & Computational;
  Management/Art & Social; Biological & Chemical Sciences; Allied Health Sciences; Hunerkada
- Real Nov 2026 news/announcements/jobs/tenders/events with working official URLs exist and
  must be used instead of invented items.

### Non-goals
- No backend/CMS/database. Static data in `src/data/*.ts`.
- No full visual copy of the competitor or of HBKU.
- No fabricated numbers, fees, emails, phone numbers or testimonials.

---

## 2. Design tokens (single source of truth)

Define in `src/app/globals.css` under `:root`. **No component may hard-code a brand colour.**

### Colour
```css
--brand:        #74201e;  /* official UoS maroon — nav, links, primary CTA */
--brand-dark:   #5e1917;  /* hover */
--brand-deep:   #610e13;  /* official darker maroon */
--green:        #1f3624;  /* official dark green — footer, hero scrim, bars */
--green-2:      #233623;  /* official alternate green */
--green-light:  #2d4a32;
--ink:          #1a1a1a;  /* body text */
--ink-soft:     #4b4f58;  /* official grey */
--paper:        #f7f7f5;  /* page background */
--surface:      #ffffff;
--line:         #e7e5df;  /* borders */
--gold:         #eab308;  /* tiny accents only (crest/tassel), never a theme colour */
```
**Remove** the current `--brand-hover: #233623` (green hover on maroon — muddies the system).

### Typography
Adopt the **Bacha Khan University** type system: **Plus Jakarta Sans** (body, UI and
headings) paired with **Cormorant Garamond** italic for accent words inside headings.
Both are loaded in `layout.tsx` via `next/font`. Latin-only accent words are wrapped by
`AccentTitle` (`src/components/ui/section-heading.tsx`) so Urdu strings are never affected.

Weights: headings **700–800**, subheads **600–700**, body **400**, eyebrow **600**.
Delete the global `font-weight: 300` rule (`globals.css:57-61`) — it is the main reason the
site looks unfinished.

### Type scale (use only these; remove arbitrary sizes like `text-[58px]` in `hero.tsx:113`)
| Token | Mobile | Desktop | Weight / tracking | Use |
|---|---|---|---|---|
| display | 40px | 64px | 600 / -0.03em | Hero H1 |
| h1 | 32px | 40px | 600 / -0.02em | Inner page titles |
| h2 | 26px | 32px | 600 / -0.02em | Section titles |
| h3 | 20px | 24px | 600 / -0.01em | Card titles |
| h4 | 17px | 18px | 600 | Small headings |
| body | 16px | 17px | 400 / line-height 1.65 | Paragraphs |
| small | 14px | 14px | 400 | Meta, captions |
| eyebrow | 11px | 11px | 600 / uppercase / 0.2em | Labels |

Implement as CSS variables `--fs-display`, `--fs-h1`, … and Tailwind `@theme` entries.

### Spacing & layout
- Spacing scale: `4, 8, 12, 16, 24, 32, 48, 64, 96, 128` px.
- Container: `max-width: 1440px`; gutters `20px` mobile / `32px` tablet / `48px` desktop.
- Section padding: `40px` mobile / `56px` desktop via the shared `.section-pad` utility.
- Cards: `padding: 24px`; gap `24px`.

### Radius, border, shadow, motion
- Radius: **8px** for cards, buttons and inputs; **full** for chips/badges/dots only.
  (Currently mixed: `rounded-md` in `button.tsx:33`, `rounded-xl` in `card.tsx:20`,
  `rounded-xl` in the hero CTAs.)
- Border: `1px solid var(--line)`.
- Shadow: `0 12px 40px rgba(27,35,27,0.06)` on raised cards, none on flat sections.
- Motion: fade-up `24px` / `0.5s` / ease-out, stagger `0.08s`; image zoom `1.03` on hover;
  always honour `prefers-reduced-motion`.

---

## 3. Component specifications

### 3.1 Header (`src/components/layout/header.tsx`)
Two tiers, matching the official site but elevated:

1. **Utility strip** — white, `40px` tall, `12px` text, subtle bottom border.
   Left: Facebook / LinkedIn / TikTok icons. Right: **CMS, SUJRIS, e-Office, Campus TV, Exam**
   (exact official labels and real URLs).
2. **Main nav** — `var(--brand)` maroon, `64px` tall, sticky.
   Left: crest + bilingual wordmark (the existing Urdu `د سوات پوهنتون` line is correct — keep it).
   Centre: About, Life at University, Academics, Research, Administration (HBKU-style mega-menu
   with promo card). Right: language toggle, search, high-contrast eye icon, **Apply Now**
   button in white/cream.
3. On scroll: shrink to `56px`, add a soft shadow. Keep mobile drawer as-is.

### 3.2 Hero (`src/components/sections/hero.tsx`) — biggest visual win
- Replace the **9-slide auto-rotating carousel** (`hero.tsx:33-36`) with **one strong static
  hero photo** of real UoS students/campus; at most 3 curated slides, no autoplay (manual dots).
- Height `min-h-[720px] h-[85svh]` (not `100svh` + `pt-[160px]`).
- **Left-aligned** content, `max-w-[720px]`, vertically centred.
- Scrim: `linear-gradient(90deg, #1f3624/85 → #1f3624/40 → transparent)` plus a soft bottom
  gradient. Current `charcoal/45 → /10` is too weak on bright photos.
- Content order: eyebrow → H1 (display) → subtext (19px) → 2 CTAs
  (**Apply Now** primary, **Explore Programs** outline). `Explore Our Story` link optional.
- Remove the right-side social rail (`hero.tsx:167-190`) — it collides with the chatbot cluster.
- Acceptance: at **1440×900** the H1 and both CTAs are visible without scrolling.

### 3.3 Inner pages (`src/components/layout/inner-page-layout.tsx`)
- Use shared `.page-header-space` offsets: `96px` mobile, `112px` tablet, `160px` desktop.
- Breadcrumb stays; add a small maroon accent rule above the page H1.
- Content card: white, `radius 8px`, `border var(--line)`, soft shadow (already close).

### 3.4 Buttons & cards
- `button.tsx`: primary = `bg-brand`; secondary = `outline brand`; radius 8px; sizes
  `sm 36px / md 44px / lg 52px` tall.
- `card.tsx`: `rounded-lg` (8px), hover lifts `2px` with `border-brand`, image zoom `1.03`.
- `CardImage` should not set `priority` globally (performance) — only above-the-fold images.

### 3.5 Sections
Keep the existing home composition (`page.tsx`) — it already mirrors the HBKU skeleton.
Refine: consistent section headers (eyebrow + H2 + optional right-side "View all" link),
consistent 24px grid gaps, consistent card radius. No new sections until Phase 2.

### 3.6 Footer
Dark green `var(--green)`, 4 columns: About / Academics / Services / Connect.
Include official utility links and social icons. Keep the existing dark-footer idea.

### 3.7 Floating utilities
One bottom-right cluster only: chatbot mascot + language + high-contrast switcher, stacked with
`16px` spacing and a single z-index layer. No mid-right social rail.

---

## 4. Content rules

- All facts from `uswat.edu.pk` only. See §1 for verified facts.
- Fix before any visual work:
  - `src/lib/chatbot.ts:16,337` — VC is **Husnul Amin**, not Hassan Sher.
  - `src/lib/i18n.ts` — re-encode all Urdu strings as UTF-8 (currently mojibake).
  - `src/data/bahria-*.ts` and `src/app/sitemap.ts:4` — rename/remove Bahria artifacts.
- Replace invented testimonials/fees/phones with verified data or clearly-labelled placeholders.
- Still to fetch from the official site before Phase 2: `/contact-list/` (phones/emails),
  fee structure pages, full faculty directory, program credit-hour details.

---

## 5. Accessibility & technical standards

- Contrast ≥ 4.5:1 for body text, ≥ 3:1 for large headings/UI borders.
- Keyboard focus visible on every interactive element; focus ring `2px var(--brand)`.
- All images have meaningful `alt`; decorative images `alt=""`.
- Preserve: SSR/SSG, `sitemap.ts`, `robots.ts`, per-page metadata, `error.tsx`, `not-found.tsx`,
  high-contrast mode, bilingual toggle. These are our advantage over the competitor's SPA.
- Keep tests: Vitest + Playwright config already present.

---

## 6. Pixel-level acceptance checklist

- [ ] No hard-coded brand hex values outside `globals.css` (grep for `#74201e`, `#233623`).
- [ ] No `font-weight: 300` on headings; one type scale used everywhere.
- [ ] Hero H1 + primary CTA visible at 1440×900 without scrolling.
- [ ] One radius language (8px) across buttons, cards, inputs.
- [ ] Utility strip + maroon nav + mega-menu render correctly at 1440, 768, 390 px.
- [ ] Floating utilities do not overlap each other or the chatbot.
- [ ] Urdu toggle renders readable Urdu (no `Ø¬Ø§Ù...`).
- [ ] Every external news/link URL resolves to a real official page.
- [ ] `npm run build`, `npm run lint`, `npm run typecheck`, `npm test` all pass.

---

## 7. Implementation phases (acceptance-gated)

| Phase | Scope | Exit criteria |
|---|---|---|
| **0 — Trust** | Fix i18n encoding, VC/fact consistency, remove Bahria naming, refresh README | All §4 fixes done; no fabricated facts remain |
| **1 — Visual polish** | Tokens, type scale, header two-tier, hero rework, radius/spacing consistency | §6 checklist visually passes at 3 breakpoints |
| **2 — Content depth** | A–Z quick links, program-level fee/eligibility, real faculty, real news | Verified official data used throughout |
| **3 — Differentiators** | Deepen Decision Desk / Whisper Map / Apply flow; keep Gemini chatbot | Features work end-to-end and are linked from home |
| **4 — Verify** | Build, lint, typecheck, tests, a11y, sitemap | All commands green |

**Implementation starts only after explicit approval of this spec.**

---

## 8. Phase status

- **Phase 0 — Trust: ✅ complete.** i18n UTF-8 repair, chatbot facts aligned to `uswat.edu.pk`,
  `bahria-*` files renamed, README refreshed, lint warnings cleared.
- **Phase 1 — Visual polish: ✅ complete.** Tokens locked, heading weight 600, type-scale
  utilities, static left-aligned hero with real student photo and green scrim, social rail
  removed, buttons/cards unified at 8px radius, green footer, brand-safe colour switcher,
  inner-page padding, focus rings. Verified with `build`, `typecheck`, `lint`, `test` and
  screenshots at 1440×900.
  - **Deferred:** converting the scrolled header from white to a full maroon nav bar (the
    header already has the two-tier utility structure; recolouring it requires changing
    ~10 conditional text classes and is higher risk than the value it adds right now).
- **Phase 2 — Content depth: ✅ complete.** Added the A–Z Quick Links directory (69 verified
  links, letter filters, in top bar and sitemap), fixed the last mojibake string in `home.ts`,
  normalised hard-coded maroon classes to tokens across 17 files, and enforced weight 600 on
  all legacy `font-light` headings. Existing real news, faculty (138 profiles) and program
  detail pages (eligibility, scheme of study, outcomes, careers) were verified and retained.
- **Phase 3 — Differentiators: ✅ complete.** Decision Desk now uses real program records
  (duration, credit hours, eligibility, campus, official fee guidance and phone); Whisper Map is
  an interactive 9-pin campus explorer with direct answers and links; Apply Now accepts a
  program preselected from the Decision Desk; added a clearly-labelled role-based `/login` demo
  (Super Admin / Department Admin / Faculty). Verified with build, typecheck, lint, tests and
  browser interaction checks.
- **Phase 4 — Verify: ✅ complete.** Unit tests (28/28), typecheck, lint (0 warnings), production
  build (588 pages), and Playwright e2e (10/10 across desktop + mobile, including axe accessibility
  scans of 10 routes) all pass. Sitemap contains 187 URLs including `/quick-links`; `robots.txt`
  points to the sitemap. E2E timeouts were hardened for dev cold starts and an ambiguous search
  locator was fixed. LCP image hint added to the Whisper Map hero.
- **Header overflow fix:** the 1200px header container capped the xl layout, pushing Apply Now
  and the account icon off-screen at 1280–1440px. Container widened to 1440px, xl nav gap/size
  tightened, Apply Now width reduced at xl, and the colour-switcher tab moved below the header.
  Verified fully visible at 1280, 1440, 1536, 1600 and 1920px.
- **Interactive campus map:** added `/campus-map` with Leaflet + react-leaflet, 15 team-supplied
  Google Maps coordinates (`src/data/campus-map.ts`), OSM / Esri satellite / live Google layers,
  searchable sidebar, grouped pins, fly-to, popups and directions links. Leaflet's z-index was
  contained with `isolation: isolate` so the fixed header stays above the map. Women Campus pin
  updated to the current Google coordinate (34.8561569, 72.4499852, Nov 2026). `/whisper-map` was
  consolidated: the decorative satellite image and fake pins were removed, the real map embedded,
  and the student Q&A retained. Added to top nav, Quick Links and sitemap.
  - Map UI refinement: pins display readable location names (`shortName`) instead of numbers; the
    large left sidebar was removed in favour of a compact search + category-filter toolbar, giving
    the map full width.
- **Apply form labels:** added accessible names to all previously unlabeled date/select controls
  found by the axe scan on `/apply`.
- **Final QA:** Playwright webServer now builds and serves the production bundle (was `npm run dev`,
  which caused Fast Refresh flakiness). Final result: **10/10 e2e tests pass** on desktop + mobile,
  including axe scans of 11 routes; build, typecheck, lint and 28/28 unit tests also pass.
- **UI sizing polish:** chatbot mascot reduced to 86×62px mobile / 110×78px desktop; scroll-to-top
  simplified to a 40×40px solid green circle with a white arrow (removed the busy progress ring).
  Stats counters restyled as solid green number boxes with green label bars on the cream
  background, matching the requested highlight style in the university green.
  Final re-verification after these tweaks: build, typecheck, lint, 28/28 unit tests and 10/10 e2e
  all pass.
- **Trusted Partners:** added `src/data/partners.ts` with **48 verified organisations** sourced from
  the official ORIC MoU PDF (2018–2024) and 2026 UoS news pages. Homepage section with 8 featured
  cards plus `/partners` directory with search and category filters; added to nav, Quick Links,
  sitemap and axe route list.
- **Alumni:** added three named SE graduates from the user (Syed Syab Ahmad Shah with photo and bio
  from syab.tech; Mahboob Iqbal and Khalil Ur Rahman with initials avatars) to the homepage carousel
  and a new alumni spotlight on `/alumni`. Header contrast toggle icon changed from `Eye` to the
  standard `Contrast` icon. All three now use real photos supplied by the alumni (LinkedIn /
  GitHub avatars), resized locally to small JPEGs.
- **Mega-menu restyle:** header dropdown redesigned after the MenteeAI pattern — a wide dark-green
  rounded panel with a centred eyebrow, headline, description and two pill CTAs, followed by the
  column links in white on the same dark surface.
