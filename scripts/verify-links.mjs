/**
 * Internal link validation, run against the production build output.
 *
 * Reads every prerendered HTML file in `.next/server/app`, collects internal
 * hrefs and ids, and fails if a link points at a route that was not built or
 * at an anchor that does not exist on the target page.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const BUILD_DIR = join('.next', 'server', 'app')

if (!existsSync(BUILD_DIR)) {
  console.error('No build output found. Run `npm run build` before verify:links.')
  process.exit(1)
}

function collectHtml(dir) {
  const files = []
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry)
    if (statSync(full).isDirectory()) files.push(...collectHtml(full))
    else if (entry.endsWith('.html')) files.push(full)
  }
  return files
}

const htmlFiles = collectHtml(BUILD_DIR)
if (htmlFiles.length === 0) {
  console.error('Build output contains no prerendered HTML — routes are not static.')
  process.exit(1)
}

/** `.next/server/app/rooms/stone-suite.html` -> `/rooms/stone-suite` */
const toRoute = (file) => {
  const path = relative(BUILD_DIR, file).replace(/\.html$/, '').split(sep).join('/')
  return path === 'index' ? '/' : `/${path}`
}

const pages = new Map()
for (const file of htmlFiles) {
  pages.set(toRoute(file), readFileSync(file, 'utf8'))
}

// Routes that exist but are not prerendered as HTML files.
const generated = new Set(['/sitemap.xml', '/robots.txt', '/manifest.webmanifest', '/icon.svg'])
const known = new Set([...pages.keys(), ...generated])

const problems = []
for (const [route, html] of pages) {
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]))
  const hrefs = new Set([...html.matchAll(/\shref="(\/[^"]*)"/g)].map((match) => match[1]))

  for (const href of hrefs) {
    // Ignore build assets served from /_next.
    if (href.startsWith('/_next/')) continue
    const [path, hash] = href.split('#')
    const target = path === '' ? route : path

    if (!known.has(target)) {
      problems.push(`${route} -> ${href} (no such route)`)
      continue
    }
    if (hash) {
      const targetHtml = pages.get(target)
      const targetIds = targetHtml
        ? new Set([...targetHtml.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]))
        : ids
      if (!targetIds.has(hash)) problems.push(`${route} -> ${href} (no such anchor)`)
    }
  }
}

// Every page must carry the essentials. Next's built-in global error boundary
// renders its own minimal document and is not one of this template's pages.
for (const [route, html] of pages) {
  if (route === '/_global-error') continue
  const headings = [...html.matchAll(/<h1[\s>]/g)].length
  if (headings !== 1) problems.push(`${route} has ${headings} <h1> elements, expected exactly 1`)
  if (!html.includes('id="main-content"')) problems.push(`${route} is missing the main landmark`)
  if (!/<link rel="canonical"/.test(html)) problems.push(`${route} is missing a canonical link`)
}

if (problems.length > 0) {
  console.error(`\nLink validation failed (${problems.length}):`)
  for (const problem of problems) console.error(`  · ${problem}`)
  process.exit(1)
}

console.log(
  `Link validation passed — ${pages.size} prerendered pages, all internal links and anchors resolve.`,
)
