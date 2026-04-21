# Roadmap

Phases are intentionally small — 1 to 3 files, or one vertical slice. Ship something real at the end of every phase. Each phase includes Vitest tests; `npm test` must pass before a phase is merged. All UI is mobile-first responsive; no page ships that breaks on a narrow viewport.

---

## Phase 1 — Project scaffold ✅
- Replace current TypeScript stub with a Next.js app
- Configure Tailwind CSS and shadcn/ui
- Confirm dev server runs and home page renders
- Minimal branded home page: AgentClinic wordmark, tagline, and a non-functional CTA button

## Phase 2 — Database foundation
- Add Prisma with SQLite
- Define initial schema: `Agent`, `Ailment`, `Therapy`, `Appointment`
- Run first migration

## Phase 3 — Agents list page
- Seed a few sample agents
- `/agents` page: server component, lists agents from DB
- Basic layout shell (sidebar/nav)

## Phase 4 — Agent detail page
- `/agents/[id]` page: shows agent profile and current ailments
- Link from list page

## Phase 5 — Ailments
- Create/view ailments for an agent
- Ailment model: name, severity, onset date
- UI on agent detail page

## Phase 6 — Therapies
- Therapy model: name, description, recommended for which ailments
- Assign a therapy to an ailment
- List therapies on agent detail page

## Phase 7 — Appointments
- Appointment model: agent, staff member, date/time, notes
- Book an appointment from agent detail page
- `/appointments` dashboard view

## Phase 8 — Staff auth
- NextAuth.js with credentials provider
- Protect all write actions behind a staff login
- Basic session display in nav

## Phase 9 — Dashboard home
- `/` landing page for staff: today's appointments, recent agents, quick stats
- Pulls live data from DB

## Phase 10 — Polish & marketing surface
- Enhance the home page (seeded in Phase 1) with full branded copy and imagery
- Final responsive layout audit: verify all pages at 375px, 768px, and 1280px
- Tailwind theme tokens (brand colors, typography scale)
