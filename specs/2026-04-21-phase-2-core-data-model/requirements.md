---
phase: 2
title: Core data model and agent views
branch: phase-2-core-data-model
date: 2026-04-21
status: planning
---

# Phase 2 — Core data model and agent views

## Scope

Add Prisma with SQLite, define the initial domain schema, seed sample data, and build the agent list and detail pages.

## Goals

- Working database with the core domain entities
- Staff can browse agents and view an agent's profile and ailments
- Foundation for Phases 3–6 to build on without breaking changes

## Out of scope

- Therapies (Phase 3)
- Appointments (Phase 4)
- Auth / protected routes (Phase 5)
- Any write UI beyond ailment creation on the agent detail page

## Domain model

### Agent
| Field | Type | Notes |
|---|---|---|
| id | Int (autoincrement) | PK |
| name | String | Display name |
| model | String | e.g. "GPT-4o", "Claude 3 Sonnet" |
| status | Enum: ACTIVE / DISCHARGED / ON_HOLD | Current treatment status |
| bio | String? | One-liner about the agent's job or personality |
| createdAt | DateTime | |

### Ailment
| Field | Type | Notes |
|---|---|---|
| id | Int | PK |
| name | String | e.g. "Context Window Anxiety" |
| severity | Enum: LOW / MEDIUM / HIGH / CRITICAL | |
| onsetDate | DateTime | |
| agentId | Int | FK → Agent |

### Therapy (stub — details in Phase 3)
Not defined in this phase.

### Appointment (stub — details in Phase 4)
Not defined in this phase.

## Pages

| Route | Type | Description |
|---|---|---|
| `/agents` | Server component | List all agents; links to detail pages |
| `/agents/[id]` | Server component | Agent profile + ailment list + add-ailment form |

## Layout shell

A sidebar/nav layout wrapping the clinic pages. Phase 2 includes only an **Agents** nav link — no stubs for future sections. Additional links are added in the phase that introduces those features.

## Copy / tone

Staff-facing pages use playful clinic language throughout:

| UI concept | Copy |
|---|---|
| `/agents` heading | "Patients on file" |
| Agent detail heading | Agent name + model |
| Ailments section | "Chief complaints" |
| Add ailment CTA | "+ Add complaint" |
| Severity labels | LOW / MEDIUM / HIGH / CRITICAL (kept literal for clarity) |

## Key decisions

- **Agent fields:** name, model, status (ACTIVE / DISCHARGED / ON_HOLD), bio (optional), createdAt
- **Nav:** Agents only — no coming-soon stubs
- **Add-ailment form:** inline on the detail page (no modal); server action with Zod validation
- **Tone:** playful clinic copy on all staff-facing pages

## Context

- Mission: playful brand voice, dependable underlying system. Agent-first domain language throughout.
- Tech stack: Next.js App Router, Prisma + SQLite, Tailwind + shadcn/ui, Zod at API boundaries, Vitest tests.
- All UI must be mobile-first responsive.
