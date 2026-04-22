---
title: MVP
branch: mvp
date: 2026-04-21
status: planning
---

# MVP — Validation Criteria

All criteria must be met before the MVP branch is merged to main.

---

## Phase 3 — Therapies

- [ ] `npx prisma migrate dev` runs without error on a clean checkout after Phase 2
- [ ] Seed includes at least 3 therapies
- [ ] "Treatment plan" section appears on agent detail page
- [ ] Assign-therapy form submits successfully, clears on success, and shows the new therapy immediately
- [ ] Submitting invalid input shows an inline error; no crash
- [ ] "No therapies prescribed yet" shown when agent has none
- [ ] Page renders correctly at 375px, 768px, 1280px
- [ ] `npm test` passes

---

## Phase 4 — Appointments

- [ ] Migration runs cleanly after Phase 3
- [ ] Seed includes appointments across multiple agents
- [ ] "+ Book session" form on agent detail page works end-to-end
- [ ] `z.coerce.date()` correctly parses datetime string from form input
- [ ] Form clears on success; inline error on invalid input
- [ ] `/appointments` page renders all appointments sorted by `scheduledAt`
- [ ] Appointments grouped by date with correct headings
- [ ] "No sessions booked" empty state renders without crash
- [ ] "Appointments" link in sidebar nav navigates correctly
- [ ] Page renders correctly at 375px, 768px, 1280px
- [ ] `npm test` passes

---

## Phase 5 — Staff auth

- [ ] `/login` page renders and accepts credentials from `.env`
- [ ] Invalid credentials show an inline error without crashing
- [ ] Successful login redirects to `/`
- [ ] All server actions reject unauthenticated calls and redirect to `/login`
- [ ] Read pages (`/agents`, `/agents/[id]`, `/appointments`) load without a session
- [ ] Sidebar shows staff name and sign-out button when logged in
- [ ] Sign-out clears session and redirects to `/login`
- [ ] `npm test` passes

---

## Phase 6 — Dashboard home

- [ ] `/dashboard` renders the staff dashboard (not a 404)
- [ ] "Today's sessions" widget shows only appointments with today's date
- [ ] "Recent patients" widget shows last 5 agents by `createdAt`
- [ ] "Quick stats" counts are accurate against seeded data
- [ ] Three-column layout on desktop; single column on mobile (375px)
- [ ] Each widget is a distinct, legible card
- [ ] "Dashboard" link in sidebar nav navigates to `/dashboard`
- [ ] After login, user is redirected to `/dashboard`
- [ ] `npm test` passes

---

## Phase 7 — Polish & marketing

- [ ] Brand color, accent, heading font, and body font tokens defined in the `@theme` block of `app/globals.css`
- [ ] No hardcoded color classes remain that contradict the theme tokens
- [ ] `/` is the public landing page with branded copy and a CTA linking to `/login`
- [ ] Severity badges use consistent colors across agent detail and appointments pages
- [ ] Status badges use consistent colors with tooltips on agent list and detail pages
- [ ] Every page passes the responsive audit at 375px, 768px, and 1280px with no overflow or broken layout
- [ ] `npm run build` completes without TypeScript errors
- [ ] `npm test` passes with no failures

---

## Final gate

- [ ] All phase checklists above are complete
- [ ] `npm run build` clean
- [ ] `npm test` green
- [ ] Manual smoke test: open a seeded agent → add an ailment → prescribe a therapy → book a session → navigate to `/dashboard` → verify counts update
