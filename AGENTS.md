# AGENTS.md

Instructions for AI coding assistants (Claude Code, GitHub Copilot, Codex…) working on this repository.

## Project

New website for the Planeurs d'Ille-et-Vilaine glider association, replacing the Joomla site at planeur35.org.
Bilingual: French by default (`/fr`), English (`/en`). Main goal: attract new members.
Content is edited by non-technical volunteers in Sanity Studio, so prefer making content editable in Sanity over hardcoding it.

Read these when a task touches their topic, instead of guessing:

- `docs/MANUEL-TECHNIQUE.md`: architecture, where each page's content lives, update recipes, known issues
- `docs/GUIDE-CONTRIBUTEUR.md`: contributor workflow (Studio, Git, pull requests), written for beginners

## Stack

- Next.js 15 App Router, React 19, TypeScript (`strict`), path alias `@/*` → `src/*`
- Tailwind CSS 4; design tokens in `src/app/globals.css` (`@theme`)
- next-intl 4 for routing and UI strings
- Sanity v4, Studio embedded at `/studio`, project `8mup540n`, single dataset `production`
- Hosted on Vercel: every push to `main` deploys to production; every branch gets a preview URL
- Resend for the contact form, Leaflet + OpenStreetMap for the map

## Commands

```bash
npm run dev     # http://localhost:3000/fr, Studio at /studio
npm run lint    # ESLint (next/core-web-vitals + next/typescript)
npm run build   # production build, the same one Vercel runs
```

There is no test suite. GitHub Actions (`.github/workflows/ci.yml`) runs lint, `tsc --noEmit` and the build on every pull request and on `main`, with logs anyone can read. A change is verified when `npm run lint` and `npm run build` pass and the affected pages look right in `npm run dev` at `/fr` and `/en`, on desktop and at ~375 px wide.

Do not run anything in `scripts/` unless explicitly asked: they write to the production Sanity dataset and need `SANITY_WRITE_TOKEN`.

## Where things are

```text
src/app/[locale]/          one folder per page (French paths: club, planeurs, adherer, decouvrir, actualites, recits…)
src/app/[locale]/contact/actions.ts   server action that sends the contact form through Resend
src/app/studio/            embedded Sanity Studio
src/components/layout/     Header (top bar + full menu), Footer, LanguageToggle, navItems.ts (menu entries, club anchors)
src/components/ui/         PageHero, SitePageHero, Section, Kicker, SanityPhoto, SkyVisual, HeroSlideshow, NewsRow, Button, TextLink, Gallery, Map, ContactForm…
src/lib/sanity/            client, fetch (sanityFetch), queries (all GROQ), types, image (urlFor), imageLoader, localize
src/lib/format.ts          dates in the club's time zone
src/lib/metadata.ts        buildMetadata(): title, Open Graph, canonical, hreflang
src/i18n/                  routing.ts (translated pathnames), navigation.ts, request.ts
src/messages/fr.json, en.json   UI strings
sanity/schemas/            content model: article, event, galleryImage, siteSettings, clubPage, clubHistory, aircraft, tariff, flightStory…
sanity/schemas/fields.ts   localizedString/Text/Blocks and photoField helpers for new fields
sanity/sanity.config.ts    Studio menu (French), singletons
```

## Rules

### Next.js and React

- Components are Server Components by default. Add `'use client'` only for state, effects, event handlers or browser APIs.
- In Next.js 15, `params` is a Promise: `const { locale } = await params;`, then call `setRequestLocale(locale)` in every page and layout.
- Every page exports `generateMetadata` built with `buildMetadata()` from `@/lib/metadata`.
- No serif font on the site: `font-serif` is kept as a class name but `--font-serif` (globals.css) is the system sans-serif stack. Short texts add `font-normal` (titles are light, weight 300).
- The acronym « PIV » and the word « club » are not shown to visitors: use « Planeurs d’Ille-et-Vilaine » (`common.clubName`) and « association ». Technical names (`clubPage`, `/club` key) stay.
- The French and English URL of the association page is `/association` and `/the-association`; the internal key stays `/club`.
- The header is a single slim row: logo, name, main navigation (from 1280 px: `xl`), language, menu button, then the small orange `FlightCta` booking button on the far right (label only, no prices). Below 1280 px the full menu replaces the main navigation.
- Studio list entries show « ⚠ Version anglaise à faire » when the English title is missing (`sanity/schemas/translationStatus.ts`).
- The Webcam and Gallery pages are off unless `showWebcamPage` / `showGalleryPage` are ticked in Studio (Réglages du site → Pages optionnelles): `lib/optionalPages.ts` feeds the menu, the footer and the sitemap, and each page calls `notFound()` while off.
- The association history has its own page (`/histoire`), only in the full menu and the footer. It is hidden while `clubHistory` is empty: `hasHistoryContent` in `lib/optionalPages.ts` feeds the menu, the footer, the sitemap, and the page itself (`notFound()`).
- Page headers use `SitePageHero` with the page's `PageHeroKey`, so the header photo comes from Studio (Réglages du site → Photos d’en-tête). A new page also needs its key in `PageHeroKey` (`src/lib/sanity/types.ts`) and in `HERO_PAGES` (`sanity/schemas/siteSettings.ts`).
- Leaflet must stay behind `next/dynamic` with `ssr: false` (`Map.tsx` loads `MapInner.tsx`).
- Use `next/image` (or `SanityPhoto` for a Sanity photo that fills a frame). Build Sanity image URLs with `urlFor()` from `@/lib/sanity/image`. `imageLoader.ts` lets Sanity's CDN resize images instead of the host.
- One default-exported function component per file, PascalCase file name, props typed with an `XxxProps` interface. Import with the `@/` alias.

### Styling

- Tailwind utility classes only; no new CSS files. Use `clsx` for conditional classes.
- The design comes from Georges's Site_WEB: sky palette tokens (`bg-ciel`, `bg-horizon`, `bg-nuit`, `text-azur`, `text-altitude`) plus Tailwind's `sky-*` and `slate-*`, serif titles (`font-serif`), small spaced capitals (`Kicker`), square corners. No raw hex colors.
- Long text from Sanity is styled by `.prose-piv` in `globals.css` (through `PortableText`).
- Mobile first. Tap targets at least 44 px, visible keyboard focus, `alt` text on every image.

### Internationalisation

- Never hardcode UI text in components. Add the key to both `src/messages/fr.json` and `src/messages/en.json`; the two files must keep exactly the same keys.
- French copy uses proper accents (é, è, à, ç). Some existing strings lack them; fix those you touch.
- Internal links: import `Link`, `redirect`, `useRouter` from `@/i18n/navigation`, never from `next/link`. Link to the French pathname (`/adherer`, or `{ pathname: '/club', hash: 'formation' }`); next-intl translates it.
- A new page also needs: its pathname and English slug in `src/i18n/routing.ts`, an entry in `src/components/layout/navItems.ts` (used by the header, the full menu and the footer), and a line in `src/app/sitemap.ts`. When a page moves, add a redirect from the old path in `next.config.ts`.

### Sanity

- Changing the content model goes in this order: `sanity/schemas/<type>.ts` (`defineType`, `defineField`) → `sanity/schemas/index.ts` → `src/lib/sanity/types.ts` → query in `src/lib/sanity/queries.ts` → page.
- Bilingual fields are objects `{ fr, en }`; build new ones with the helpers in `sanity/schemas/fields.ts` (French required where needed, English optional). Read them with `localize(field, locale)`, which falls back to French when `en` is empty.
- Read Sanity through `sanityFetch(query, fallback, params)` from `@/lib/sanity/fetch`: it returns the fallback when Sanity is empty or unreachable, so pages still render. Show an `EmptyState` when there is nothing yet.
- Studio labels and descriptions are in French: editors are French-speaking volunteers. Values read by the site (`section`, `offer`, `ageCategory`, link `group`) must not be renamed.
- Any page that reads Sanity must `export const revalidate = 60`. Without it the page is frozen at build time and Studio edits only appear after the next deploy.
- Never rename or remove an existing schema field without a migration plan: editors' content would disappear from the site. Adding fields is safe.
- The read client uses the CDN without a token, so drafts are never visible on the site.

### Security and data

- Never commit, print or paste secrets. `.env.local` is gitignored. Variables: `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `RESEND_API_KEY`, `CONTACT_EMAIL`; the same ones are set in Vercel.
- No personal data about club members (phone numbers, addresses, licence numbers) in the code.
- Keep contact form validation in the server action, not only in the browser.

### Git

- `main` is production. Never commit directly to `main` and never force-push it.
- Work on a branch named `type/topic`, with type `contenu`, `fix`, `feat` or `docs` (for example `fix/menu-mobile`), then open a pull request.
- `npm run lint` and `npm run build` must pass before opening a pull request.
- Commit messages: English, imperative mood, under 72 characters. Pull request descriptions can be in French.
- Keep pull requests small: one topic per branch.

### Language

- Site copy: French first, always with its English translation.
- Code, identifiers and code comments: English.
- Documentation in `docs/`: French.

## Known issues

Fix these only when the task is about them; otherwise mention them if they are relevant.

- Prices, club pages, history, flight stories, agenda, key figures and useful links now come from Sanity and are still empty: the pages show "Bientôt ici" until they are entered in the Studio. Real trial flight prices: 170 € (adult) and 130 € (under 18).
- The contact page map falls back to coordinates 47.885, -1.688 when `siteSettings.aerodromeCoordinates` is empty. Unconfirmed. The club page no longer shows a map: the club does not want to publish its exact location.
- `src/lib/email.ts` sends from `onboarding@resend.dev`, which only delivers to the Resend account owner until planeur35.org is verified in Resend.
- WeGlide club ID: the seed uses 271, the old site links to 1221. Unconfirmed.
- `scripts/seed-fleet.ts` and `scripts/upload-fleet-images.ts` hardcode the project ID.
