import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

import { Artwork } from '@/components/ui/Artwork'
import type { Room } from '@/content/types'

/**
 * Editorial room entry: artwork, a thin meta rule, and the room itself.
 * The listing alternates `wide` and `tall` so the grid never reads as a
 * row of identical cards.
 */
export function RoomCard({
  room,
  index,
  size = 'wide',
}: {
  room: Room
  index: number
  size?: 'wide' | 'tall' | 'full'
}) {
  const spans = { wide: 'lg:col-span-7', tall: 'lg:col-span-5', full: 'lg:col-span-12' } as const
  const ratios = { wide: 'landscape', tall: 'portrait', full: 'wide' } as const
  return (
    <article className={spans[size]}>
      <Link href={`/rooms/${room.slug}`} className="group block">
        <Artwork
          art={room.artwork}
          ratio={ratios[size]}
          sizes={size === 'full' ? '100vw' : '(min-width: 1024px) 50vw, 100vw'}
          className="transition-opacity duration-500 group-hover:opacity-90"
        />

        <div className="mt-6 flex items-baseline justify-between gap-6 border-b border-line pb-4">
          <p className="label">
            <span className="text-accent">{String(index + 1).padStart(2, '0')}</span>
            <span className="mx-3 text-line-strong" aria-hidden="true">
              /
            </span>
            {room.category}
          </p>
          <p className="label text-right">
            {room.size} · {room.occupancy}
          </p>
        </div>

        <h2 className="mt-6 text-3xl lg:text-4xl">{room.name}</h2>
        <p className="copy mt-4 text-[0.95rem]">{room.short}</p>

        <p className="mt-6 inline-flex items-center gap-2.5 text-[0.8125rem] uppercase tracking-[0.18em] text-ink transition-colors group-hover:text-accent">
          Explore room
          <ArrowRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </p>
      </Link>
    </article>
  )
}
