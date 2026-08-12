import type { Metadata } from 'next'

import { Artwork } from '@/components/ui/Artwork'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { FactList } from '@/components/ui/FactList'
import { Eyebrow, Section, SectionHeading } from '@/components/ui/Section'
import { experiences, experiencesIntro } from '@/content/experiences'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Experiences',
  description:
    'Five things worth getting up for at SOLACE — a sunrise ridge walk, a table in the orchard, forest hours, an afternoon at the wheel and a field full of stars.',
  path: '/experiences',
})

export default function ExperiencesPage() {
  return (
    <>
      <Section size="tight">
        <SectionHeading
          eyebrow={experiencesIntro.eyebrow}
          title={experiencesIntro.title}
          body={experiencesIntro.body}
          as="h1"
          size="lg"
        />
      </Section>

      {experiences.map((experience, index) => {
        const reverse = index % 2 === 1
        return (
          <Section
            key={experience.slug}
            id={experience.slug}
            tone={reverse ? 'surface' : 'page'}
            className="scroll-mt-24"
          >
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className={`lg:col-span-6 ${reverse ? 'lg:order-2' : ''}`}>
                <Artwork
                  art={experience.artwork}
                  ratio="landscape"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
              <div className={`lg:col-span-6 ${reverse ? 'lg:order-1' : ''}`}>
                <Eyebrow index={experience.index}>{experience.setting}</Eyebrow>
                <h2 className="mt-6 text-4xl sm:text-5xl">{experience.title}</h2>
                <p className="copy mt-5 text-lg text-ink">{experience.tagline}</p>
                <div className="copy mt-6">
                  {experience.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <FactList
                  items={[{ label: 'Duration', value: experience.duration }, ...experience.details]}
                  columns={2}
                  className="mt-10"
                />
              </div>
            </div>
          </Section>
        )
      })}

      <Section tone="deep">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow align="center">Arranging</Eyebrow>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl">
            Everything is arranged at reception, the evening before
          </h2>
          <p className="copy mx-auto mt-6">
            Tell us what you fancy when you arrive, or mention it in an enquiry and we will hold
            a place. Nothing runs unless someone wants it to.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/contact#reservation" withArrow>
              Make an enquiry
            </ButtonLink>
            <ButtonLink href="/rooms" variant="outline">
              Rooms & suites
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  )
}
