import type { ElementType, ReactNode } from 'react'

interface SectionProps {
  children: ReactNode
  id?: string
  /** `surface` lifts the band slightly off the page colour. */
  tone?: 'page' | 'surface' | 'deep'
  size?: 'normal' | 'tight' | 'loose'
  className?: string
  /** Set `false` for full-bleed bands that manage their own gutters. */
  contained?: boolean
  as?: ElementType
}

const tones: Record<NonNullable<SectionProps['tone']>, string> = {
  page: '',
  surface: 'bg-surface',
  deep: 'bg-surface-2',
}

const sizes: Record<NonNullable<SectionProps['size']>, string> = {
  tight: 'py-14 md:py-20',
  normal: 'py-20 md:py-28',
  loose: 'py-24 md:py-36',
}

export function Section({
  children,
  id,
  tone = 'page',
  size = 'normal',
  className = '',
  contained = true,
  as: Tag = 'section',
}: SectionProps) {
  return (
    <Tag id={id} className={`${tones[tone]} ${sizes[size]} ${className}`.trim()}>
      {contained ? <div className="shell">{children}</div> : children}
    </Tag>
  )
}

export function Eyebrow({
  children,
  index,
  align = 'start',
}: {
  children: ReactNode
  index?: string
  align?: 'start' | 'center'
}) {
  return (
    <p className={`label flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
      {index ? <span className="text-accent">{index}</span> : null}
      <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
      {children}
    </p>
  )
}

interface SectionHeadingProps {
  eyebrow?: string
  index?: string
  title: string
  body?: string[]
  /** Heading level — pages own their single h1, sections default to h2. */
  as?: 'h1' | 'h2' | 'h3'
  align?: 'start' | 'center'
  size?: 'md' | 'lg'
  className?: string
}

export function SectionHeading({
  eyebrow,
  index,
  title,
  body,
  as: Tag = 'h2',
  align = 'start',
  size = 'md',
  className = '',
}: SectionHeadingProps) {
  const titleSize =
    size === 'lg'
      ? 'text-4xl sm:text-5xl lg:text-6xl'
      : 'text-3xl sm:text-4xl lg:text-[2.75rem]'
  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} ${className}`.trim()}>
      {eyebrow ? (
        <Eyebrow index={index} align={align}>
          {eyebrow}
        </Eyebrow>
      ) : null}
      <Tag className={`mt-6 max-w-[20ch] ${titleSize} ${align === 'center' ? 'mx-auto' : ''}`}>
        {title}
      </Tag>
      {body?.length ? (
        <div className={`copy mt-6 ${align === 'center' ? 'mx-auto' : ''}`}>
          {body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      ) : null}
    </div>
  )
}
