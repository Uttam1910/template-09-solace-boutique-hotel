import type { Metadata } from 'next'

import { RoomCard } from '@/components/hotel/RoomCard'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Section, SectionHeading } from '@/components/ui/Section'
import { rooms, roomsIntro } from '@/content/rooms'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Rooms & suites',
  description:
    'Fourteen rooms and suites at SOLACE — garden rooms in the old farmhouse, timber villas in the pines and a two-bedroom residence with its own pool.',
  path: '/rooms',
})

/** Column rhythm for the listing, so the grid never reads as identical cards. */
const layout = ['wide', 'tall', 'tall', 'wide', 'full'] as const

export default function RoomsPage() {
  return (
    <>
      <Section size="tight">
        <SectionHeading
          eyebrow={roomsIntro.eyebrow}
          title={roomsIntro.title}
          body={roomsIntro.body}
          as="h1"
          size="lg"
        />
      </Section>

      <Section size="tight" className="pt-0">
        <div className="grid gap-x-12 gap-y-20 lg:grid-cols-12">
          {rooms.map((room, index) => (
            <RoomCard key={room.slug} room={room} index={index} size={layout[index] ?? 'wide'} />
          ))}
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-8 md:grid-cols-2 md:items-center">
          <h2 className="text-3xl sm:text-4xl">Not sure which room suits?</h2>
          <div className="md:justify-self-end">
            <p className="copy mb-6 md:text-right">
              Tell us who is coming and roughly when. We will suggest the room that fits, which
              is not always the largest one.
            </p>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <ButtonLink href="/contact#reservation" withArrow>
                Make an enquiry
              </ButtonLink>
              <ButtonLink href="/experiences" variant="outline">
                Experiences
              </ButtonLink>
            </div>
          </div>
        </div>
      </Section>
    </>
  )
}
