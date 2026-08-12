import type { DiningVenue, Section } from './types'

export const diningIntro: Section = {
  eyebrow: 'Dining',
  title: 'One kitchen, three rooms, a short menu',
  body: [
    'There is a single kitchen at Solace and it cooks for everyone — the long breakfast table, the restaurant in the old olive store, and the lounge where the fire is lit from October.',
    'The menu is short because the garden is small. What the terraces and the coast give us on a Tuesday is what you eat on a Tuesday.',
  ],
}

export const diningVenues: DiningVenue[] = [
  {
    slug: 'cardo',
    name: 'Cardo',
    kind: 'The restaurant',
    hours: 'Dinner, 19:30 – 22:00, Tuesday to Sunday',
    description: [
      'Cardo occupies the old olive store: one long room with a stone floor, twelve tables and a fire at the far end. The menu runs to five or six dishes a night and changes when the garden changes.',
      'Dinner is open to guests staying in the house and to a small number of outside tables, which we hold back until the afternoon.',
    ],
    notes: [
      'Five to six dishes, written each afternoon',
      'Wines from the valley and the coast, mostly small growers',
      'A vegetable menu is always available',
      'Booked at reception or on arrival',
    ],
    artwork: {
      scene: 'table',
      seed: 'dining-cardo',
      imageAlt: 'A long dining room with a stone floor and a fire at the far end',
    },
  },
  {
    slug: 'the-long-table',
    name: 'The long table',
    kind: 'Breakfast',
    hours: 'Breakfast, 08:00 – 11:00, daily',
    description: [
      'Breakfast is laid on one chestnut table in the courtyard, or inside by the window when the weather turns. Bread from the wood oven, fruit from the terraces, eggs from the village, yoghurt, honey, good coffee.',
      'Nothing is timed and nothing is cleared while you are still sitting there. If you would rather eat in your room or on your own terrace, say so the night before.',
    ],
    notes: [
      'Included with every room',
      'Bread baked each morning in the courtyard oven',
      'Eggs and cheese from two neighbouring farms',
      'Served to villas and the Residence on request',
    ],
    artwork: {
      scene: 'courtyard',
      seed: 'dining-long-table',
      imageAlt: 'A long chestnut breakfast table under a fig tree in a courtyard',
    },
  },
  {
    slug: 'the-seasonal-dinner',
    name: 'The seasonal dinner',
    kind: 'Once a week',
    hours: 'Saturdays, from 20:00',
    description: [
      'One night a week the restaurant does something longer: a set dinner of eight small courses built around whatever is at its very short peak — asparagus in April, tomatoes in August, the first oil in November.',
      'Everyone sits down at the same time. It runs to about three hours and there is no menu on the table until the end, when we write out what you ate.',
    ],
    notes: [
      'Eight courses, one sitting',
      'Twenty-four seats',
      '€110 per guest, wine pairing optional',
      'Worth reserving before you arrive',
    ],
    artwork: {
      scene: 'stone',
      seed: 'dining-seasonal',
      imageAlt: 'Vegetables and oil on a stone counter in kitchen light',
    },
  },
  {
    slug: 'the-lantern-lounge',
    name: 'The lantern lounge',
    kind: 'Bar and lounge',
    hours: 'From 17:00 until late',
    description: [
      'The room next to the entrance hall, with low chairs, the better part of the house library and a small bar that runs on vermouth, valley wine and one very good gin from the coast.',
      'In winter the fire is lit at five. In summer the lounge spills out onto the north terrace, which stays cool long after the rest of the house has given up.',
    ],
    notes: [
      'Vermouth and small plates from 17:00',
      'House library — books stay in the house',
      'Records, played quietly, guest choice welcome',
      'Open to residents and dinner guests',
    ],
    artwork: {
      scene: 'room',
      seed: 'dining-lounge',
      imageAlt: 'A low-lit lounge with deep chairs, a lit fire and full bookshelves',
    },
  },
]

export const kitchenPhilosophy: Section = {
  eyebrow: 'In the kitchen',
  title: 'We cook what arrived this morning',
  body: [
    'The garden runs along four terraces below the house and supplies most of what appears on the plate between April and October. What it cannot give us comes from within an hour: fish landed at Puerto Aldena, cheese from the farm at the head of the valley, flour from a mill two villages over.',
    'The consequence is a short menu and occasional disappointment — we run out of things. We think that is the honest version of cooking from a garden, and we would rather write a new menu at four in the afternoon than order in something to fill a gap.',
    'Every dietary requirement is genuinely fine. Tell us when you book and the kitchen will build around it rather than subtract from it.',
  ],
}
