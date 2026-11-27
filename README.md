# Beyond the Scroll — A Story in Motion

**▶ Watch it live: [codeandverse.vercel.app](https://codeandverse.vercel.app)**

A cinematic, interactive developer portfolio told in chapters. Instead of a page of sections, the site plays like a short film: each chapter is a scene with its own colour grade, typography and motion, and scrolling moves the story forward.

> Writing clean code and compelling verse.

## The story

| # | Chapter | What it tells |
|---|---|---|
| 00 | The Opening Credits | The lights dim — a dark void, a light that follows the pointer, the SG monogram drawn as a constellation, and the invitation to begin. |
| 01 | The Protagonist | Who is behind the screen — the person, the themes (curiosity, experimentation, expression), the developer and the writer, and a personal philosophy. |
| 02 | The Toolkit | The instruments of the craft — languages, builders, data and intelligence tools, and how they connect. |
| 03 | The Creations | Work, shown frame by frame — each project with what is implemented, in progress or still a concept, stated honestly. |
| 04 | The Journey | The road that led here — education, internship, 150+ DSA problems solved and milestones, in Times New Roman with a hand-drawn line. |
| 05 | Between the Lines | What the résumé leaves out — original Roman-Hindi poems, each stanza in its own colour atmosphere. |
| 06 | The Next Frame | The finale — a recap of every chapter, an invitation to collaborate, contact links, and "Watch it again". |

## How it was built — in stages

The project was built one stage at a time. Every stage followed the same loop:

1. **Plan** — a written plan for the chapter (scenes, copy, motion, accessibility) was reviewed and approved before any code was written.
2. **Build** — the chapter was implemented in its own folder, without touching finished chapters.
3. **Test** — type-check, lint and production build, then automated checks in headless Chrome: every sentence exposed to screen readers, no hidden text after animations, colour contrast, keyboard order, deep links, reduced-motion mode, and no horizontal overflow at phone, tablet and desktop widths.
4. **Review** — screenshots at each width were reviewed by hand, feedback was applied (often several rounds), and only then was the stage committed.

| Stage | What was built |
|---|---|
| 01 · Foundation | Vite + React + TypeScript setup, design tokens and chapter colour grades, the chapter registry, smooth scrolling, navigation (top bar, chapter menu, progress rail, Skip Intro, motion toggle) and chapter transitions. |
| 02 · Chapter 00 | The Opening Credits — the void, identity, tagline and invitation scenes, pointer-driven light, scroll-scrubbed reveal. |
| 03 · Chapter 01 | The Protagonist — portrait introduction, themes, a timeline, the "two sides" (developer and writer) scene and the philosophy. |
| 04 · Chapter 02 | The Toolkit — the stack grouped into languages, builders, data and intelligence, ending in how the pieces connect. |
| 05 · Chapter 03 | The Creations — project scenes built from the résumé and the projects' own source code; anything unverified is shown as pending, never invented. Also: the SG monogram favicon and the constellation in the opening. |
| 06 · Chapter 04 | The Journey — first built as a contact sheet, then simplified on review to a calm Times New Roman timeline with a drawn line and smooth tone changes. |
| 07 · Chapter 05 | Between the Lines — three poems (Safar Ka Humsafar, Mayassar, and Chaar saal ki ek khoobsurat si pareshaani), stored verbatim, with per-stanza atmospheres, alternating stanza placement on wide screens and a scroll-linked reading thread. |
| 08 · Chapter 06 | The Next Frame — recap frames that link back to each chapter, the drawn monogram, the invitation and contact links, and a final light frame with "Watch it again". |

## Tech stack — and why

| Tool | Why it was chosen |
|---|---|
| **React 19** | Each chapter and scene is a self-contained component; lazy loading keeps later chapters out of the first download. |
| **Vite 8** | Very fast dev server and hot reload while tuning animations; small, split production builds. |
| **TypeScript (strict)** | Chapter definitions, content and poems are typed, so a missing field or a wrong chapter id fails at build time instead of on the page. |
| **Tailwind CSS v4** | Quick, consistent layout and spacing; colours come from CSS design tokens, so each chapter can re-grade the whole palette with one attribute. |
| **GSAP 3 + ScrollTrigger** | Precise, scroll-scrubbed timelines (pinning, drawing lines, parallax) — the "film" part of the site. |
| **Motion** | Small state-driven animations (menus, toggles, chapter cards). GSAP owns scroll, Motion owns state — never both on one element. |
| **Lenis** | Smooth, consistent scrolling that stays in sync with ScrollTrigger. |
| **Lucide** | Light, consistent line icons. |
| **Fontsource** (Cormorant Garamond, Inter, Manrope) | Self-hosted fonts — no third-party font requests. |
| **oxlint** | A very fast linter that runs on every change. |

No backend, no analytics and no tracking: the site is fully static.

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run lint     # oxlint
npm run preview  # serve the production build
```

## Architecture

```
src/
├── app/            App + providers (motion preference, scroll/Lenis, story state)
├── chapters/       registry.ts (running order) + one folder per chapter
│   └── NN-name/    Chapter component, scenes/, animations/, components/, *.content.ts, *.css
├── components/     layout · navigation · transitions · motion primitives · ui
├── hooks/          useChapterTimeline, useNextChapter, useScroll, useStory, useReducedMotion…
├── lib/            gsap.ts (single plugin registration), motion tokens & presets, chrome tone
├── styles/         tokens.css (design tokens + chapter colour grades), base.css
└── content/        site copy and verified profile links
```

- **Registry-driven:** navigation, progress rail, theming and transitions all read `chapters/registry.ts`. Adding or reordering a chapter never touches navigation code.
- **Content separate from code:** every chapter's words live in its `*.content.ts` file. Poems live one per file in `chapters/05-between-the-lines/poems/`; adding a poem means adding a file and listing it in `poems/index.ts`.
- **Accurate by rule:** only real facts, projects and links appear. Nothing is invented to fill space.
- **Accessible by default:** respects `prefers-reduced-motion` (plus an on-site toggle) and shows every line without animation in that mode; keyboard navigable; Skip Intro; deep links (`/#the-journey`); focus moves to each chapter when you navigate to it.
