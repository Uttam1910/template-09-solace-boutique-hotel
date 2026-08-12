import type { Metadata } from 'next'

import { EditorialFeature } from '@/components/hotel/EditorialFeature'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Eyebrow, Section, SectionHeading } from '@/components/ui/Section'
import { diningIntro, diningVenues, kitchenPhilosophy } from '@/content/dining'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Dining',
  description:
    'One kitchen and a short menu at SOLACE — breakfast at the long table, dinner at Cardo, a weekly seasonal dinner and the lantern lounge.',
  path: '/dining',
})

export default function DiningPage() {
  return (
    <>
      <Section size="tight">
        <SectionHeading
          eyebrow={diningIntro.eyebrow}
          title={diningIntro.title}
          body={diningIntro.body}
          as="h1"
          size="lg"
        />
      </Section>

      {diningVenues.map((venue, index) => (
        <Section key={venue.slug} tone={index % 2 === 1 ? 'surface' : 'page'} size="tight">
          <EditorialFeature
            eyebrow={venue.kind}
            index={String(index + 1).padStart(2, '0')}
            title={venue.name}
            body={venue.description}
            artwork={venue.artwork}
            ratio="landscape"
            reverse={index % 2 === 1}
          >
            <ul className="mt-8 border-t border-line">
              {venue.notes.map((note) => (
                <li key={note} className="border-b border-line py-3 text-sm text-ink-2">
                  {note}
                </li>
              ))}
            </ul>
            <p className="label mt-8">{venue.hours}</p>
          </EditorialFeature>
        </Section>
      ))}

      <Section tone="deep" size="loose">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow>{kitchenPhilosophy.eyebrow}</Eyebrow>
            <h2 className="mt-6 text-4xl sm:text-5xl">{kitchenPhilosophy.title}</h2>
          </div>
          <div className="copy lg:col-span-7 lg:text-lg">
            {kitchenPhilosophy.body?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="mt-10 flex flex-wrap gap-3">
              <ButtonLink href="/contact" withArrow>
                Reserve a table
              </ButtonLink>
              <ButtonLink href="/about" variant="outline">
                About Solace
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
