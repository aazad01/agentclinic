---
title: MVP
branch: mvp
date: 2026-04-21
status: planning
---

# MVP — Implementation Plan

> Groups are ordered by dependency. Phases 1 and 2 must be merged before starting here. Each group must pass `npm test` before moving on.

---

## Phase 3 — Therapies

### Group 1 — Schema

1. Add `Therapy` model and `AilmentTherapy` join table to `prisma/schema.prisma`
2. Run migration: `npx prisma migrate dev --name add-therapies`
3. Add 3+ seed therapies to `prisma/seed.ts`; re-run seed

### Group 2 — UI

4. Add "Treatment plan" section to `app/(clinic)/agents/[id]/page.tsx`
5. List assigned therapies (name, description, assigned date)
6. "+ Prescribe therapy" inline form — server action with Zod validation
7. Therapy select pulls from DB; empty state when no therapies exist
8. Empty state: "No therapies prescribed yet"

### Group 3 — Tests

9. Vitest unit tests for therapy Zod schema
10. `npm test` passes

---

## Phase 4 — Appointments

### Group 4 — Schema

11. Add `Appointment` model to `prisma/schema.prisma`
12. Run migration: `npx prisma migrate dev --name add-appointments`
13. Add seed appointments to `prisma/seed.ts`; re-run seed

### Group 5 — Book form

14. "+ Book session" inline form on agent detail page — server action
15. Fields: staffName (text), scheduledAt (date + time), notes (textarea, optional)
16. Zod validation; `z.coerce.date()` for scheduledAt
17. On success: form clears, page revalidates

### Group 6 — Appointments dashboard

18. Add "Appointments" link to sidebar nav
19. `app/(clinic)/appointments/page.tsx` — server component
20. Lists all appointments sorted by `scheduledAt`, grouped by date
21. Page heading: "Upcoming sessions"; empty state: "No sessions booked"
22. Each row shows agent name (linked), staff name, time, and notes snippet

### Group 7 — Tests

23. Vitest unit tests for appointment Zod schema
24. `npm test` passes

---

## Phase 5 — Staff auth

### Group 8 — NextAuth setup

25. Install `next-auth`
26. Create `app/api/auth/[...nextauth]/route.ts` with credentials provider
27. Store staff username + password in `.env` (`STAFF_USERNAME`, `STAFF_PASSWORD`)
28. Add `NEXTAUTH_SECRET` to `.env`

### Group 9 — Login page

29. `app/login/page.tsx` — branded, mobile-first login form
30. On success redirects to `/`; on failure shows inline error

### Group 10 — Protect writes

31. Wrap all server actions with a session check; redirect to `/login` if unauthenticated
32. Read pages (`/agents`, `/agents/[id]`, `/appointments`) remain public

### Group 11 — Nav session display

33. Show logged-in staff name and sign-out button in sidebar nav when session is active
34. Sign-out clears session and redirects to `/login`

### Group 12 — Tests

35. Vitest unit tests for auth helper (session check logic)
36. `npm test` passes

---

## Phase 6 — Dashboard home

### Group 13 — Widgets

37. Create `app/(clinic)/dashboard/page.tsx` — staff dashboard (server component inside clinic route group)
38. "Today's sessions" widget — query appointments where `scheduledAt` date = today
39. "Recent patients" widget — last 5 agents by `createdAt`
40. "Quick stats" widget — total agents, open ailments, active therapies (counts)
40a. Add "Dashboard" link to sidebar nav pointing to `/dashboard`
40b. After login, redirect to `/dashboard` (not `/`)

### Group 14 — Layout

41. Three-column grid on desktop (`lg:grid-cols-3`), single column on mobile
42. Each widget is a shadcn Card component

### Group 15 — Tests

43. Vitest unit tests for any dashboard query helpers
44. `npm test` passes

---

## Phase 7 — Polish & marketing

### Group 16 — Theme tokens

45. Define brand color, accent, heading font, body font tokens in the `@theme` block of `app/globals.css` (Tailwind v4 — no `tailwind.config.ts`)
46. Apply tokens consistently across all pages (replace any hardcoded color classes)

### Group 17 — Home page copy & imagery

47. Build `app/page.tsx` as the public marketing landing page: headline, tagline, CTA ("Book an appointment") linking to `/login`
48. Add any imagery/illustrations to `public/`

### Group 18 — Responsive audit

49. Verify every page at 375px, 768px, 1280px — fix any layout breaks
50. Verify consistent severity badge colors and status badge colors across all pages

### Group 19 — Final tests

51. `npm run build` completes without TypeScript errors
52. `npm test` passes with no failures
