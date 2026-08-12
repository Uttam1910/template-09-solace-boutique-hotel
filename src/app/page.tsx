import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { EditorialFeature } from '@/components/hotel/EditorialFeature'
import { Artwork } from '@/components/ui/Artwork'
import { ButtonLink, TextLink } from '@/components/ui/ButtonLink'
import { FactStrip } from '@/components/ui/FactList'
import { Eyebrow, Section, SectionHeading } from '@/components/ui/Section'
import { experiences } from '@/content/experiences'
import {
  closingCta,
  diningPreview,
  experienceFeature,
  facts,
  hero,
  introduction,
  philosophy,
  wellness,
} from '@/content/home'
import { featuredRoom } from '@/content/rooms'
import { site } from '@/content/site'

export default function HomePage() {
  return (
    <>
      {/* 1 — Destination hero */}
      <section className="pt-14 md:pt-20">
        <div className="shell">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
            <h1 className="text-[3.25rem] leading-[0.98] sm:text-7xl lg:col-span-7 lg:text-[5.5rem]">
              {hero.title}
            </h1>
            <div className="lg:col-span-5">
              <p className="copy text-lg">{hero.standfirst}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={hero.primaryCta.href} withArrow>
                  {hero.primaryCta.label}
                </ButtonLink>
                <ButtonLink href={hero.secondaryCta.href} variant="outline">
                  {hero.secondaryCta.label}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <Artwork art={hero.artwork} ratio="hero" priority sizes="100vw" />
        </div>

        <div className="shell">
          <ul className="flex flex-wrap items-center gap-x-8 gap-y-2 border-b border-line py-5">
            {hero.marquee.map((item) => (
              <li key={item} className="label">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 2 — Location and introduction */}
      <Section size="loose">
        <EditorialFeature
          eyebrow={introduction.eyebrow}
          index="01"
          title={introduction.title}
          body={introduction.body}
          artwork={introduction.artwork}
        />
      </Section>

      {/* 3 — Featured room */}
      <Section tone="surface">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow index="02">Featured room</Eyebrow>
            <h2 className="mt-6 text-4xl sm:text-5xl">{featuredRoom.name}</h2>
            <p className="copy mt-6">{featuredRoom.short}</p>
            <dl className="mt-10 grid grid-cols-2 gap-x-8">
              {[
                { label: 'Category', value: featuredRoom.category },
                { label: 'Size', value: featuredRoom.size },
                { label: 'Sleeps', value: featuredRoom.occupancy },
                { label: 'Outlook', value: featuredRoom.view },
              ].map((item) => (
                <div key={item.label} className="border-t border-line-strong py-4">
                  <dt className="label">{item.label}</dt>
                  <dd className="mt-2 text-sm text-ink">{item.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-8 flex items-baseline gap-3">
              <span className="display text-3xl text-ink">{featuredRoom.price}</span>
              <span className="text-sm text-muted">{featuredRoom.priceNote}</span>
            </p>
            <div className="mt-9">
              <ButtonLink href={`/rooms/${featuredRoom.slug}`} withArrow>
                Explore the {featuredRoom.name}
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Artwork
              art={featuredRoom.artwork}
              ratio="landscape"
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
          </div>
        </div>
      </Section>

      {/* 4 — Experiences */}
      <Section size="loose">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={experienceFeature.eyebrow}
              index="03"
              title={experienceFeature.title}
              body={experienceFeature.body}
            />
            <div className="mt-9">
              <TextLink href={experienceFeature.href}>{experienceFeature.linkLabel}</TextLink>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Artwork
              art={experienceFeature.artwork}
              ratio="landscape"
              sizes="(min-width: 1024px) 58vw, 100vw"
            />
            <ol className="mt-8 border-t border-line">
              {experiences.map((experience) => (
                <li key={experience.slug} className="border-b border-line">
                  <Link
                    href={`/experiences#${experience.slug}`}
                    className="group flex items-baseline gap-5 py-4"
                  >
                    <span className="label text-accent">{experience.index}</span>
                    <span className="display flex-1 text-xl text-ink sm:text-2xl">
                      {experience.title}
                    </span>
                    <span className="label hidden sm:block">{experience.duration}</span>
                    <ArrowRight
                      className="size-4 text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Section>

      {/* 5 — Dining */}
      <Section tone="surface">
        <EditorialFeature
          eyebrow={diningPreview.eyebrow}
          index="04"
          title={diningPreview.title}
          body={diningPreview.body}
          artwork={diningPreview.artwork}
          href={diningPreview.href}
          linkLabel={diningPreview.linkLabel}
          reverse
        >
          <ul className="mt-8 flex flex-col border-t border-line">
            {diningPreview.notes.map((note) => (
              <li key={note} className="border-b border-line py-3 text-sm text-ink-2">
                {note}
              </li>
            ))}
          </ul>
        </EditorialFeature>
      </Section>

      {/* 6 — Wellness and slow days */}
      <Section size="loose" contained={false}>
        <div className="shell">
          <SectionHeading
            eyebrow={wellness.eyebrow}
            index="05"
            title={wellness.title}
            body={wellness.body}
            className="max-w-3xl"
          />
        </div>
        <div className="mt-12">
          <Artwork art={wellness.artwork} ratio="wide" sizes="100vw" />
        </div>
        <div className="shell">
          <div className="mt-12 grid gap-10 border-t border-line pt-10 md:grid-cols-3">
            {wellness.points.map((point) => (
              <div key={point.title}>
                <h3 className="text-2xl">{point.title}</h3>
                <p className="copy mt-3 text-[0.95rem]">{point.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 7 — Facts */}
      <Section tone="surface" size="tight">
        <FactStrip items={facts} />
      </Section>

      {/* 8 — How the house is kept */}
      <Section size="loose">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Artwork
              art={philosophy.artwork}
              ratio="portrait"
              sizes="(min-width: 1024px) 33vw, 100vw"
            />
          </div>
          <div className="lg:col-span-8">
            <Eyebrow index="06">{philosophy.eyebrow}</Eyebrow>
            <h2 className="mt-6 text-4xl sm:text-5xl lg:text-6xl">{philosophy.title}</h2>
            <div className="copy mt-8 max-w-[58ch] text-lg">
              {philosophy.body?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* 9 — Reservation */}
      <Section tone="deep" size="loose">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow align="center">{closingCta.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-4xl sm:text-5xl lg:text-6xl">{closingCta.title}</h2>
          <p className="copy mx-auto mt-6">{closingCta.body}</p>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <ButtonLink href={closingCta.cta.href} withArrow>
              {closingCta.cta.label}
            </ButtonLink>
            <ButtonLink href={closingCta.secondary.href} variant="outline">
              {closingCta.secondary.label}
            </ButtonLink>
          </div>
          <p className="label mt-10 text-center">
            {site.contact.email} · {site.contact.phone}
          </p>
        </div>
      </Section>
    </>
  )
}
