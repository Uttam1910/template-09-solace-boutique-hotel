'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'

import { primaryNav, reserveCta } from '@/content/navigation'
import { site } from '@/content/site'

import { ThemeToggle } from './ThemeToggle'

const isCurrent = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const drawerId = useId()
  const triggerRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)

  const close = useCallback(() => {
    setOpen(false)
    triggerRef.current?.focus()
  }, [])

  useEffect(() => {
    if (!open) return

    const drawer = drawerRef.current
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Hide the rest of the page from assistive tech and pointer input.
    const backdropTargets = Array.from(
      document.querySelectorAll<HTMLElement>('[data-nav-inert]'),
    )
    backdropTargets.forEach((element) => element.setAttribute('inert', ''))

    drawer?.querySelector<HTMLElement>('a, button')?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        close()
        return
      }
      if (event.key !== 'Tab' || !drawer) return
      const focusable = drawer.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (!first || !last) return
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      backdropTargets.forEach((element) => element.removeAttribute('inert'))
    }
  }, [open, close])

  return (
    <header className="sticky top-0 z-50 bg-bg">
      {/* Quiet strip of house information, desktop only. */}
      <div className="hidden border-b border-line bg-surface sm:block">
        <div className="shell flex h-9 items-center justify-between gap-4">
          <p className="label truncate">
            {site.location.valley} · {site.location.elevation}
          </p>
          <p className="label hidden md:block">
            {site.hours.checkIn} · {site.counts.rooms}
          </p>
          <a
            href={`tel:${site.contact.phoneHref}`}
            className="label inline-flex h-9 items-center transition-colors hover:text-ink"
          >
            {site.contact.phone}
          </a>
        </div>
      </div>

      <div className="border-b border-line bg-bg">
        <div className="shell flex h-16 items-center justify-between gap-6 lg:h-20">
          <Link
            href="/"
            className="display text-2xl tracking-[0.32em] text-ink sm:text-[1.6rem]"
            aria-label={`${site.name} — home`}
          >
            {site.name}
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {primaryNav.map((item) => {
                const current = isCurrent(pathname, item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={current ? 'page' : undefined}
                      className={`text-[0.8125rem] uppercase tracking-[0.18em] transition-colors hover:text-accent ${
                        current ? 'text-accent' : 'text-ink'
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            <Link
              href={reserveCta.href}
              className="hidden min-h-11 items-center border border-line-strong px-6 text-[0.8125rem] uppercase tracking-[0.18em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bg sm:inline-flex"
            >
              {reserveCta.label}
            </Link>
            <button
              ref={triggerRef}
              type="button"
              onClick={() => (open ? close() : setOpen(true))}
              aria-expanded={open}
              aria-controls={drawerId}
              className="inline-flex size-11 items-center justify-center text-ink transition-colors hover:text-accent lg:hidden"
            >
              {/* The name stays stable; aria-expanded carries the state. */}
              <span className="sr-only">Menu</span>
              {open ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id={drawerId}
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`fixed inset-0 z-50 flex-col bg-bg lg:hidden ${open ? 'flex' : 'hidden'}`}
      >
        <div className="shell flex h-16 shrink-0 items-center justify-between border-b border-line">
          <span className="display text-2xl tracking-[0.32em] text-ink">{site.name}</span>
          <button
            type="button"
            onClick={close}
            className="inline-flex size-11 items-center justify-center text-ink"
          >
            <span className="sr-only">Close menu</span>
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="shell flex-1 overflow-y-auto py-8">
          <ul className="flex flex-col">
            {primaryNav.map((item, index) => {
              const current = isCurrent(pathname, item.href)
              return (
                <li key={item.href} className="border-b border-line">
                  <Link
                    href={item.href}
                    aria-current={current ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-5"
                  >
                    <span className="label text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`display text-3xl ${current ? 'text-accent' : 'text-ink'}`}
                    >
                      {item.label}
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="mt-10 flex flex-col gap-6">
            <Link
              href={reserveCta.href}
              onClick={() => setOpen(false)}
              className="inline-flex min-h-12 items-center justify-center bg-ink px-6 text-[0.8125rem] uppercase tracking-[0.18em] text-bg"
            >
              {reserveCta.label}
            </Link>
            <div className="label flex flex-col gap-2">
              <a href={`tel:${site.contact.phoneHref}`} className="hover:text-ink">
                {site.contact.phone}
              </a>
              <a href={`mailto:${site.contact.email}`} className="hover:text-ink">
                {site.contact.email}
              </a>
            </div>
          </div>
        </nav>
      </div>
    </header>
  )
}
