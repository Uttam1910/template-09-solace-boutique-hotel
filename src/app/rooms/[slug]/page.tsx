import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Artwork } from '@/components/ui/Artwork'
import { Breadcrumb } from '@/components/ui/Breadcrumb'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { FactList } from '@/components/ui/FactList'
import { Eyebrow, Section } from '@/components/ui/Section'
import { nextRoom, roomBySlug, rooms } from '@/content/rooms'
import { demoNotice } from '@/content/site'
import { pageMetadata } from '@/lib/metadata'

interface RoomPageProps {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return rooms.map((room) => ({ slug: room.slug }))
}

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const { slug } = await params
  const room = roomBySlug(slug)
  if (!room) return {}
  return pageMetadata({
    title: room.name,
    description: room.short,
    path: `/rooms/${room.slug}`,
  })
}

export default async function RoomPage({ params }: RoomPageProps) {
  const { slug } = await params
  const room = roomBySlug(slug)
  if (!room) notFound()

  const upcoming = nextRoom(room.slug)
  const facts = [
    { label: 'Category', value: room.category },
    { label: 'Size', value: room.size },
    { label: 'Occupancy', value: room.occupancy },
    { label: 'Bed', value: room.bed },
    { label: 'Outlook', value: room.view },
  ]

  return (
    <>
      <Section size="tight" className="pb-0">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: 'Rooms', href: '/rooms' },
            { label: room.name },
          ]}
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <Eyebrow>{room.category}</Eyebrow>
            <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl">{room.name}</h1>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="display text-4xl text-ink">{room.price}</p>
            <p className="mt-2 text-sm text-muted">{room.priceNote}</p>
          </div>
        </div>
      </Section>

      <div className="mt-10 md:mt-14">
        <Artwork art={room.artwork} ratio="hero" priority sizes="100vw" />
      </div>

      <Section>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="copy text-xl text-ink">{room.short}</p>
            <div className="copy mt-8">
              {room.description.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h2 className="mt-14 text-2xl">In the room</h2>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {room.amenities.map((amenity) => (
                <li
                  key={amenity}
                  className="flex gap-3 border-b border-line py-3 text-sm text-ink-2"
                >
                  <span className="mt-2.5 h-px w-4 shrink-0 bg-accent" aria-hidden="true" />
                  {amenity}
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-5">
            <div className="border border-line-strong p-8">
              <h2 className="label">Room facts</h2>
              <FactList items={facts} className="mt-4" />
              <h3 className="label mt-10">Worth knowing</h3>
              <ul className="mt-4 flex flex-col gap-3">
                {room.highlights.map((highlight) => (
                  <li key={highlight} className="text-sm text-ink-2">
                    {highlight}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <ButtonLink href="/contact#reservation" className="w-full" withArrow>
                  Enquire about this room
                </ButtonLink>
                <p className="mt-4 text-sm text-muted">{demoNotice}</p>
              </div>
            </div>
          </aside>
        </div>
      </Section>

      {/* Gallery */}
      <Section tone="surface" size="tight">
        <h2 className="label">The room in detail</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {room.gallery.map((art) => (
            <Artwork
              key={art.seed}
              art={art}
              ratio="portrait"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
          ))}
        </div>
      </Section>

      {/* Atmosphere */}
      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow align="center">Atmosphere</Eyebrow>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl">{room.atmosphere.title}</h2>
          <p className="copy mx-auto mt-6 text-lg">{room.atmosphere.body}</p>
        </div>
      </Section>

      {/* Next room */}
      <Section tone="deep" size="tight">
        <Link href={`/rooms/${upcoming.slug}`} className="group grid gap-8 md:grid-cols-12 md:items-center">
          <div className="md:col-span-4">
            <Artwork
              art={upcoming.artwork}
              ratio="landscape"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
          </div>
          <div className="md:col-span-8">
            <p className="label">Next room</p>
            <p className="mt-4 flex flex-wrap items-baseline gap-4">
              <span className="display text-4xl text-ink sm:text-5xl">{upcoming.name}</span>
              <span className="label">{upcoming.category}</span>
            </p>
            <span className="mt-6 inline-flex items-center gap-2.5 text-[0.8125rem] uppercase tracking-[0.18em] text-ink transition-colors group-hover:text-accent">
              Explore room
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </span>
          </div>
        </Link>
      </Section>
    </>
  )
}
