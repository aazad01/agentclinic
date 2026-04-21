# Phase 1 — Project Scaffold: Validation

Phase 1 is complete and ready to merge when all of the following pass.

## Automated checks

- [ ] `npm run build` exits 0 with no TypeScript errors
- [ ] No `any` types introduced (strict mode enforced in `tsconfig.json`)

## Manual checks

- [ ] `npm run dev` starts without errors and serves on `localhost:3000`
- [ ] Home page loads in a modern browser (Chrome/Firefox/Safari latest)
- [ ] Tailwind utility classes apply correctly (verify via browser devtools)
- [ ] shadcn/ui is initialised: `components/ui/` exists and `lib/utils.ts` is present
- [ ] `.next/` build cache is not committed (covered by `.gitignore`)
- [ ] `src/` directory and old `index.ts` stub are gone

## Definition of done

The repo contains a running Next.js 15 app with Tailwind and shadcn/ui wired up, the dev server renders a home page, and the build is clean. No domain logic or content is required at this stage.
