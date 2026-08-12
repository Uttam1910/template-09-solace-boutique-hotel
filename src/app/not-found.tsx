import type { Metadata } from 'next'

import { Artwork } from '@/components/ui/Artwork'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Eyebrow, Section } from '@/components/ui/Section'
import { primaryNav } from '@/content/navigation'

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <Section size="loose">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
        <div className="lg:col-span-6">
          <Eyebrow>Error 404</Eyebrow>
          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl">
            This path leads back to the valley
          </h1>
          <p className="copy mt-6 text-lg">
            The page you were looking for is not here. It may have been renamed, or the link may
            have been mistyped. Everything else is one step away.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/" withArrow>
              Return home
            </ButtonLink>
            <ButtonLink href="/rooms" variant="outline">
              Rooms & suites
            </ButtonLink>
          </div>
          <nav aria-label="Site sections" className="mt-12">
            <p className="label">Or continue to</p>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-11 items-center text-sm text-ink transition-colors hover:text-accent"
                  >
                    <span className="link-quiet">{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="lg:col-span-6">
          <Artwork
            art={{
              scene: 'night',
              seed: 'not-found',
              imageAlt: 'A dark ridge line under a wide field of stars',
            }}
            ratio="landscape"
            sizes="(min-width: 1024px) 50vw, 100vw"
          />
        </div>
      </div>
    </Section>
  )
}
