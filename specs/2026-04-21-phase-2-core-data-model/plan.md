---
phase: 2
title: Core data model and agent views
branch: phase-2-core-data-model
date: 2026-04-21
status: planning
---

# Phase 2 — Implementation Plan

> Task groups are ordered by dependency. Each group should pass `npm test` before moving to the next.

---

## Group 1 — Prisma setup

1. Install `prisma` and `@prisma/client`
2. `npx prisma init` — sets up `prisma/schema.prisma` and `.env` with SQLite datasource
3. Write initial schema: `Agent` (name, model, status enum, bio?, createdAt), `Ailment` models — no stubs for Therapy or Appointment; those are added by their own migrations in Phases 3 and 4
4. Run first migration: `npx prisma migrate dev --name init`
5. Confirm Prisma Client generates without errors

## Group 2 — Seed data

6. Write `prisma/seed.ts` with 3–5 sample agents (varied model, status, bio), each with 1–2 ailments covering a spread of severities (at least one LOW and one CRITICAL across the dataset)
7. Configure `prisma.seed` in `package.json`
8. Run `npx prisma db seed` and verify data in Prisma Studio

## Group 3 — DB client singleton

9. Add `lib/db.ts` — exports a singleton `PrismaClient` for use in server components and server actions

## Group 4 — Layout shell

10. Create `app/(clinic)/layout.tsx` — sidebar/nav route group layout
11. Sidebar includes one nav link: "Agents" (no stubs for future sections)
12. Mobile-first: sidebar collapses or stacks on narrow viewports

## Group 5 — Agent list page

13. `app/(clinic)/agents/page.tsx` — server component, queries all agents via `lib/db.ts`
14. Page heading: "Patients on file"; renders a card per agent with name, model, status badge (with tooltip explaining each value), and a link to the detail page
15. Empty state when no agents exist

## Group 6 — Agent detail page

16. `app/(clinic)/agents/[id]/page.tsx` — server component
17. Fetches agent by ID; shows name, model, status, bio, createdAt
18. "Chief complaints" section: lists ailments with name, severity, onset date
19. 404 if agent not found

## Group 7 — Add ailment

20. Inline "+ Add complaint" form below the ailments list — uses a Next.js server action (`"use server"`)
21. The form's interactive parts (optimistic state, error display) live in a thin `"use client"` wrapper component; the server action itself stays in a separate file or at the top of the page file with `"use server"`
22. Fields: name, severity (select: LOW / MEDIUM / HIGH / CRITICAL), onset date — Zod schema uses `z.coerce.date()` for the onset date field to handle the string from `<input type="date">`
23. On success: form clears and list revalidates; on error: inline message shown without page reload

## Group 8 — Tests

24. Vitest unit tests for Zod schema(s)
25. At minimum one integration-style test confirming seed data is queryable
26. `npm test` must pass with no failures

---

> Decisions locked: Agent fields (name/model/status/bio), Agents-only nav, inline server action form, playful clinic copy.
