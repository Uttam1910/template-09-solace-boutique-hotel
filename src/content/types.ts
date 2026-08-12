/**
 * Shared content types for the SOLACE template.
 *
 * Everything a person would want to edit lives in `src/content`.
 * Components read from these structures and never hold marketing copy.
 */

/** Deterministic local artwork scenes used when no photograph is supplied. */
export type ArtworkScene =
  | 'valley'
  | 'terrace'
  | 'courtyard'
  | 'room'
  | 'pool'
  | 'canopy'
  | 'table'
  | 'bath'
  | 'stone'
  | 'night'

/**
 * One piece of imagery.
 *
 * Supply `image` with a path (or remote URL configured in `next.config.ts`) to
 * use a real photograph — nothing else needs to change. Without it, the
 * `scene` + `seed` pair renders deterministic local SVG artwork instead.
 */
export interface Artwork {
  scene: ArtworkScene
  /** Any stable string. The same seed always draws the same picture. */
  seed: string
  /** Optional real photograph. Rendered through next/image when present. */
  image?: string
  /** Always required — used for alt text and the SVG accessible name. */
  imageAlt: string
}

export interface NavItem {
  label: string
  href: string
}

export interface Fact {
  label: string
  value: string
}

export interface Room {
  slug: string
  name: string
  category: string
  /** One-line summary used on cards and listings. */
  short: string
  /** Two or three paragraphs used on the detail page. */
  description: string[]
  /** Fictional display price, e.g. "From €280". */
  price: string
  priceNote: string
  size: string
  occupancy: string
  bed: string
  view: string
  amenities: string[]
  highlights: string[]
  artwork: Artwork
  gallery: Artwork[]
  /** Atmosphere / editorial paragraph shown below the gallery. */
  atmosphere: {
    title: string
    body: string
  }
}

export interface Experience {
  slug: string
  index: string
  title: string
  tagline: string
  description: string[]
  duration: string
  setting: string
  details: Fact[]
  artwork: Artwork
}

export interface DiningVenue {
  slug: string
  name: string
  kind: string
  hours: string
  description: string[]
  notes: string[]
  artwork: Artwork
}

export interface Section {
  eyebrow?: string
  title: string
  body?: string[]
}
