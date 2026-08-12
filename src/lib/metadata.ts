import type { Metadata } from 'next'

import { site } from '@/content/site'

interface PageMetaOptions {
  title: string
  description: string
  /** Route path, e.g. `/rooms` or `/rooms/stone-suite`. */
  path: string
}

/** Title, description, canonical, OpenGraph and Twitter metadata for a page. */
export function pageMetadata({ title, description, path }: PageMetaOptions): Metadata {
  const url = path === '/' ? site.url : `${site.url}${path}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName: site.name,
      locale: site.locale,
      title: `${title} — ${site.name}`,
      description,
      url,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} — ${site.name}`,
      description,
    },
  }
}
