import type { Metadata } from 'next'

import { EditorialFeature } from '@/components/hotel/EditorialFeature'
import { Artwork } from '@/components/ui/Artwork'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { FactStrip } from '@/components/ui/FactList'
import { Eyebrow, Section, SectionHeading } from '@/components/ui/Section'
import {
  aboutClosing,
  aboutHero,
  hotelFacts,
  location,
  materials,
  principles,
  story,
} from '@/content/about'
import { site } from '@/content/site'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'About',
  description:
    'The story of SOLACE — an 1830s farmhouse in the Serena valley, repaired over three years and opened in 2019 as a fourteen-room retreat.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <Section size="tight" className="pb-0">
        <Eyebrow>{aboutHero.eyebrow}</Eyebrow>
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <h1 className="text-[2.75rem] leading-[1.02] sm:text-6xl lg:col-span-7 lg:text-7xl">
            {aboutHero.title}
          </h1>
          <p className="copy lg:col-span-5 lg:text-lg">{aboutHero.standfirst}</p>
        </div>
      </Section>

      <div className="mt-10 md:mt-14">
        <Artwork art={aboutHero.artwork} ratio="hero" priority sizes="100vw" />
      </div>

      <Section size="loose">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={story.eyebrow} index="01" title={story.title} />
          </div>
          <div className="copy lg:col-span-7 lg:text-lg">
            {story.body?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="surface">
        <EditorialFeature
          eyebrow={materials.eyebrow}
          index="02"
          title={materials.title}
          body={materials.body}
          artwork={{
            scene: 'stone',
            seed: 'about-materials',
            imageAlt: 'Hand-applied lime plaster meeting a honed limestone floor',
          }}
          ratio="panel"
          reverse
        />
      </Section>

      <Section size="loose">
        <Eyebrow index="03">Hospitality</Eyebrow>
        <h2 className="mt-6 max-w-[18ch] text-4xl sm:text-5xl">Four things we try to get right</h2>
        <ol className="mt-14 grid gap-x-12 gap-y-10 border-t border-line pt-10 md:grid-cols-2">
          {principles.map((principle, index) => (
            <li key={principle.title} className="flex gap-6">
              <span className="label text-accent">{String(index + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="text-2xl">{principle.title}</h3>
                <p className="copy mt-3 text-[0.95rem]">{principle.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="surface">
        <EditorialFeature
          eyebrow={location.eyebrow}
          index="04"
          title={location.title}
          body={location.body}
          artwork={{
            scene: 'terrace',
            seed: 'about-location',
            imageAlt: 'The valley road ending at a stone gate below the house',
          }}
          ratio="panel"
        />
      </Section>

      <Section size="tight">
        <h2 className="label">The house in numbers</h2>
        <div className="mt-8">
          <FactStrip items={hotelFacts} />
        </div>
      </Section>

      <Section tone="deep" size="loose">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow align="center">{aboutClosing.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-4xl sm:text-5xl">{aboutClosing.title}</h2>
          <p className="copy mx-auto mt-6">{aboutClosing.body}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact#reservation" withArrow>
              Make an enquiry
            </ButtonLink>
            <ButtonLink href="/rooms" variant="outline">
              Rooms & suites
            </ButtonLink>
          </div>
          <p className="label mt-10 text-center">
            {site.location.address.join(' · ')}
          </p>
        </div>
      </Section>
    </>
  )
}
