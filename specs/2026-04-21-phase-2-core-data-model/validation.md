---
phase: 2
title: Core data model and agent views
branch: phase-2-core-data-model
date: 2026-04-21
status: planning
---

# Phase 2 — Validation Criteria

All criteria must be met before this branch is merged to main.

---

## 1. Tests pass

- [ ] `npm test` exits 0 with no failing tests

## 2. Database

- [ ] `npx prisma migrate dev` runs without error on a clean checkout
- [ ] `npx prisma db seed` populates at least 3 agents with ailments covering a spread of severities (at least one LOW and one CRITICAL in the dataset)
- [ ] Prisma Studio shows correct data shape

## 3. Agent list page (`/agents`)

- [ ] Page heading reads "Patients on file"
- [ ] Renders seeded agents (name, model, status badge visible on each card)
- [ ] Status badge has a tooltip explaining each value (ACTIVE / DISCHARGED / ON_HOLD)
- [ ] Each agent links to its detail page
- [ ] Page renders correctly at 375px (mobile), 768px (tablet), 1280px (desktop)
- [ ] Empty state renders without crashing when no agents exist

## 4. Agent detail page (`/agents/[id]`)

- [ ] Shows agent name, model, status, bio (when present), and `createdAt` date
- [ ] Ailments section is headed "Chief complaints"
- [ ] Lists all ailments with name, severity badge, and onset date
- [ ] Returns a 404 (not a 500) for unknown agent IDs
- [ ] Page renders correctly at 375px, 768px, 1280px

## 5. Add complaint (inline server action)

- [ ] "+ Add complaint" button/form is inline on the detail page (no modal)
- [ ] Form fields: name, severity select (LOW/MEDIUM/HIGH/CRITICAL), onset date
- [ ] Submitting valid data adds the ailment, revalidates the list, and clears the form
- [ ] Submitting invalid data shows a user-visible inline error; no crash, form is not cleared
- [ ] Zod validation rejects obviously bad input (empty name, invalid severity)
- [ ] `z.coerce.date()` correctly parses the date string from `<input type="date">`

## 6. Layout shell

- [ ] Sidebar/nav present on all clinic pages
- [ ] Nav links navigate correctly
- [ ] Mobile layout does not overflow or break at 375px

## 7. No regressions

- [ ] Home page (`/`) still renders
- [ ] `npm run build` completes without TypeScript errors
