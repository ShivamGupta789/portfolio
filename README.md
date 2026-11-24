# Beyond the Scroll — A Story in Motion

A cinematic, interactive developer portfolio told in chapters — every chapter a new scene.

> Writing clean code and compelling verse.

## Chapters

| # | Chapter | Status |
|---|---|---|
| 00 | The Opening Credits | ✅ Built |
| 01 | The Protagonist | Placeholder |
| 02 | The Toolkit | Placeholder |
| 03 | The Creations | Placeholder |
| 04 | The Journey | Placeholder |
| 05 | Between the Lines | Placeholder |
| 06 | The Next Frame | Placeholder |

## Stack

React 19 · Vite · TypeScript (strict) · Tailwind CSS v4 · GSAP + ScrollTrigger · Motion · Lenis · Lucide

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
├── chapters/       registry.ts (running order) + one folder per built chapter
├── components/     layout · navigation · transitions · motion primitives · ui
├── hooks/          useChapterTimeline, useScroll, useStory, useReducedMotion…
├── lib/            gsap.ts (single plugin registration), motion tokens & presets
├── styles/         tokens.css (design tokens + chapter colour grades), base.css
└── content/        site copy
```

- **Registry-driven:** navigation, progress rail, theming and transitions all read `chapters/registry.ts`.
- **GSAP owns scroll, Motion owns state:** one library per element, never both.
- **Accessible by default:** respects `prefers-reduced-motion` (plus an on-site toggle), keyboard navigable, Skip Intro, deep links (`/#the-protagonist`).
