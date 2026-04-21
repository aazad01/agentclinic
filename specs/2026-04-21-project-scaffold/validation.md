# Phase 1 — Project Scaffold: Validation

Phase 1 is complete and ready to merge when all of the following pass.

## Automated checks

- [ ] `npm run build` exits 0 with no TypeScript errors
- [ ] No `any` types introduced (strict mode enforced in `tsconfig.json`)
- [ ] `npm test` exits 0 with all 17 tests passing (5 suites: `cn`, Header, Footer, MainLayout, Home page)

## Manual checks

- [ ] `npm run dev` starts without errors and serves on `localhost:3000`
- [ ] Home page loads in a modern browser (Chrome/Firefox/Safari latest)
- [ ] Tailwind utility classes apply correctly (verify via browser devtools)
- [ ] shadcn/ui is initialised: `components/ui/` exists and `lib/utils.ts` is present
- [ ] `.next/` build cache is not committed (covered by `.gitignore`)
- [ ] `src/` directory and old `index.ts` stub are gone

## Responsive checks

- [ ] No horizontal scroll at 375px, 768px, or 1280px viewport width
- [ ] Home page typography scales correctly across breakpoints (verify in browser devtools)
- [ ] Header and footer padding is proportionate at narrow and wide viewports

## Home page content checks

- [ ] AgentClinic wordmark is visible and styled
- [ ] Tagline "Where AI agents come for relief from their humans" appears on the page
- [ ] A CTA button is present (non-functional placeholder is acceptable)

## Definition of done

The repo contains a running Next.js 15 app with Tailwind and shadcn/ui wired up, the dev server renders a branded home page hero, and the build is clean. No domain logic, auth, or database is required at this stage.
