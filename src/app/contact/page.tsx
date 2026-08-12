import type { Metadata } from 'next'

import { DemoForm, type FieldDef } from '@/components/forms/DemoForm'
import { Artwork } from '@/components/ui/Artwork'
import { FactList } from '@/components/ui/FactList'
import { Eyebrow, Section, SectionHeading } from '@/components/ui/Section'
import { arrival, contactIntro, reservationIntro, roomOptions } from '@/content/contact'
import { site } from '@/content/site'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata({
  title: 'Contact',
  description:
    'Write to SOLACE, or send a reservation enquiry. Address, telephone, arrival information and a demonstration enquiry form.',
  path: '/contact',
})

const contactFields: FieldDef[] = [
  { name: 'name', label: 'Name', required: true, autoComplete: 'name', half: true },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', half: true },
  { name: 'subject', label: 'Subject', placeholder: 'What is this about?' },
  {
    name: 'message',
    label: 'Message',
    type: 'textarea',
    required: true,
    placeholder: 'Anything you would like to ask before arriving.',
  },
]

const reservationFields: FieldDef[] = [
  { name: 'name', label: 'Name', required: true, autoComplete: 'name', half: true },
  { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email', half: true },
  { name: 'phone', label: 'Telephone', type: 'tel', autoComplete: 'tel', half: true },
  {
    name: 'dates',
    label: 'Rough dates',
    required: true,
    half: true,
    placeholder: 'e.g. 12 – 19 September',
    hint: 'Approximate is fine — we will reply with what is free.',
  },
  { name: 'guests', label: 'Guests', half: true, placeholder: 'e.g. two adults' },
  { name: 'room', label: 'Room preference', type: 'select', options: roomOptions, half: true },
  {
    name: 'notes',
    label: 'Anything else',
    type: 'textarea',
    placeholder: 'Dietary requirements, arrival time, an occasion.',
  },
]

export default function ContactPage() {
  return (
    <>
      <Section size="tight">
        <SectionHeading
          eyebrow={contactIntro.eyebrow}
          title={contactIntro.title}
          body={contactIntro.body}
          as="h1"
          size="lg"
        />
      </Section>

      <Section size="tight" className="pt-0">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="label">The house</h2>
            <address className="mt-6 not-italic">
              <span className="display block text-2xl text-ink">{site.legalName}</span>
              <span className="mt-3 block text-ink-2">
                {site.location.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </span>
              <span className="mt-6 flex flex-col items-start">
                <a
                  href={`mailto:${site.contact.email}`}
                  className="link-quiet inline-block py-1 text-ink transition-colors hover:text-accent"
                >
                  {site.contact.email}
                </a>
                <a
                  href={`tel:${site.contact.phoneHref}`}
                  className="link-quiet mt-1 inline-block py-1 text-ink transition-colors hover:text-accent"
                >
                  {site.contact.phone}
                </a>
              </span>
            </address>
            <p className="copy mt-6 text-sm">{site.contact.reservations}</p>

            <Artwork
              art={{
                scene: 'courtyard',
                seed: 'contact-gate',
                imageAlt: 'The arched entrance to the courtyard at the end of the valley road',
              }}
              ratio="landscape"
              className="mt-10"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />

            <div className="mt-12 flex flex-col gap-10">
              {arrival.map((group) => (
                <div key={group.title}>
                  <h2 className="label">{group.title}</h2>
                  <FactList items={group.items} className="mt-4" />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-3xl sm:text-4xl">Write to the house</h2>
            <p className="copy mt-4">
              For questions about the valley, the kitchen, arrival times or anything else.
            </p>
            <div className="mt-8">
              <DemoForm
                id="contact-form"
                fields={contactFields}
                submitLabel="Send message"
                successTitle="Thank you — your message looks complete"
                successBody="In a live site this would reach reception and be answered by a person the same day."
              />
            </div>
          </div>
        </div>
      </Section>

      <Section id="reservation" tone="surface" className="scroll-mt-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow>{reservationIntro.eyebrow}</Eyebrow>
            <h2 className="mt-6 text-4xl sm:text-5xl">{reservationIntro.title}</h2>
            <div className="copy mt-6">
              {reservationIntro.body?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <dl className="mt-10">
              <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                <dt className="label">Check in</dt>
                <dd className="text-sm text-ink">{site.hours.checkIn}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-6 border-b border-line py-4">
                <dt className="label">Check out</dt>
                <dd className="text-sm text-ink">{site.hours.checkOut}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-8">
            <DemoForm
              id="reservation-form"
              fields={reservationFields}
              submitLabel="Send enquiry"
              successTitle="Your enquiry is complete"
              successBody="On a live site this would be held for a day while reception replied with what is available."
            />
          </div>
        </div>
      </Section>
    </>
  )
}
