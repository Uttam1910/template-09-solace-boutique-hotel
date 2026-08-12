import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

type Variant = 'solid' | 'outline' | 'quiet'

const base =
  'inline-flex items-center justify-center gap-2.5 min-h-11 px-6 text-[0.8125rem] uppercase tracking-[0.18em] transition-colors duration-300'

const variants: Record<Variant, string> = {
  solid: 'bg-ink text-bg hover:bg-accent hover:text-on-accent',
  outline: 'border border-line-strong text-ink hover:border-ink hover:bg-ink hover:text-bg',
  quiet: 'px-0 text-ink hover:text-accent',
}

interface ButtonLinkProps {
  href: string
  children: ReactNode
  variant?: Variant
  className?: string
  withArrow?: boolean
}

export function ButtonLink({
  href,
  children,
  variant = 'solid',
  className = '',
  withArrow = false,
}: ButtonLinkProps) {
  return (
    <Link href={href} className={`${base} ${variants[variant]} ${className}`.trim()}>
      {children}
      {withArrow ? <ArrowRight className="size-4" aria-hidden="true" /> : null}
    </Link>
  )
}

/** Text link with the growing-rule underline used throughout the editorial pages. */
export function TextLink({
  href,
  children,
  className = '',
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center text-[0.8125rem] uppercase tracking-[0.18em] text-ink transition-colors hover:text-accent ${className}`.trim()}
    >
      <span className="link-quiet">{children}</span>
    </Link>
  )
}
