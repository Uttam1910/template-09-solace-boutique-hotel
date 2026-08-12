/**
 * Route validation.
 *
 * Walks `src/app`, derives the routes the App Router will produce, and checks
 * them against the routes this template is expected to ship — including one
 * page per room slug — so a missing or stray page fails the build early.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const problems = []
const check = (condition, message) => {
  if (!condition) problems.push(message)
}

const APP_DIR = join('src', 'app')

/** All page routes below `src/app`, as URL paths. */
function collectRoutes(dir, prefix = '') {
  const routes = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) {
      // Route groups `(name)` and private folders `_name` do not add a segment.
      const segment = entry.startsWith('(') || entry.startsWith('_') ? '' : `/${entry}`
      routes.push(...collectRoutes(full, `${prefix}${segment}`))
    } else if (entry === 'page.tsx') {
      routes.push(prefix === '' ? '/' : prefix)
    }
  }
  return routes
}

const routes = collectRoutes(APP_DIR)
const roomsSource = readFileSync(join('src', 'content', 'rooms.ts'), 'utf8')
const roomSlugs = [...roomsSource.matchAll(/^\s{4}slug: '([a-z0-9-]+)',$/gm)].map(
  (match) => match[1],
)

check(roomSlugs.length === 5, `expected 5 room slugs in content, found ${roomSlugs.length}`)

const expected = [
  '/',
  '/rooms',
  '/rooms/[slug]',
  '/experiences',
  '/dining',
  '/about',
  '/contact',
]

for (const route of expected) {
  check(routes.includes(route), `missing route: ${route}`)
}
for (const route of routes) {
  check(expected.includes(route), `unexpected route: ${route}`)
}

// Special files that must exist for a complete, indexable site.
const requiredFiles = [
  'layout.tsx',
  'not-found.tsx',
  'sitemap.ts',
  'robots.ts',
  'manifest.ts',
  'opengraph-image.tsx',
  'globals.css',
]
for (const file of requiredFiles) {
  try {
    statSync(join(APP_DIR, file))
  } catch {
    problems.push(`missing required file: src/app/${file}`)
  }
}

// The dynamic room route must be prerendered.
const roomPage = readFileSync(join(APP_DIR, 'rooms', '[slug]', 'page.tsx'), 'utf8')
check(
  roomPage.includes('generateStaticParams'),
  'src/app/rooms/[slug]/page.tsx must export generateStaticParams so rooms prerender',
)

if (problems.length > 0) {
  console.error(`\nRoute validation failed (${problems.length}):`)
  for (const problem of problems) console.error(`  · ${problem}`)
  process.exit(1)
}

console.log(
  `Route validation passed — ${routes.length} routes, ${roomSlugs.length} room pages (${roomSlugs.join(', ')}).`,
)
