# University of Swat Website

A frontend website for the **University of Swat** (Pakistan). The information architecture is
inspired by [Hamad Bin Khalifa University](https://www.hbku.edu.qa/en) (two-tier header,
mega-menu, full-bleed hero, "In Numbers" counters, event/news grids), while the visual identity
uses the **official University of Swat colours** from [uswat.edu.pk](https://uswat.edu.pk):
maroon `#74201e`, dark green `#1f3624` / `#233623`, and charcoal on white.

> All facts, links, news, contacts and program data are sourced from **uswat.edu.pk**.
> See [`DESIGN_SPEC.md`](./DESIGN_SPEC.md) for the agreed design tokens, type scale,
> component rules and implementation phases.

## Tech Stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4, Framer Motion (scroll reveals, mega-menu, counters), lucide-react
- Swiper for galleries
- `@google/genai` (Gemini) for the AI campus assistant, with a local knowledge-base fallback
- Static data in `src/data/*.ts` — no backend, CMS or database
- Tests: Vitest (unit) + Playwright (e2e / accessibility)

## Setup & Run

```bash
npm install
npm run dev      # http://localhost:3000
```

`dev` and `build` use `--webpack` by default because native Turbopack bindings are not
available on all platforms (notably Windows). Remove the flag where Turbopack works.

Other commands:

```bash
npm run build       # production build
npm run start       # serve production build
npm run lint        # ESLint
npm run typecheck   # TypeScript check
npm test            # Vitest
npm run test:e2e    # Playwright
```

## Project Structure

```
src/
  app/                 # Pages (home + all inner pages), API routes, sitemap, robots, errors
  components/
    layout/            # Header, Footer, InnerPageLayout
    sections/          # Hero, Programs, Research, Stats, Events, News, VC, Tabs, Life,
                       # QuickAccess, Ranking, Admissions, Whisper Map
    admissions/        # Admissions landing, roadmap, programme detail
    apply/             # Multi-step application workflow
    chat/              # Animated student mascot + AI assistant UI
    forms/             # Complaint form
    ui/                # Button, Card, Counter, ColorSwitcher, social icons
    providers/         # LanguageProvider (bilingual EN/UR)
  data/                # ALL editable content
  lib/                 # chatbot, site-search, i18n, utils
```

## Editing Content

All text, links and images live in `src/data/*.ts`. Change content there — not in components.
Remote image hosts must be added to `images.remotePatterns` in `next.config.ts`.

Core data files: `images.ts`, `navigation.ts`, `home.ts`, `faculties.ts`,
`departments*.ts`, `admissions.ts`, `admission-portal.ts`, `admission-guides.ts`,
`programme-details.ts`, `administration.ts`, `university-history.ts`.

## Design System

- Brand maroon `#74201e` (hover `#5e1917`), dark green `#1f3624` / `#233623`
- Plus Jakarta Sans body/headings + Cormorant Garamond italic accents, BKU-style hierarchy
- One 8px radius language, 24px card padding, 1440px max container
- Sticky two-tier header with mega-menu, high-contrast toggle, bilingual EN/UR toggle
- Full details in [`DESIGN_SPEC.md`](./DESIGN_SPEC.md)

## SEO & Accessibility

The site uses Next.js SSR/SSG with `sitemap.ts`, `robots.ts`, per-page metadata and Open
Graph tags, plus custom `error.tsx` and `not-found.tsx`. Accessibility includes keyboard
focus states, semantic landmarks, meaningful alt text, a high-contrast mode and a working
Urdu translation layer.
