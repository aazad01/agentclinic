# Phase 1 — Project Scaffold: Requirements

## Scope

Replace the current TypeScript stub (`src/index.ts`) with a working Next.js 15 application. Confirm the full stack is wired together and the dev server renders a page.

## What's in scope

- Initialise Next.js 15 with App Router and TypeScript (strict)
- Install and configure Tailwind CSS
- Install and configure shadcn/ui
- A single home page (`app/page.tsx`) with a minimal branded hero: AgentClinic wordmark, tagline, one-liner, and a non-functional CTA button
- Dev server starts cleanly with `npm run dev`

## What's out of scope

- Database, auth, or any domain models
- Full branded marketing copy, responsive layout audit, and theme tokens (Phase 10)
- Any page beyond `/`

## Decisions

| Decision | Choice | Reason |
|---|---|---|
| Next.js version | 15 | Latest stable; React 19, improved caching defaults |
| Package manager | npm | Already in use (package-lock.json present) |
| Home page content | Minimal branded hero | Establish brand voice early; full polish deferred to Phase 10 |
| Styling | Tailwind CSS + shadcn/ui | Satisfies Steve's modern-browser requirement; ships fast |

## Context

The existing repo has a bare `tsconfig.json` and `package.json` targeting a plain Node build. Phase 1 replaces that entirely with a Next.js project structure. The `src/` directory will be restructured to `app/` under the Next.js convention.
