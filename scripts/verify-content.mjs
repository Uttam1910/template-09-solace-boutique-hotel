/**
 * Content validation.
 *
 * Compiles `src/content` with the TypeScript compiler already in the project,
 * imports the result and asserts the invariants the pages rely on: every room
 * is complete, slugs are unique, artwork has alt text, and no placeholder copy
 * has been left behind.
 */
import { execFileSync } from 'node:child_process'
import { mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'

const problems = []
const check = (condition, message) => {
  if (!condition) problems.push(message)
}

const outDir = mkdtempSync(join(tmpdir(), 'solace-content-'))

try {
  execFileSync(
    process.execPath,
    [
      join('node_modules', 'typescript', 'bin', 'tsc'),
      'src/content/types.ts',
      'src/content/site.ts',
      'src/content/navigation.ts',
      'src/content/home.ts',
      'src/content/rooms.ts',
      'src/content/experiences.ts',
      'src/content/dining.ts',
      'src/content/about.ts',
      'src/content/contact.ts',
      '--outDir',
      outDir,
      '--module',
      'esnext',
      '--target',
      'es2022',
      '--moduleResolution',
      'bundler',
      '--skipLibCheck',
    ],
    { stdio: 'inherit' },
  )

  const load = async (name) => import(pathToFileURL(join(outDir, `${name}.js`)).href)

  const { site } = await load('site')
  const { rooms } = await load('rooms')
  const { experiences } = await load('experiences')
  const { diningVenues } = await load('dining')
  const { primaryNav, footerNav, reserveCta } = await load('navigation')
  const home = await load('home')
  const about = await load('about')

  /* -------------------------------------------------------------- site */
  check(typeof site.name === 'string' && site.name.length > 0, 'site.name is empty')
  check(site.url.startsWith('https://'), 'site.url must be an absolute https URL')
  check(site.contact.email.includes('@'), 'site.contact.email is not an email address')

  /* ------------------------------------------------------------- rooms */
  check(rooms.length === 5, `expected 5 rooms, found ${rooms.length}`)
  const slugs = new Set()
  for (const room of rooms) {
    const where = `room "${room.slug}"`
    check(/^[a-z0-9-]+$/.test(room.slug), `${where}: slug must be kebab-case`)
    check(!slugs.has(room.slug), `${where}: duplicate slug`)
    slugs.add(room.slug)
    for (const field of ['name', 'category', 'short', 'price', 'priceNote', 'size', 'occupancy', 'bed', 'view']) {
      check(typeof room[field] === 'string' && room[field].trim() !== '', `${where}: ${field} is empty`)
    }
    check(room.description.length >= 2, `${where}: needs at least two description paragraphs`)
    check(room.amenities.length >= 4, `${where}: needs at least four amenities`)
    check(room.highlights.length >= 2, `${where}: needs at least two highlights`)
    check(room.gallery.length >= 3, `${where}: needs at least three gallery items`)
    check(room.price.includes('€'), `${where}: price should be a display value`)
    check(
      typeof room.atmosphere?.title === 'string' && room.atmosphere.title.trim() !== '',
      `${where}: atmosphere.title is empty`,
    )
  }

  /* ------------------------------------------------------- experiences */
  check(experiences.length === 5, `expected 5 experiences, found ${experiences.length}`)
  const experienceSlugs = new Set()
  for (const experience of experiences) {
    const where = `experience "${experience.slug}"`
    check(/^[a-z0-9-]+$/.test(experience.slug), `${where}: slug must be kebab-case`)
    check(!experienceSlugs.has(experience.slug), `${where}: duplicate slug`)
    experienceSlugs.add(experience.slug)
    check(experience.description.length >= 1, `${where}: needs a description`)
    check(experience.details.length >= 3, `${where}: needs at least three details`)
    for (const field of ['title', 'tagline', 'duration', 'setting', 'index']) {
      check(
        typeof experience[field] === 'string' && experience[field].trim() !== '',
        `${where}: ${field} is empty`,
      )
    }
  }

  /* ------------------------------------------------------------ dining */
  check(diningVenues.length === 4, `expected 4 dining venues, found ${diningVenues.length}`)
  for (const venue of diningVenues) {
    check(venue.description.length >= 1, `dining "${venue.slug}": needs a description`)
    check(venue.notes.length >= 3, `dining "${venue.slug}": needs at least three notes`)
  }

  /* ----------------------------------------------------------- artwork */
  const artworks = [
    ...rooms.flatMap((room) => [room.artwork, ...room.gallery]),
    ...experiences.map((experience) => experience.artwork),
    ...diningVenues.map((venue) => venue.artwork),
    home.hero.artwork,
    home.introduction.artwork,
    home.experienceFeature.artwork,
    home.diningPreview.artwork,
    home.wellness.artwork,
    home.philosophy.artwork,
    about.aboutHero.artwork,
  ]
  const scenes = new Set([
    'valley',
    'terrace',
    'courtyard',
    'room',
    'pool',
    'canopy',
    'table',
    'bath',
    'stone',
    'night',
  ])
  const seeds = new Set()
  for (const art of artworks) {
    check(scenes.has(art.scene), `artwork "${art.seed}": unknown scene "${art.scene}"`)
    check(
      typeof art.imageAlt === 'string' && art.imageAlt.trim().length > 8,
      `artwork "${art.seed}": imageAlt must be a real description`,
    )
    check(!seeds.has(art.seed), `artwork seed "${art.seed}" is used more than once`)
    seeds.add(art.seed)
  }

  /* -------------------------------------------------------- navigation */
  check(primaryNav.length >= 4, 'primaryNav needs at least four items')
  for (const item of [...primaryNav, reserveCta, ...footerNav.flatMap((group) => group.items)]) {
    check(item.href.startsWith('/'), `navigation "${item.label}": href must be internal`)
    check(item.label.trim() !== '', 'navigation item has an empty label')
  }

  /* --------------------------------------------------- placeholder copy */
  const banned = ['lorem ipsum', 'todo', 'fixme', 'placeholder', 'coming soon']
  const haystack = JSON.stringify([
    site,
    rooms,
    experiences,
    diningVenues,
    home,
    about,
    primaryNav,
  ]).toLowerCase()
  for (const word of banned) {
    check(!haystack.includes(word), `content contains placeholder text: "${word}"`)
  }
} finally {
  rmSync(outDir, { recursive: true, force: true })
}

if (problems.length > 0) {
  console.error(`\nContent validation failed (${problems.length}):`)
  for (const problem of problems) console.error(`  · ${problem}`)
  process.exit(1)
}

console.log('Content validation passed.')
