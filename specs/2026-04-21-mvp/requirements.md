---
title: MVP
branch: mvp
date: 2026-04-21
status: planning
---

# MVP — AgentClinic

## What this is

The MVP is the complete, shippable version of AgentClinic: every core workflow functional, staff auth in place, a live dashboard, and a polished public-facing home page. Phases 1 and 2 are already specced separately; this document covers Phases 3–7.

## Phases in scope

| Phase | Name | Core deliverable |
|---|---|---|
| 3 | Therapies | Assign therapies to ailments; list on agent detail page |
| 4 | Appointments | Book appointments; `/appointments` dashboard |
| 5 | Staff auth | Credentials login via NextAuth; protect all writes |
| 6 | Dashboard home | Staff landing page with live stats |
| 7 | Polish & marketing | Branded home page, theme tokens, full responsive audit |

## Out of scope for MVP

- Background job queues
- Real-time features (WebSockets, live updates)
- Multi-tenancy
- Role-based permissions beyond a single staff role

---

## Phase 3 — Therapies

### Domain model

**Therapy**
| Field | Type | Notes |
|---|---|---|
| id | Int (autoincrement) | PK |
| name | String | e.g. "Prompt Detox", "Context Reset" |
| description | String? | What the therapy involves |
| createdAt | DateTime | |

**AilmentTherapy** (join table)
| Field | Type | Notes |
|---|---|---|
| ailmentId | Int | FK → Ailment |
| therapyId | Int | FK → Therapy |
| assignedAt | DateTime | |

### Pages / UI

- Therapies are displayed **per ailment** — each ailment card on the agent detail page shows its assigned therapies as inline badges; there is no separate flat therapy list per agent
- "+ Prescribe therapy" inline form sits inside each ailment card; selects from the full therapy list in DB
- Seed at least 3 therapies in `prisma/seed.ts`

### Copy
| Concept | Copy |
|---|---|
| Prescribe CTA | "+ Prescribe therapy" |
| Therapy badge | therapy name |
| Empty (ailment has none) | no badge shown; form still available |

---

## Phase 4 — Appointments

### Domain model

**Appointment**
| Field | Type | Notes |
|---|---|---|
| id | Int (autoincrement) | PK |
| agentId | Int | FK → Agent |
| staffName | String | Free-text staff member name (pre-auth) |
| scheduledAt | DateTime | Date + time of appointment |
| notes | String? | Optional session notes |
| createdAt | DateTime | |

### Pages / UI

- Book-appointment form on agent detail page (inline, server action)
- `/appointments` — dashboard listing all upcoming appointments, sorted by `scheduledAt`, grouped by date
- Link to `/appointments` in sidebar nav

### Copy
| Concept | Copy |
|---|---|
| Book CTA | "+ Book session" |
| Dashboard heading | "Upcoming sessions" |
| Empty state | "No sessions booked" |

---

## Phase 5 — Staff auth

### Approach

- NextAuth.js with credentials provider (username + password)
- Single hardcoded staff account for MVP (credentials stored in `.env`)
- Auth protection is enforced at the middleware layer: unauthenticated POST requests are redirected to `/login`; server actions do not each re-check session individually
- Read-only pages (`/agents`, `/agents/[id]`, `/appointments`, `/dashboard`) accessible without login for demo/conference purposes
- After login, redirect to `/dashboard`
- Session displayed in sidebar nav (staff name + sign-out button)

### Pages / UI

- `/login` — simple form, branded, mobile-first
- Nav shows logged-in staff name and sign-out when authenticated
- Forms on public pages render visually but POST actions redirect to `/login` if no session

---

## Phase 6 — Dashboard home

### Page: `/dashboard`

Staff-facing live dashboard. Authenticated route within the `(clinic)` layout group.
`/` remains the public landing page (see Phase 7).

### Widgets

| Widget | Data source |
|---|---|
| Today's sessions | Appointments where `scheduledAt` is today |
| Recent patients | Last 5 agents by `createdAt` |
| Quick stats | Total agents, open ailments (not discharged), active therapies |

### Layout

Three-column grid on desktop, single column on mobile.

---

## Phase 7 — Polish & marketing surface

### Tasks

- Full branded `/` landing page: copy, imagery, and a "Book an appointment" CTA linking to `/login` (replaces the Phase 1 placeholder)
- Tailwind theme tokens: brand colors, typography scale defined in `app/globals.css` (`@theme` block — Tailwind v4 convention; there is no `tailwind.config.ts` in this project)
- Final responsive audit: every page verified at 375px, 768px, and 1280px
- Consistent severity and status badge colors/icons across all pages

### Theme decisions

To be finalized during implementation, but must include:
- Primary brand color
- Accent color
- Heading and body font tokens

---

## Key decisions

- **Home page split:** `/` is the public marketing landing page; `/dashboard` is the authenticated staff dashboard
- **Auth scope:** Read pages and `/dashboard` are public for demo/conference use; only POSTs/writes are protected via middleware
- **Auth mechanism:** Server actions each call `requireAuth()` and return an inline auth error when there is no session; middleware separately protects `/dashboard` with a hard redirect to `/login`
- **Staff model:** Single hardcoded staff user in `.env` — no staff DB table in MVP
- **Appointments pre-auth:** `staffName` is a free-text field in Phase 4; Phase 5 replaces it with the session user
- **Therapy display:** Per-ailment (not a flat per-agent list) — matches the `AilmentTherapy` join table structure
- **Theme tokens location:** `app/globals.css` `@theme` block (Tailwind v4); no `tailwind.config.ts`
- **Phase 7 is a hard MVP gate:** The app does not ship without the responsive audit, theme tokens, and full `/` landing page
