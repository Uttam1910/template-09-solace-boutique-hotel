# SOLACE — boutique hotel website template

A small, premium website template for a boutique hotel or retreat, built with
Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.

Every route prerenders. There is no backend, no database, no CMS and no booking
engine — the reservation form is a demonstration that validates in the browser
and sends nothing anywhere.

**SOLACE is a fictional hotel.** The name, address, telephone number, prices and
all copy are invented for this template.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build      # production build (all routes static)
npm run start      # serve the production build
npm run verify     # lint, typecheck, content, routes, build, internal links
```

## What is in here

| Route             | Page                                                     |
| ----------------- | -------------------------------------------------------- |
| `/`               | Destination home page                                     |
| `/rooms`          | Editorial listing of the five rooms and suites            |
| `/rooms/[slug]`   | Five prerendered room pages                               |
| `/experiences`    | Five experiences as long editorial sections               |
| `/dining`         | Restaurant, breakfast, seasonal dinner, lounge            |
| `/about`          | The house, materials, hospitality principles, location    |
| `/contact`        | Address, arrival, contact form and reservation enquiry    |
| 404               | Designed, `noindex`                                       |

Also generated: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest` and a
static `/opengraph-image`.

## Editing the content

All copy lives in `src/content` — nothing marketing-related sits inside a page
component.

```
src/content/
  types.ts        shared types, including the Artwork shape
  site.ts         hotel name, location, contact details, demo notice
  navigation.ts   header and footer navigation
  home.ts         every home page section
  rooms.ts        five rooms with facts, amenities, gallery, atmosphere
  experiences.ts  five experiences
  dining.ts       four venues and the kitchen philosophy
  about.ts        story, materials, principles, location, facts
  contact.ts      arrival information and form intros
```

Adding a room to `rooms.ts` creates its page, its listing entry, its sitemap
entry and its "next room" link automatically.

## Artwork

The repository needs no external images. Every picture is an `Artwork` entry:

```ts
{
  scene: 'valley',            // one of ten deterministic local scenes
  seed: 'home-hero-valley',   // same seed, same picture, every time
  imageAlt: 'A terraced limestone valley at first light',
}
```

Without an `image`, the `<Artwork>` component draws the scene as inline SVG,
painted with the `--art-*` custom properties so it repaints for the dark theme.
Scenes available: `valley`, `terrace`, `courtyard`, `room`, `pool`, `canopy`,
`table`, `bath`, `stone`, `night`.

To use real photography, add `image` to the same entry:

```ts
{
  scene: 'valley',
  seed: 'home-hero-valley',
  image: '/photography/valley.jpg',   // or a remote URL
  imageAlt: 'A terraced limestone valley at first light',
}
```

It then renders through `next/image`. **No component changes are required.**
Remote hosts need an entry in `images.remotePatterns` in `next.config.ts`.

## Theme

Light and dark are two designed palettes, not an inversion: light is warm ivory,
limestone and muted brass; dark is warm black, sunk stone and bronze. The theme
is stored on `<html data-theme>` and applied by a small blocking script in
`ThemeScript.tsx`, so there is no flash on first load, and the preference
persists across navigation and reloads.

Without JavaScript the site stays on the light palette — the toggle and the
system-preference check both need scripting.

## Accessibility notes

- Skip link is the first keyboard target on every page
- One `h1` per page, no skipped heading levels, `main`/`nav`/`footer` landmarks
- Mobile drawer: `aria-expanded`, focus moved in and returned, Escape to close,
  body scroll lock, the rest of the page marked `inert`
- Forms report errors with `aria-describedby`, focus the first invalid field,
  and move focus to the confirmation
- `prefers-reduced-motion` disables transitions and smooth scrolling
- All content is present without JavaScript; nothing is revealed by animation

## Verification

`npm run verify` runs, in order:

1. `eslint .`
2. `tsc --noEmit`
3. `scripts/verify-content.mjs` — compiles `src/content` and asserts the shape of
   every room, experience, venue and artwork entry, and that no placeholder copy
   survives
4. `scripts/verify-routes.mjs` — derives routes from `src/app` and compares them
   with the routes this template is expected to ship
5. `next build`
6. `scripts/verify-links.mjs` — reads the prerendered HTML and checks every
   internal link and anchor, plus one `h1`, a `main` landmark and a canonical
   link per page

## Stack

`next` · `react` · `react-dom` · `lucide-react` (icons only). No UI library, no
animation library, no state-management library.
