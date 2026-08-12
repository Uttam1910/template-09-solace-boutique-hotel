import Link from 'next/link'

import { footerNav } from '@/content/navigation'
import { site } from '@/content/site'

export function SiteFooter() {
  return (
    <footer id="site-footer" data-nav-inert className="border-t border-line bg-surface">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="display text-3xl tracking-[0.32em] text-ink">{site.name}</p>
            <p className="copy mt-6 text-sm">{site.tagline}. {site.description}</p>
            <address className="mt-8 not-italic text-sm text-muted">
              {site.location.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
          </div>

          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <h2 className="label">{group.title}</h2>
              <ul className="mt-6 flex flex-col gap-3">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-block py-1 text-sm text-ink-2 transition-colors hover:text-accent"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-2 sm:flex-row sm:gap-8">
            <a
              href={`mailto:${site.contact.email}`}
              className="inline-block py-1 text-sm text-ink-2 transition-colors hover:text-accent"
            >
              {site.contact.email}
            </a>
            <a
              href={`tel:${site.contact.phoneHref}`}
              className="inline-block py-1 text-sm text-ink-2 transition-colors hover:text-accent"
            >
              {site.contact.phone}
            </a>
          </div>
          <p className="label">
            Fictional hotel · Website template · {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  )
}
