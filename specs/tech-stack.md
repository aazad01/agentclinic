# Tech Stack

## Framework: Next.js (App Router)

Server-side TypeScript throughout. The App Router gives us React Server Components for fast, SEO-friendly pages and co-located API routes — one repo, one deployment.

## Layers

| Layer | Choice | Notes |
|---|---|---|
| Framework | Next.js 14+ (App Router) | Server components, server actions, API routes |
| Language | TypeScript (strict) | End-to-end type safety |
| Styling | Tailwind CSS + shadcn/ui | Utility-first, mobile-first CSS; responsive breakpoints (`sm:`, `md:`, `lg:`) used throughout; shadcn gives polished, accessible components out of the box |
| ORM | Prisma | Type-safe DB access; schema-as-source-of-truth |
| Database | SQLite (dev) → Postgres (prod) | Easy local setup; swap connection string for production |
| Validation | Zod | Runtime validation at API boundaries; integrates with Prisma and forms |
| Testing | Vitest | Fast unit and integration tests; `npm test` runs the suite |
| Auth | NextAuth.js | Staff login; role-based access for clinic employees |

## Rationale

- **Next.js** satisfies Mary's requirement for a reliable, popular TypeScript stack with a built-in dashboard pattern.
- **shadcn/ui + Tailwind** lets Steve get an attractive, modern UI without a heavy design system.
- **Prisma** keeps Susan's domain model (agents, ailments, therapies, appointments) explicit and refactorable.
- **SQLite → Postgres** keeps local dev frictionless while leaving a clear production upgrade path.

## Out of scope (for now)

- Background job queues
- Real-time features (WebSockets)
- Multi-tenancy
