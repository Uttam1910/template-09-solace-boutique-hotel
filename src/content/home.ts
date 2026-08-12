import type { Artwork, Fact, Section } from './types'

export const hero = {
  eyebrow: 'Vall de Serena · Est. 2019',
  title: 'A quiet house at the head of the valley',
  standfirst:
    'Fourteen rooms in a restored farmhouse, nine hectares of terraces, and a road that ends at our gate. Solace is built for people who want to do considerably less.',
  primaryCta: { label: 'Explore rooms', href: '/rooms' },
  secondaryCta: { label: 'Discover Solace', href: '/about' },
  artwork: {
    scene: 'valley',
    seed: 'home-hero-valley',
    imageAlt:
      'A terraced limestone valley at first light with a stone house among olive trees',
  } satisfies Artwork,
  marquee: [
    'Fourteen rooms',
    'One kitchen',
    '340 metres',
    'Nine hectares',
    'No timetable',
  ],
}

export const introduction: Section & { artwork: Artwork } = {
  eyebrow: 'The valley',
  title: 'Twenty-two kilometres from the nearest town, and further than that from the noise',
  body: [
    'The Serena valley faces south-west and empties into pine above and olive below. Solace sits near the top of it, at 340 metres, in an 1830s farmhouse that spent forty years empty before we found it.',
    'What we have built is deliberately small: fourteen rooms, one kitchen, a pool cut into the old threshing floor and a great many places to sit down. The rest is the valley, which does most of the work.',
  ],
  artwork: {
    scene: 'terrace',
    seed: 'home-intro-terrace',
    imageAlt: 'A stone terrace with two low chairs looking down a wooded valley',
  },
}

export const experienceFeature: Section & { href: string; linkLabel: string; artwork: Artwork } = {
  eyebrow: 'Experiences',
  title: 'Up at five, back before the table is cleared',
  body: [
    'The old shepherds’ path climbs from behind the barn to the west ridge in about forty minutes. Leave in the dark and you reach the top a few minutes before the sun clears the far range, with the valley still under mist.',
    'It is one of five things we arrange — alongside a table in the orchard, an afternoon at a potter’s wheel, two silent hours in the pines, and a field, at night, with no light for thirty kilometres.',
  ],
  href: '/experiences',
  linkLabel: 'All five experiences',
  artwork: {
    scene: 'canopy',
    seed: 'home-experience-canopy',
    imageAlt: 'Early light between pine trunks on a slope above the house',
  },
}

export const diningPreview: Section & { href: string; linkLabel: string; artwork: Artwork; notes: string[] } = {
  eyebrow: 'Dining',
  title: 'A short menu, written at four in the afternoon',
  body: [
    'Cardo occupies the old olive store — one long room, twelve tables, a fire at the far end. Five or six dishes a night, built from four terraces of garden and whatever came up the road from the coast that morning.',
  ],
  notes: [
    'Breakfast at the long table, 08:00 – 11:00',
    'Cardo, dinner from 19:30, Tuesday to Sunday',
    'The seasonal dinner, Saturdays, eight courses',
    'The lantern lounge, from 17:00 until late',
  ],
  href: '/dining',
  linkLabel: 'Dining at Solace',
  artwork: {
    scene: 'table',
    seed: 'home-dining-table',
    imageAlt: 'A dining room table laid simply with linen and glass in low evening light',
  },
}

export const wellness: Section & { artwork: Artwork; points: { title: string; body: string }[] } = {
  eyebrow: 'Slow days',
  title: 'The pool is cut into the old threshing floor',
  body: [
    'There is no spa here in the usual sense — no menu of treatments, no relaxation area with piped water sounds. There is a long unheated pool on the threshing terrace, a wood-fired sauna at the edge of the pines, and a treatment room where two therapists from the village work by appointment.',
  ],
  points: [
    {
      title: 'The threshing pool',
      body: 'Twenty metres, unheated, open from first light. Warm enough to swim from May, bracing either side of that.',
    },
    {
      title: 'Wood-fired sauna',
      body: 'Built into the slope at the edge of the pines, lit at four each afternoon through the colder months.',
    },
    {
      title: 'Two hands, no menu',
      body: 'Massage by appointment with therapists from the village. One kind of treatment, done properly, an hour long.',
    },
  ],
  artwork: {
    scene: 'pool',
    seed: 'home-wellness-pool',
    imageAlt: 'A long stone pool on an open terrace with the valley beyond',
  },
}

export const facts: Fact[] = [
  { label: 'Opened', value: '2019' },
  { label: 'Rooms & suites', value: '14' },
  { label: 'Elevation', value: '340 m' },
  { label: 'Terraces', value: '9 ha' },
  { label: 'Nearest town', value: '22 km' },
]

export const philosophy: Section & { artwork: Artwork } = {
  eyebrow: 'How we keep house',
  title: 'Available in a minute, invisible the rest of the time',
  body: [
    'We think good hospitality is mostly restraint. Nobody will walk you through the property at length, turn down your bed while you are in the room, or ask how everything is for the fourth time in an evening.',
    'What we do instead is answer quickly, tell you the truth about the weather and the ridge, and leave the mornings entirely alone. Most guests find their own rhythm by the second day, and after that we largely get out of the way.',
  ],
  artwork: {
    scene: 'courtyard',
    seed: 'home-philosophy-courtyard',
    imageAlt: 'An empty courtyard in the middle of the day with a fig tree casting shade',
  },
}

export const closingCta = {
  eyebrow: 'Reserve',
  title: 'Rooms are held for a day while we answer',
  body: 'Send rough dates and the number of people. We will tell you what is free, what is worth taking instead, and what the valley is doing that week.',
  cta: { label: 'Make an enquiry', href: '/contact#reservation' },
  secondary: { label: 'See the rooms', href: '/rooms' },
}
