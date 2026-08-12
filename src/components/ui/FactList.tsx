import type { Fact } from '@/content/types'

/**
 * Label / value rows rendered as a description list.
 * Used for room facts, hotel facts and arrival information.
 */
export function FactList({
  items,
  columns = 1,
  className = '',
}: {
  items: Fact[]
  columns?: 1 | 2
  className?: string
}) {
  return (
    <dl
      className={`grid gap-x-10 ${columns === 2 ? 'sm:grid-cols-2' : ''} ${className}`.trim()}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-baseline justify-between gap-6 border-b border-line py-4"
        >
          <dt className="label">{item.label}</dt>
          <dd className="text-right text-sm text-ink">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Wide, quiet strip of numbers — used once on the homepage and once on About. */
export function FactStrip({ items }: { items: Fact[] }) {
  return (
    <dl className="grid grid-cols-2 border-t border-line md:grid-cols-3 lg:grid-cols-5">
      {items.map((item) => (
        <div
          key={item.label}
          className="border-b border-line px-1 py-8 sm:px-2 md:border-r md:last:border-r-0"
        >
          <dt className="label">{item.label}</dt>
          <dd className="display mt-3 text-3xl text-ink sm:text-4xl">{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}
