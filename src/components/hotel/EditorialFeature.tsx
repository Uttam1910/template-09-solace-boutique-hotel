import type { ReactNode } from 'react'

import { Artwork, type ArtworkRatio } from '@/components/ui/Artwork'
import { TextLink } from '@/components/ui/ButtonLink'
import { Eyebrow } from '@/components/ui/Section'
import type { Artwork as ArtworkContent } from '@/content/types'

/**
 * The alternating image / text band that carries most of the site.
 * Text sits on a narrow column beside a large piece of artwork.
 */
interface EditorialFeatureProps {
  eyebrow?: string
  index?: string
  title: string
  body?: string[]
  artwork: ArtworkContent
  ratio?: ArtworkRatio
  reverse?: boolean
  href?: string
  linkLabel?: string
  headingAs?: 'h2' | 'h3'
  children?: ReactNode
}

export function EditorialFeature({
  eyebrow,
  index,
  title,
  body,
  artwork,
  ratio = 'panel',
  reverse = false,
  href,
  linkLabel,
  headingAs: Heading = 'h2',
  children,
}: EditorialFeatureProps) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <div className={`lg:col-span-7 ${reverse ? 'lg:order-2' : ''}`}>
        <Artwork
          art={artwork}
          ratio={ratio}
          sizes="(min-width: 1024px) 58vw, 100vw"
        />
      </div>
      <div className={`lg:col-span-5 ${reverse ? 'lg:order-1' : ''}`}>
        {eyebrow ? <Eyebrow index={index}>{eyebrow}</Eyebrow> : null}
        <Heading className="mt-6 text-3xl sm:text-4xl lg:text-[2.6rem]">{title}</Heading>
        {body?.length ? (
          <div className="copy mt-6">
            {body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        ) : null}
        {children}
        {href && linkLabel ? (
          <div className="mt-9">
            <TextLink href={href}>{linkLabel}</TextLink>
          </div>
        ) : null}
      </div>
    </div>
  )
}
