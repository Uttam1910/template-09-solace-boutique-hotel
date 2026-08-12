import type { ReactNode } from 'react'

import type { ArtworkScene } from '@/content/types'

/**
 * Deterministic SVG scene drawing.
 *
 * Every scene is composed inside a 1200 x 800 viewBox and painted with CSS
 * custom properties (`--art-*`, declared in globals.css), so the artwork
 * repaints itself for the light and dark palettes without any JavaScript.
 *
 * The same seed always produces the same picture, which keeps server and
 * client output identical and lets a designer "reroll" a scene by editing
 * one string in `src/content`.
 */

const W = 1200
const H = 800

/* ---------------------------------------------------------------- randomness */

function hashSeed(seed: string): number {
  let h = 2166136261
  for (let i = 0; i < seed.length; i += 1) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

type Rng = () => number

/** Document-unique ids for the gradients and filters a scene references. */
interface Ids {
  sky: string
  night: string
  haze: string
  rake: string
  glow: string
  grain: string
}

function makeRng(seed: string): Rng {
  let a = hashSeed(seed)
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const between = (rng: Rng, min: number, max: number) => min + rng() * (max - min)
const n = (value: number) => Math.round(value * 100) / 100

/* ------------------------------------------------------------------- drawing */

/** A soft, smoothly curved horizon line closed to the bottom of the frame. */
function ridgePath(rng: Rng, baseY: number, amplitude: number, steps = 6): string {
  const points: { x: number; y: number }[] = []
  for (let i = 0; i <= steps; i += 1) {
    points.push({
      x: (W / steps) * i,
      y: baseY + (rng() - 0.5) * 2 * amplitude,
    })
  }
  const first = points[0]!
  let d = `M0,${n(first.y)}`
  for (let i = 1; i < points.length; i += 1) {
    const previous = points[i - 1]!
    const point = points[i]!
    const midX = n((previous.x + point.x) / 2)
    d += ` C${midX},${n(previous.y)} ${midX},${n(point.y)} ${n(point.x)},${n(point.y)}`
  }
  return `${d} L${W},${H} L0,${H} Z`
}

function OliveTree({ x, y, scale, rng }: { x: number; y: number; scale: number; rng: Rng }) {
  const puffs = Array.from({ length: 4 }, () => ({
    cx: n(between(rng, -18, 18) * scale),
    cy: n(between(rng, -14, 6) * scale),
    rx: n(between(rng, 22, 34) * scale),
    ry: n(between(rng, 16, 24) * scale),
  }))
  return (
    <g transform={`translate(${n(x)} ${n(y)})`}>
      <rect
        x={n(-2 * scale)}
        y={n(-22 * scale)}
        width={n(4 * scale)}
        height={n(34 * scale)}
        fill="var(--art-wood)"
      />
      {puffs.map((puff, index) => (
        <ellipse
          key={index}
          cx={puff.cx}
          cy={n(puff.cy - 30 * scale)}
          rx={puff.rx}
          ry={puff.ry}
          fill={index % 2 === 0 ? 'var(--art-foliage)' : 'var(--art-foliage-2)'}
        />
      ))}
    </g>
  )
}

function Chair({ x, y, scale = 1, flip = false }: { x: number; y: number; scale?: number; flip?: boolean }) {
  return (
    <g transform={`translate(${n(x)} ${n(y)}) scale(${flip ? -scale : scale} ${scale})`}>
      {/* back post, seat and front leg drawn as one silhouette */}
      <path
        d="M0,0 L0,-98 L15,-98 L15,-46 L76,-46 L76,0 L63,0 L63,-34 L15,-34 L15,0 Z"
        fill="var(--art-wood-2)"
      />
      {/* woven back and a cushion */}
      <rect x="15" y="-92" width="9" height="46" fill="var(--art-wood-2)" opacity="0.7" />
      <rect x="15" y="-56" width="61" height="12" fill="var(--art-linen)" opacity="0.8" />
      <ellipse cx="38" cy="2" rx="52" ry="6" fill="var(--art-shadow)" opacity="0.16" />
    </g>
  )
}

/* -------------------------------------------------------------------- scenes */

function Valley(rng: Rng, ids: Ids) {
  const sunX = n(between(rng, 220, 980))
  const sunY = n(between(rng, 150, 240))
  const trees = Array.from({ length: 9 }, () => ({
    x: between(rng, 30, 1170),
    y: between(rng, 596, 748),
    scale: between(rng, 0.7, 1.3),
  }))
  return (
    <>
      <rect width={W} height={H} fill={`url(#${ids.sky})`} />
      <circle cx={sunX} cy={sunY} r="150" fill={`url(#${ids.glow})`} />
      <circle cx={sunX} cy={sunY} r="34" fill="var(--art-light)" opacity="0.9" />
      <path d={ridgePath(rng, 330, 46, 5)} fill="var(--art-far)" />
      <rect y="300" width={W} height="140" fill={`url(#${ids.haze})`} />
      <path d={ridgePath(rng, 420, 54, 6)} fill="var(--art-mid)" />
      <path d={ridgePath(rng, 520, 40, 7)} fill="var(--art-near)" />
      <path d={ridgePath(rng, 620, 26, 8)} fill="var(--art-ground)" />
      {/* terrace retaining lines on the near slope */}
      {[665, 705, 748].map((y, index) => (
        <path
          key={y}
          d={`M0,${y} C300,${y - 14 - index * 4} 900,${y + 12 + index * 3} ${W},${y - 6}`}
          fill="none"
          stroke="var(--art-shadow)"
          strokeWidth="3"
          opacity="0.22"
        />
      ))}
      {/* the house */}
      <g transform={`translate(${n(between(rng, 380, 760))} 622)`}>
        <path d="M-46,0 L-46,-34 L0,-58 L46,-34 L46,0 Z" fill="var(--art-stone)" />
        <path d="M-52,-32 L0,-62 L52,-32 Z" fill="var(--art-stone-2)" />
        <rect x="-24" y="-24" width="12" height="18" fill="var(--art-shadow)" opacity="0.55" />
        <rect x="12" y="-24" width="12" height="18" fill="var(--art-shadow)" opacity="0.55" />
      </g>
      {trees.map((tree, index) => (
        <OliveTree key={index} x={tree.x} y={tree.y} scale={tree.scale} rng={rng} />
      ))}
    </>
  )
}

function Terrace(rng: Rng, ids: Ids) {
  const floorY = 470
  const rafters = Array.from({ length: 11 }, (_, index) => 40 + index * 112)
  return (
    <>
      <rect width={W} height={H} fill={`url(#${ids.sky})`} />
      <circle cx={n(between(rng, 300, 900))} cy="200" r="190" fill={`url(#${ids.glow})`} />
      <path d={ridgePath(rng, 300, 40, 5)} fill="var(--art-far)" />
      <path d={ridgePath(rng, 380, 36, 6)} fill="var(--art-mid)" />
      <path d={ridgePath(rng, 440, 22, 6)} fill="var(--art-near)" />

      {/* terrace floor */}
      <rect y={floorY} width={W} height={H - floorY} fill="var(--art-stone)" />
      {/* pergola shadows raking across the stone */}
      {rafters.map((x, index) => (
        <path
          key={`shadow-${x}`}
          d={`M${n(x - 190)},800 L${n(x + 10)},${floorY} L${n(x + 52)},${floorY} L${n(x - 130)},800 Z`}
          fill="var(--art-shadow)"
          opacity={index % 2 === 0 ? 0.08 : 0.055}
        />
      ))}
      {[floorY + 62, floorY + 150, floorY + 262].map((y) => (
        <line
          key={y}
          x1="0"
          y1={n(y)}
          x2={W}
          y2={n(y)}
          stroke="var(--art-shadow)"
          strokeWidth="2"
          opacity="0.12"
        />
      ))}

      {/* parapet wall */}
      <rect y={n(floorY - 40)} width={W} height="40" fill="var(--art-stone-2)" />
      <rect y={n(floorY - 46)} width={W} height="7" fill="var(--art-linen)" opacity="0.55" />

      {/* two chairs and a low table */}
      <Chair x={252} y={726} scale={1.75} />
      <g transform="translate(470 726)">
        <ellipse cx="0" cy="2" rx="52" ry="6" fill="var(--art-shadow)" opacity="0.16" />
        <rect x="-46" y="-52" width="92" height="9" fill="var(--art-wood-2)" />
        <rect x="-36" y="-43" width="7" height="43" fill="var(--art-wood-2)" />
        <rect x="29" y="-43" width="7" height="43" fill="var(--art-wood-2)" />
      </g>
      <Chair x={706} y={726} scale={1.75} flip />

      {/* potted olive at the end of the terrace */}
      <g transform="translate(1030 716)">
        <path d="M-40,0 L-31,-68 L31,-68 L40,0 Z" fill="var(--art-stone-2)" />
        <rect x="-33" y="-74" width="66" height="8" fill="var(--art-linen)" opacity="0.6" />
        <OliveTree x={0} y={-74} scale={1.7} rng={rng} />
      </g>

      {/* pergola overhead */}
      <rect y="0" width={W} height="30" fill="var(--art-wood)" />
      {rafters.map((x) => (
        <rect key={x} x={n(x)} y="0" width="26" height="96" fill="var(--art-wood)" />
      ))}
      <rect y="96" width={W} height="16" fill="var(--art-wood-2)" opacity="0.85" />
    </>
  )
}

function Courtyard(rng: Rng, ids: Ids) {
  const arches = [180, 470, 760]
  return (
    <>
      <rect width={W} height={H} fill="var(--art-stone)" />
      <rect width={W} height="150" fill={`url(#${ids.sky})`} />
      <rect y="150" width={W} height="40" fill="var(--art-stone-2)" />
      {/* arcade */}
      {arches.map((x) => (
        <g key={x}>
          <path
            d={`M${x},560 L${x},330 A110,110 0 0 1 ${x + 220},330 L${x + 220},560 Z`}
            fill="var(--art-shadow)"
            opacity="0.62"
          />
          <path
            d={`M${x},560 L${x},330 A110,110 0 0 1 ${x + 220},330 L${x + 220},560 Z`}
            fill="none"
            stroke="var(--art-stone-2)"
            strokeWidth="10"
          />
        </g>
      ))}
      <rect y="560" width={W} height="240" fill="var(--art-stone-2)" />
      {[600, 660, 730].map((y, index) => (
        <line
          key={y}
          x1="0"
          y1={y}
          x2={W}
          y2={y}
          stroke="var(--art-shadow)"
          strokeWidth="2"
          opacity={0.14 + index * 0.03}
        />
      ))}
      {/* diagonal light falling across the courtyard */}
      <path
        d={`M${n(between(rng, 120, 300))},800 L${n(between(rng, 520, 700))},150 L${n(between(rng, 760, 900))},150 L${n(between(rng, 620, 820))},800 Z`}
        fill="var(--art-light)"
        opacity="0.14"
      />
      {/* fig tree */}
      <g transform={`translate(${n(between(rng, 850, 1030))} 620)`}>
        <path d="M-6,0 L-10,-120 L10,-120 L6,0 Z" fill="var(--art-wood)" />
        <path d="M-8,-96 L-70,-150" stroke="var(--art-wood)" strokeWidth="8" fill="none" />
        <path d="M8,-104 L74,-146" stroke="var(--art-wood)" strokeWidth="8" fill="none" />
        {Array.from({ length: 9 }, (_, index) => (
          <ellipse
            key={index}
            cx={n(between(rng, -120, 120))}
            cy={n(between(rng, -230, -130))}
            rx={n(between(rng, 40, 74))}
            ry={n(between(rng, 26, 46))}
            fill={index % 2 === 0 ? 'var(--art-foliage)' : 'var(--art-foliage-2)'}
            opacity="0.95"
          />
        ))}
      </g>
    </>
  )
}

function Room(rng: Rng, ids: Ids) {
  const windowX = n(between(rng, 620, 760))
  return (
    <>
      <rect width={W} height={H} fill="var(--art-stone)" />
      {/* floor */}
      <rect y="600" width={W} height="200" fill="var(--art-wood-2)" />
      {[624, 660, 704, 756].map((y) => (
        <line key={y} x1="0" y1={y} x2={W} y2={y} stroke="var(--art-shadow)" strokeWidth="2" opacity="0.16" />
      ))}
      {/* window with a glimpse of the valley */}
      <g>
        <rect x={windowX} y="150" width="330" height="450" fill="var(--art-shadow)" opacity="0.5" />
        <rect x={windowX + 16} y="166" width="298" height="418" fill={`url(#${ids.sky})`} />
        <path
          d={`M${windowX + 16},430 C${windowX + 90},390 ${windowX + 200},450 ${windowX + 314},404 L${windowX + 314},584 L${windowX + 16},584 Z`}
          fill="var(--art-mid)"
        />
        <path
          d={`M${windowX + 16},500 C${windowX + 120},470 ${windowX + 220},520 ${windowX + 314},492 L${windowX + 314},584 L${windowX + 16},584 Z`}
          fill="var(--art-near)"
        />
        <rect x={windowX} y="150" width="330" height="450" fill="none" stroke="var(--art-stone-2)" strokeWidth="18" />
      </g>
      {/* light pooling on the floor */}
      <path d={`M${windowX - 30},600 L${windowX + 330},600 L${windowX + 150},800 L${windowX - 420},800 Z`} fill="var(--art-light)" opacity="0.16" />
      {/* bed */}
      <g transform="translate(90 380)">
        <rect x="0" y="-40" width="30" height="260" fill="var(--art-wood)" />
        <rect x="30" y="120" width="440" height="100" fill="var(--art-linen)" />
        <rect x="30" y="200" width="440" height="24" fill="var(--art-shadow)" opacity="0.28" />
        <rect x="30" y="176" width="440" height="30" fill="var(--art-foliage-2)" opacity="0.55" />
        <rect x="56" y="84" width="150" height="46" rx="8" fill="var(--art-linen)" />
        <rect x="216" y="84" width="150" height="46" rx="8" fill="var(--art-linen)" />
        <rect x="56" y="84" width="150" height="46" rx="8" fill="var(--art-shadow)" opacity="0.08" />
      </g>
      {/* side table and lamp */}
      <g transform="translate(586 520)">
        <rect x="0" y="0" width="8" height="80" fill="var(--art-wood)" />
        <rect x="60" y="0" width="8" height="80" fill="var(--art-wood)" />
        <rect x="-8" y="-10" width="84" height="12" fill="var(--art-wood)" />
        <path d="M14,-10 L22,-52 L46,-52 L54,-10 Z" fill="var(--art-brass)" opacity="0.85" />
      </g>
    </>
  )
}

function Pool(rng: Rng, ids: Ids) {
  const waterTop = 470
  const waterBottom = 682
  const trees = [220, 430, 900, 1070]
  return (
    <>
      <rect width={W} height={H} fill={`url(#${ids.sky})`} />
      <circle cx={n(between(rng, 260, 940))} cy="150" r="180" fill={`url(#${ids.glow})`} />
      <path d={ridgePath(rng, 250, 30, 5)} fill="var(--art-far)" opacity="0.85" />

      {/* cypress and olive standing behind the wall */}
      {trees.map((x, index) =>
        index % 2 === 0 ? (
          <path
            key={x}
            d={`M${x},306 C${x - 27},226 ${x - 19},126 ${x},72 C${x + 19},126 ${x + 27},226 ${x},306 Z`}
            fill="var(--art-foliage-2)"
          />
        ) : (
          <OliveTree key={x} x={x} y={306} scale={2.2} rng={rng} />
        ),
      )}

      {/* garden wall */}
      <rect y="306" width={W} height="82" fill="var(--art-stone-2)" />
      <rect y="300" width={W} height="10" fill="var(--art-linen)" opacity="0.5" />
      <rect y="364" width={W} height="24" fill="var(--art-shadow)" opacity="0.12" />

      {/* far terrace with two loungers */}
      <rect y="388" width={W} height={n(waterTop - 388)} fill="var(--art-stone)" />
      {[250, 830].map((x) => (
        <g key={x} transform={`translate(${x} 452) scale(0.72)`}>
          <ellipse cx="76" cy="4" rx="86" ry="7" fill="var(--art-shadow)" opacity="0.14" />
          <path d="M0,0 L9,-32 L118,-32 L118,0 Z" fill="var(--art-linen)" />
          <path d="M100,-32 L146,-70 L160,-56 L118,-26 Z" fill="var(--art-linen)" />
          <rect x="6" y="0" width="7" height="18" fill="var(--art-wood-2)" />
          <rect x="108" y="0" width="7" height="18" fill="var(--art-wood-2)" />
        </g>
      ))}

      {/* water */}
      <rect y={waterTop} width={W} height={n(waterBottom - waterTop)} fill="var(--art-water)" />
      <rect y={waterTop} width={W} height="34" fill="var(--art-water-2)" opacity="0.8" />
      {/* reflections, broken into ripples rather than solid bars */}
      {trees.flatMap((x) =>
        Array.from({ length: 9 }, (_, index) => {
          const width = between(rng, 26, 58)
          return (
            <rect
              key={`reflection-${x}-${index}`}
              x={n(x - width / 2 + between(rng, -10, 10))}
              y={n(waterTop + 12 + index * 15)}
              width={n(width)}
              height={n(between(rng, 4, 8))}
              fill="var(--art-foliage-2)"
              opacity={n(0.26 - index * 0.02)}
            />
          )
        }),
      )}
      {Array.from({ length: 11 }, (_, index) => {
        const y = waterTop + 26 + index * 19
        return (
          <rect
            key={index}
            x={n(between(rng, 0, 520))}
            y={n(y)}
            width={n(between(rng, 200, 640))}
            height="3"
            fill="var(--art-light)"
            opacity={n(between(rng, 0.1, 0.3))}
          />
        )
      })}

      {/* near coping and deck */}
      <rect y={waterBottom} width={W} height="34" fill="var(--art-linen)" />
      <rect y={n(waterBottom + 34)} width={W} height={n(H - waterBottom - 34)} fill="var(--art-stone)" />
      <line
        x1="0"
        y1={n(waterBottom + 74)}
        x2={W}
        y2={n(waterBottom + 74)}
        stroke="var(--art-shadow)"
        strokeWidth="2"
        opacity="0.14"
      />
      {/* a towel left on the near coping */}
      <g transform={`translate(${n(between(rng, 140, 900))} ${waterBottom + 34})`}>
        <path d="M0,0 L86,0 L78,66 L8,66 Z" fill="var(--art-linen)" />
        <path d="M0,0 L86,0 L84,14 L2,14 Z" fill="var(--art-shadow)" opacity="0.12" />
      </g>
    </>
  )
}

function Canopy(rng: Rng, ids: Ids) {
  const trunks = Array.from({ length: 16 }, () => {
    const depth = rng()
    return {
      x: between(rng, -40, W + 40),
      width: 10 + depth * 34,
      opacity: 0.28 + depth * 0.7,
      lean: between(rng, -22, 22),
      top: between(rng, 40, 190),
    }
  }).sort((a, b) => a.width - b.width)
  const canopy = Array.from({ length: 22 }, () => ({
    cx: between(rng, -60, W + 60),
    cy: between(rng, -60, 130),
    rx: between(rng, 90, 200),
    ry: between(rng, 50, 110),
  }))
  return (
    <>
      <rect width={W} height={H} fill={`url(#${ids.sky})`} />
      <rect width={W} height={H} fill="var(--art-foliage-2)" opacity="0.18" />
      {/* shafts of light */}
      {[0, 1, 2].map((index) => {
        const x = n(between(rng, 100, 900))
        return (
          <path
            key={index}
            d={`M${x},0 L${x + 120},0 L${x + 300},800 L${x + 60},800 Z`}
            fill="var(--art-light)"
            opacity="0.1"
          />
        )
      })}
      {trunks.map((trunk, index) => (
        <g key={index} opacity={n(trunk.opacity)}>
          <path
            d={`M${n(trunk.x)},${n(trunk.top)} L${n(trunk.x + trunk.width)},${n(trunk.top)} L${n(trunk.x + trunk.width + trunk.lean)},720 L${n(trunk.x + trunk.lean)},720 Z`}
            fill="var(--art-wood)"
          />
          <rect
            x={n(trunk.x)}
            y={n(trunk.top)}
            width={n(trunk.width * 0.3)}
            height={720}
            fill="var(--art-light)"
            opacity="0.14"
          />
        </g>
      ))}
      {/* the canopy itself, closing the top of the frame */}
      {canopy.map((puff, index) => (
        <ellipse
          key={index}
          cx={n(puff.cx)}
          cy={n(puff.cy)}
          rx={n(puff.rx)}
          ry={n(puff.ry)}
          fill={index % 2 === 0 ? 'var(--art-foliage)' : 'var(--art-foliage-2)'}
          opacity="0.92"
        />
      ))}
      {/* forest floor */}
      <path d="M0,700 C280,676 900,724 1200,690 L1200,800 L0,800 Z" fill="var(--art-ground)" />
      {Array.from({ length: 12 }, (_, index) => (
        <ellipse
          key={index}
          cx={n(between(rng, 0, W))}
          cy={n(between(rng, 706, 790))}
          rx={n(between(rng, 30, 90))}
          ry={n(between(rng, 6, 16))}
          fill="var(--art-shadow)"
          opacity="0.16"
        />
      ))}
    </>
  )
}

function Table(rng: Rng, ids: Ids) {
  const candleX = n(between(rng, 520, 700))
  const settings = [220, 470, 760, 1000]
  return (
    <>
      <rect width={W} height={H} fill="var(--art-shadow)" />
      <rect width={W} height={H} fill={`url(#${ids.sky})`} opacity="0.45" />
      <rect y="0" width={W} height="330" fill="var(--art-stone)" opacity="0.4" />
      <circle cx={candleX} cy="330" r="300" fill={`url(#${ids.glow})`} />

      {/* a low pendant over the table */}
      <g transform={`translate(${n(between(rng, 300, 900))} 0)`}>
        <rect x="-2" y="0" width="4" height="150" fill="var(--art-shadow)" opacity="0.6" />
        <path d="M-54,150 L54,150 L34,208 L-34,208 Z" fill="var(--art-brass)" />
        <ellipse cx="0" cy="208" rx="34" ry="9" fill="var(--art-light)" opacity="0.75" />
        <circle cx="0" cy="214" r="90" fill={`url(#${ids.glow})`} />
      </g>

      {/* chair backs behind the table */}
      {settings.map((x) => (
        <rect key={`chair-${x}`} x={n(x - 46)} y="352" width="92" height="130" fill="var(--art-wood)" opacity="0.5" />
      ))}

      {/* table */}
      <path d="M-40,470 L1240,470 L1200,566 L0,566 Z" fill="var(--art-linen)" />
      {/* the cloth falls almost to the floor */}
      <rect y="566" width={W} height="164" fill="var(--art-linen)" />
      <rect y="566" width={W} height="164" fill="var(--art-shadow)" opacity="0.1" />
      {[90, 320, 610, 880, 1120].map((x) => (
        <rect key={x} x={n(x)} y="566" width="3" height="164" fill="var(--art-shadow)" opacity="0.09" />
      ))}
      <rect y="730" width={W} height="70" fill="var(--art-wood-2)" />
      <rect y="730" width={W} height="26" fill="var(--art-shadow)" opacity="0.28" />
      {/* runner down the middle of the cloth */}
      <path d="M-40,486 L1240,486 L1232,512 L-32,512 Z" fill="var(--art-shadow)" opacity="0.08" />

      {/* place settings */}
      {settings.map((x, index) => (
        <g key={x}>
          <ellipse cx={x} cy={n(524 + index * 3)} rx="92" ry="27" fill="var(--art-shadow)" opacity="0.12" />
          <ellipse cx={x} cy={n(518 + index * 3)} rx="88" ry="26" fill="var(--art-stone)" />
          <ellipse cx={x} cy={n(516 + index * 3)} rx="62" ry="18" fill="var(--art-stone-2)" opacity="0.75" />
          <ellipse cx={x} cy={n(515 + index * 3)} rx="34" ry="10" fill="var(--art-linen)" opacity="0.5" />
          {/* folded napkin to the left of each plate */}
          <rect x={n(x - 152)} y="496" width="46" height="28" fill="var(--art-stone)" />
          <rect x={n(x - 152)} y="496" width="46" height="7" fill="var(--art-shadow)" opacity="0.16" />
        </g>
      ))}

      {/* glasses */}
      {[318, 606, 872].map((x) => (
        <g key={x} transform={`translate(${x} 476)`}>
          <path d="M-17,-74 L17,-74 L11,-26 L-11,-26 Z" fill="var(--art-light)" opacity="0.42" />
          <path d="M-17,-74 L17,-74 L15,-58 L-15,-58 Z" fill="var(--art-light)" opacity="0.28" />
          <rect x="-2" y="-26" width="4" height="20" fill="var(--art-light)" opacity="0.42" />
          <ellipse cx="0" cy="-6" rx="15" ry="5" fill="var(--art-light)" opacity="0.38" />
        </g>
      ))}

      {/* bottle and candle */}
      <g transform={`translate(${n(between(rng, 380, 900))} 476)`}>
        <path d="M-17,0 L-17,-98 L-6,-126 L-6,-154 L6,-154 L6,-126 L17,-98 L17,0 Z" fill="var(--art-foliage)" opacity="0.9" />
        <rect x="-17" y="-72" width="34" height="30" fill="var(--art-linen)" opacity="0.35" />
      </g>
      <g transform={`translate(${candleX} 476)`}>
        <rect x="-10" y="-78" width="20" height="78" fill="var(--art-linen)" />
        <rect x="-10" y="-78" width="6" height="78" fill="var(--art-light)" opacity="0.3" />
        <ellipse cx="0" cy="-90" rx="7" ry="14" fill="var(--art-light)" />
      </g>
    </>
  )
}

function Bath(rng: Rng) {
  return (
    <>
      <rect width={W} height={H} fill="var(--art-stone)" />
      {/* arched niche */}
      <path
        d="M420,800 L420,330 A180,180 0 0 1 780,330 L780,800 Z"
        fill="var(--art-stone-2)"
      />
      <path
        d="M456,800 L456,340 A144,144 0 0 1 744,340 L744,800 Z"
        fill="var(--art-shadow)"
        opacity="0.35"
      />
      {/* window light from the left */}
      <path d={`M0,${n(between(rng, 90, 170))} L300,${n(between(rng, 40, 120))} L520,800 L0,800 Z`} fill="var(--art-light)" opacity="0.13" />
      {/* stone bath */}
      <g transform="translate(600 640)">
        <path d="M-280,-60 L280,-60 L232,110 L-232,110 Z" fill="var(--art-stone-2)" />
        <ellipse cx="0" cy="-60" rx="280" ry="52" fill="var(--art-stone)" />
        <ellipse cx="0" cy="-58" rx="238" ry="40" fill="var(--art-water)" />
        <ellipse cx="-60" cy="-62" rx="90" ry="12" fill="var(--art-light)" opacity="0.2" />
      </g>
      {/* tap */}
      <g transform="translate(600 470)">
        <rect x="-4" y="-70" width="8" height="70" fill="var(--art-brass)" />
        <rect x="-4" y="-74" width="66" height="8" fill="var(--art-brass)" />
      </g>
      {/* towel rail */}
      <g transform="translate(1000 430)">
        <rect x="0" y="0" width="6" height="150" fill="var(--art-brass)" opacity="0.8" />
        <rect x="-70" y="0" width="150" height="10" fill="var(--art-brass)" opacity="0.8" />
        <rect x="-56" y="8" width="60" height="190" fill="var(--art-linen)" />
        <rect x="10" y="8" width="52" height="150" fill="var(--art-linen)" opacity="0.85" />
      </g>
    </>
  )
}

function Stone(rng: Rng, ids: Ids) {
  const patches = Array.from({ length: 14 }, () => ({
    cx: between(rng, 0, W),
    cy: between(rng, 0, H),
    rx: between(rng, 120, 380),
    ry: between(rng, 80, 220),
    opacity: between(rng, 0.05, 0.16),
  }))
  const joints = Array.from({ length: 4 }, () => between(rng, 90, 720))
  return (
    <>
      <rect width={W} height={H} fill="var(--art-stone)" />
      {patches.map((patch, index) => (
        <ellipse
          key={index}
          cx={n(patch.cx)}
          cy={n(patch.cy)}
          rx={n(patch.rx)}
          ry={n(patch.ry)}
          fill={index % 3 === 0 ? 'var(--art-stone-2)' : 'var(--art-linen)'}
          opacity={n(patch.opacity)}
        />
      ))}
      {joints.map((y, index) => (
        <path
          key={index}
          d={`M0,${n(y)} C300,${n(y + between(rng, -14, 14))} 800,${n(y + between(rng, -18, 18))} ${W},${n(y + between(rng, -12, 12))}`}
          fill="none"
          stroke="var(--art-shadow)"
          strokeWidth={index % 2 === 0 ? 3 : 2}
          opacity="0.2"
        />
      ))}
      {/* raking light across the surface */}
      <rect width={W} height={H} fill={`url(#${ids.rake})`} />
    </>
  )
}

function Night(rng: Rng, ids: Ids) {
  const stars = Array.from({ length: 130 }, () => ({
    cx: between(rng, 0, W),
    cy: between(rng, 0, 560),
    r: between(rng, 0.6, 2.4),
    opacity: between(rng, 0.25, 1),
  }))
  return (
    <>
      <rect width={W} height={H} fill={`url(#${ids.night})`} />
      {/* the band of the galaxy, drawn as a soft glow rather than a shape */}
      <ellipse
        cx="620"
        cy="240"
        rx="660"
        ry="170"
        fill={`url(#${ids.glow})`}
        opacity="0.5"
        transform="rotate(-14 620 240)"
      />
      {stars.map((star, index) => (
        <circle
          key={index}
          cx={n(star.cx)}
          cy={n(star.cy)}
          r={n(star.r)}
          fill="var(--art-light)"
          opacity={n(star.opacity)}
        />
      ))}
      <path d={ridgePath(rng, 560, 46, 5)} fill="var(--art-night-ridge)" />
      <path d={ridgePath(rng, 660, 30, 6)} fill="var(--art-night-ridge-2)" />
      {/* a single lantern on the near slope */}
      <g transform={`translate(${n(between(rng, 220, 960))} 720)`}>
        <circle cx="0" cy="-16" r="70" fill={`url(#${ids.glow})`} />
        <rect x="-9" y="-30" width="18" height="26" fill="var(--art-brass)" />
        <circle cx="0" cy="-18" r="6" fill="var(--art-light)" />
      </g>
    </>
  )
}

const painters: Record<ArtworkScene, (rng: Rng, ids: Ids) => ReactNode> = {
  valley: Valley,
  terrace: Terrace,
  courtyard: Courtyard,
  room: Room,
  pool: Pool,
  canopy: Canopy,
  table: Table,
  bath: Bath,
  stone: Stone,
  night: Night,
}

export function SceneArtwork({ scene, seed }: { scene: ArtworkScene; seed: string }) {
  const key = `${scene}:${seed}`
  const rng = makeRng(key)
  // Ids are derived from the scene and seed, so they are stable between
  // renders and unique to each distinct piece of artwork on the page.
  const uid = hashSeed(key).toString(36)
  const ids: Ids = {
    sky: `sky-${uid}`,
    night: `night-${uid}`,
    haze: `haze-${uid}`,
    rake: `rake-${uid}`,
    glow: `glow-${uid}`,
    grain: `grain-${uid}`,
  }
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={ids.sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--art-sky-top)" />
          <stop offset="100%" stopColor="var(--art-sky-bottom)" />
        </linearGradient>
        <linearGradient id={ids.night} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--art-night-top)" />
          <stop offset="100%" stopColor="var(--art-night-bottom)" />
        </linearGradient>
        <linearGradient id={ids.haze} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--art-haze)" stopOpacity="0" />
          <stop offset="60%" stopColor="var(--art-haze)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--art-haze)" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={ids.rake} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--art-light)" stopOpacity="0.22" />
          <stop offset="55%" stopColor="var(--art-light)" stopOpacity="0" />
          <stop offset="100%" stopColor="var(--art-shadow)" stopOpacity="0.22" />
        </linearGradient>
        <radialGradient id={ids.glow}>
          <stop offset="0%" stopColor="var(--art-light)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--art-light)" stopOpacity="0" />
        </radialGradient>
        <filter id={ids.grain} x="0" y="0" width="100%" height="100%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="3"
            seed={hashSeed(seed) % 100}
          />
          <feColorMatrix type="saturate" values="0" />
        </filter>
      </defs>
      {painters[scene](rng, ids)}
      {/* film grain, then a light rake across the whole frame */}
      <rect
        width={W}
        height={H}
        filter={`url(#${ids.grain})`}
        opacity={scene === 'night' ? 0.1 : 0.14}
        style={{ mixBlendMode: 'overlay' }}
      />
      {scene !== 'stone' ? (
        <rect width={W} height={H} fill={`url(#${ids.rake})`} opacity="0.35" />
      ) : null}
    </svg>
  )
}
