/**
 * Global facts about the (fictional) hotel.
 * Change these first when reusing this template.
 */
export const site = {
  name: 'SOLACE',
  legalName: 'Solace Valley Retreat',
  tagline: 'A quiet house in the Serena valley',
  description:
    'SOLACE is a fourteen-room retreat in a limestone valley — restored stone, long mornings and nothing much to do.',
  /** Used for canonical URLs, sitemap and OpenGraph. */
  url: 'https://solace.example.com',
  locale: 'en_GB',
  opened: '2019',
  location: {
    valley: 'Vall de Serena',
    region: 'Serena Valley',
    address: ['Camí de Serena 12', 'Vall de Serena', '07190'],
    elevation: '340 m',
    nearestTown: 'Puerto Aldena, 22 km',
    airport: 'Aldena Coast Airport, 1 h 20 min by road',
  },
  contact: {
    email: 'stay@solace.example.com',
    phone: '+34 900 000 118',
    phoneHref: '+34900000118',
    reservations: 'Reception answers between 08:00 and 21:00, valley time.',
  },
  hours: {
    checkIn: 'From 15:00',
    checkOut: 'Until 11:00',
  },
  counts: {
    rooms: '14 rooms and suites',
    land: '9 hectares of terraces',
    house: '1830s farmhouse',
  },
  social: [
    { label: 'Journal', href: '/about' },
    { label: 'Rooms', href: '/rooms' },
    { label: 'Reserve', href: '/contact' },
  ],
} as const

/** Short, honest notice repeated wherever the template imitates a real booking flow. */
export const demoNotice = 'This is a template demo. No reservation was submitted.'
