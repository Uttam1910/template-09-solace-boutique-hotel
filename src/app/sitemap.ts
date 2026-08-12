import type { MetadataRoute } from 'next'

import { rooms } from '@/content/rooms'
import { site } from '@/content/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ['/', '/rooms', '/experiences', '/dining', '/about', '/contact']
  const roomPaths = rooms.map((room) => `/rooms/${room.slug}`)

  return [...staticPaths, ...roomPaths].map((path) => ({
    url: path === '/' ? site.url : `${site.url}${path}`,
    changeFrequency: 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }))
}
