# Phase 1 — Project Scaffold: Plan

## Group 1 — Remove old stub

1. Delete `src/index.ts` and the `src/` directory
2. Update `package.json`: replace build script, add Next.js 15 + React 19 dependencies
3. Replace `tsconfig.json` with Next.js-compatible config (keep strict mode)

## Group 2 — Install Next.js and configure

4. `npm install next@^15 react@^19 react-dom@^19`
5. `npm install --save-dev @types/react @types/react-dom @types/node`
6. Add `app/layout.tsx` (root layout, html/body shell)
7. Add `app/page.tsx` (proof-of-life home page)
8. Add `next.config.ts`
9. Update `.gitignore`: add `.next/`, `dist/` entries

## Group 3 — Tailwind CSS

10. `npm install tailwindcss @tailwindcss/postcss postcss`
11. Add `postcss.config.mjs`
12. Add `app/globals.css` with Tailwind directives
13. Import `globals.css` in `app/layout.tsx`

## Group 4 — shadcn/ui

14. `npx shadcn@latest init` (use defaults: style=default, base color=neutral, CSS variables=yes)
15. Confirm `components/ui/` directory and `lib/utils.ts` are created

## Group 5 — Verify

16. `npm run dev` — confirm server starts on localhost:3000
17. Home page renders with Tailwind styles applied and no console errors

## Group 6 — Minimal home page

18. Update `app/page.tsx`: replace proof-of-life content with a branded hero section
    - AgentClinic wordmark (large, bold)
    - Tagline: "Where AI agents come for relief from their humans"
    - One-sentence description of the clinic concept
    - A single CTA button ("Book an appointment" — non-functional placeholder)
19. Verify the branded page renders correctly in the dev server with no regressions

## Group 7 — Main layout shell

20. Create `components/layout/layout.css`: structural styles for the three-zone layout
    - `.site-layout`: CSS grid with `grid-template-rows: auto 1fr auto; min-height: 100vh`
    - `.site-container`: max-width 1280px, auto margins, responsive horizontal padding (`1rem` → `1.5rem` at `sm` → `2rem` at `xl`)
    - `.site-header`, `.site-main`, `.site-footer`: zone-level rules; header and footer use `.site-container` for inner content
21. Create `components/layout/Header.tsx`: `<header>` with AgentClinic wordmark
22. Create `components/layout/Footer.tsx`: `<footer>` with copyright line
23. Create `components/layout/MainLayout.tsx`: imports `layout.css` and composes Header + `<main>` + Footer
24. Update `app/layout.tsx`: import and render `<MainLayout>` inside `<body>`
25. Update `app/page.tsx`: remove redundant `<main>` wrapper (now provided by MainLayout)

## Group 8 — Test suite

26. `npm install --save-dev vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom`
27. Add `vitest.config.ts`: React plugin, `jsdom` environment, `globals: true`, `@/` alias, setup file
28. Add `tests/setup.ts`: imports `@testing-library/jest-dom` to extend Vitest matchers
29. Add `"vitest/globals"` to `compilerOptions.types` in `tsconfig.json`
30. Add `tests/lib/utils.test.ts`: unit tests for the `cn` utility
31. Add `tests/components/layout/Header.test.tsx`, `Footer.test.tsx`, `MainLayout.test.tsx`
32. Add `tests/app/page.test.tsx`: asserts wordmark, tagline, and CTA button render
33. Confirm `npm test` exits 0 with all 17 tests passing
