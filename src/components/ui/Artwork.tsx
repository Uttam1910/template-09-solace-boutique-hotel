import Image from 'next/image'

import type { Artwork as ArtworkContent } from '@/content/types'

import { SceneArtwork } from './scenes'

/**
 * The single image component used everywhere in this template.
 *
 * Give an entry an `image` path and it renders through next/image; leave it
 * out and it renders deterministic local SVG artwork instead. Swapping demo
 * artwork for real photography is a content edit, never a component edit.
 */

const ratios = {
  hero: 'aspect-[4/5] sm:aspect-[16/10] lg:aspect-[21/9]',
  wide: 'aspect-[16/9]',
  landscape: 'aspect-[3/2]',
  square: 'aspect-square',
  portrait: 'aspect-[4/5]',
  tall: 'aspect-[3/4]',
  panel: 'aspect-[4/5] md:aspect-[4/3]',
} as const

export type ArtworkRatio = keyof typeof ratios

interface ArtworkProps {
  art: ArtworkContent
  ratio?: ArtworkRatio
  /** Extra classes for the outer frame. */
  className?: string
  priority?: boolean
  sizes?: string
}

export function Artwork({
  art,
  ratio = 'landscape',
  className = '',
  priority = false,
  sizes = '(min-width: 1024px) 50vw, 100vw',
}: ArtworkProps) {
  return (
    <div
      className={`relative isolate overflow-hidden bg-surface ${ratios[ratio]} ${className}`}
    >
      {art.image ? (
        <Image
          src={art.image}
          alt={art.imageAlt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div className="absolute inset-0" role="img" aria-label={art.imageAlt}>
          <SceneArtwork scene={art.scene} seed={art.seed} />
        </div>
      )}
    </div>
  )
}
