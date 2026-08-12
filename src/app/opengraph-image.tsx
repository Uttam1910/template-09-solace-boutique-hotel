import { ImageResponse } from 'next/og'

import { site } from '@/content/site'

export const alt = `${site.name} — ${site.tagline}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

/** Static share card: warm black, a bronze rule and the wordmark. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#131210',
          color: '#ece5d7',
          padding: '64px 72px',
          border: '1px solid #322e27',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 20, letterSpacing: 6, textTransform: 'uppercase', color: '#938c7f' }}>
          <span>{site.location.valley}</span>
          <span>Est. {site.opened}</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 132, letterSpacing: 28, color: '#ece5d7' }}>{site.name}</span>
          <span style={{ marginTop: 28, fontSize: 34, color: '#c8c0b1', maxWidth: 820 }}>
            {site.tagline}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <span style={{ width: 120, height: 2, background: '#c09a5e' }} />
          <span style={{ fontSize: 20, letterSpacing: 6, textTransform: 'uppercase', color: '#938c7f' }}>
            {site.counts.rooms}
          </span>
        </div>
      </div>
    ),
    size,
  )
}
