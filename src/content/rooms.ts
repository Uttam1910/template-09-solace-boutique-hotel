import type { Room } from './types'

export const roomsIntro = {
  eyebrow: 'Rooms & suites',
  title: 'Fourteen rooms, no two alike',
  body: [
    'The old farmhouse gave us thick walls, small windows and cool floors. The new timber pavilions gave us light. Every room sits somewhere between the two.',
    'Rates are shown per night for two guests and include breakfast at the long table. Prices below are fictional display values for this template.',
  ],
}

export const rooms: Room[] = [
  {
    slug: 'garden-room',
    name: 'Garden Room',
    category: 'Room',
    short:
      'A calm ground-floor room opening onto the walled olive garden, with a deep stone sill wide enough to sit on.',
    description: [
      'The Garden Rooms occupy the lower floor of the original house, where the walls are almost a metre thick and the temperature barely moves between noon and midnight. Lime plaster, an oak floor laid in wide boards, and a single deep window facing the walled garden.',
      'Mornings arrive slowly here. The light comes over the east terrace at around seven and lands on the far wall, and by the time you have made tea it has crossed the room. Nothing about this room asks for your attention.',
    ],
    price: 'From €280',
    priceNote: 'per night, two guests, breakfast included',
    size: '28 m²',
    occupancy: '2 guests',
    bed: 'King, linen and wool',
    view: 'Walled olive garden',
    amenities: [
      'Lime-plaster walls, oak floors',
      'Deep stone window sill',
      'Walk-in rain shower',
      'Filtered still water on tap',
      'Valley tea and stovetop coffee',
      'No television',
    ],
    highlights: [
      'Ground floor, step-free from the courtyard',
      'Coolest rooms in the house through summer',
      'Direct access to the olive garden',
    ],
    artwork: {
      scene: 'room',
      seed: 'garden-room-hero',
      imageAlt: 'A quiet plastered guest room with a deep window opening onto a garden',
    },
    gallery: [
      {
        scene: 'stone',
        seed: 'garden-room-wall',
        imageAlt: 'Close view of hand-troweled lime plaster catching low light',
      },
      {
        scene: 'courtyard',
        seed: 'garden-room-court',
        imageAlt: 'The walled olive garden seen from the room doorway',
      },
      {
        scene: 'bath',
        seed: 'garden-room-bath',
        imageAlt: 'A stone basin set into an arched niche',
      },
    ],
    atmosphere: {
      title: 'A room for the first two days',
      body: 'Guests who arrive tired tend to book a Garden Room and then not leave it much. The thick walls hold the quiet, and the garden door means you can be outside without being seen.',
    },
  },
  {
    slug: 'courtyard-suite',
    name: 'Courtyard Suite',
    category: 'Suite',
    short:
      'A two-part suite around the inner courtyard, with a sitting room shaded by the old fig and a separate sleeping alcove.',
    description: [
      'Two rooms rather than one: a sitting room with a low table and a pair of woven chairs, and a sleeping alcove set back behind a plaster arch. The courtyard door stands open most of the year, and the fig tree does the work of a curtain.',
      'The suite occupies what was once the granary. We kept the old lintel, the iron hook in the ceiling and the small square window that lights the alcove at the end of the day.',
    ],
    price: 'From €420',
    priceNote: 'per night, two guests, breakfast included',
    size: '42 m²',
    occupancy: '2 guests',
    bed: 'King in a separate alcove',
    view: 'Inner courtyard and fig',
    amenities: [
      'Separate sitting room',
      'Private courtyard seating',
      'Stone bath and rain shower',
      'Writing desk and reading lamp',
      'Valley tea and stovetop coffee',
      'Wool throws, linen bedding',
    ],
    highlights: [
      'The most shaded rooms in high summer',
      'Two distinct spaces for longer stays',
      'Steps from the long breakfast table',
    ],
    artwork: {
      scene: 'courtyard',
      seed: 'courtyard-suite-hero',
      imageAlt: 'An inner courtyard with arches, a fig tree and long afternoon shadows',
    },
    gallery: [
      {
        scene: 'room',
        seed: 'courtyard-suite-sitting',
        imageAlt: 'A sitting room with woven chairs and a low table',
      },
      {
        scene: 'table',
        seed: 'courtyard-suite-table',
        imageAlt: 'A small table set for coffee in the courtyard shade',
      },
      {
        scene: 'stone',
        seed: 'courtyard-suite-lintel',
        imageAlt: 'The original stone lintel above the suite door',
      },
    ],
    atmosphere: {
      title: 'The shaded middle of the house',
      body: 'The courtyard is where the house gathers without meaning to — someone reading at eleven, the kitchen carrying trays across at one, the fig throwing a moving shadow all afternoon.',
    },
  },
  {
    slug: 'stone-suite',
    name: 'Stone Suite',
    category: 'Suite',
    short:
      'The old hayloft, opened to the roof beams, with a west-facing terrace looking down the length of the valley.',
    description: [
      'The Stone Suite runs the full width of the upper barn. We removed the ceiling to reach the chestnut beams, laid a limestone floor, and cut one long opening in the west wall — glass to the floor, a terrace beyond it, and the valley falling away below.',
      'It is the room people book for the evening light. From about six the whole suite turns the colour of the ridge, and it holds that colour for the better part of an hour.',
      'A daybed under the window takes a third guest comfortably, and the bath sits in the open with a view of the same ridge.',
    ],
    price: 'From €560',
    priceNote: 'per night, two guests, breakfast included',
    size: '55 m²',
    occupancy: '3 guests',
    bed: 'King, plus daybed',
    view: 'Valley and west ridge',
    amenities: [
      'Private west terrace',
      'Open chestnut roof beams',
      'Freestanding stone bath',
      'Daybed for a third guest',
      'Wood-burning stove for winter',
      'Binoculars and valley map',
    ],
    highlights: [
      'Best evening light in the house',
      'Terrace wide enough to dine on',
      'Stairs only — first floor of the barn',
    ],
    artwork: {
      scene: 'valley',
      seed: 'stone-suite-hero',
      imageAlt: 'The valley seen from a high terrace at the end of the afternoon',
    },
    gallery: [
      {
        scene: 'room',
        seed: 'stone-suite-interior',
        imageAlt: 'A bedroom under open roof beams with a full-height window',
      },
      {
        scene: 'bath',
        seed: 'stone-suite-bath',
        imageAlt: 'A freestanding stone bath facing the ridge',
      },
      {
        scene: 'terrace',
        seed: 'stone-suite-terrace',
        imageAlt: 'A private terrace with two chairs and a low wall',
      },
    ],
    atmosphere: {
      title: 'Six in the evening, west wall',
      body: 'There is a point in the evening when the ridge, the floor and the beams are all the same warm colour. We have stopped trying to photograph it and simply leave the chairs facing the right way.',
    },
  },
  {
    slug: 'canopy-villa',
    name: 'Canopy Villa',
    category: 'Villa',
    short:
      'A timber pavilion standing among the pines above the house, with an outdoor room, a plunge pool and complete privacy.',
    description: [
      'The Canopy Villas are the newest part of Solace — three timber pavilions set into the pine slope, each one raised on stone piers so the ground beneath is left alone. Larch outside, weathered to grey; oil-finished ash within.',
      'Each villa has a covered outdoor room facing the trees, a small plunge pool cut into the terrace, and a second bedroom with twin beds behind a sliding screen. The pines move constantly, and there is essentially nothing else to hear.',
      'A short path connects the villas to the main house — four minutes downhill, six back up.',
    ],
    price: 'From €880',
    priceNote: 'per night, two guests, breakfast included',
    size: '78 m²',
    occupancy: '4 guests',
    bed: 'King, plus twin room',
    view: 'Pine canopy',
    amenities: [
      'Private plunge pool',
      'Covered outdoor room',
      'Second bedroom with twins',
      'Outdoor shower',
      'Kitchenette and larder',
      'Breakfast delivered on request',
    ],
    highlights: [
      'Most private accommodation on the estate',
      'Suited to families or two couples',
      'Four minutes on foot from the restaurant',
    ],
    artwork: {
      scene: 'canopy',
      seed: 'canopy-villa-hero',
      imageAlt: 'Tall pines with light falling between the trunks above a timber pavilion',
    },
    gallery: [
      {
        scene: 'pool',
        seed: 'canopy-villa-pool',
        imageAlt: 'A small plunge pool cut into a stone terrace',
      },
      {
        scene: 'room',
        seed: 'canopy-villa-room',
        imageAlt: 'A timber-lined bedroom opening onto the trees',
      },
      {
        scene: 'terrace',
        seed: 'canopy-villa-deck',
        imageAlt: 'A covered outdoor room with a long bench facing the forest',
      },
    ],
    atmosphere: {
      title: 'Above the house, among the pines',
      body: 'The villas sit high enough that the house disappears behind the slope. Guests tend to take breakfast on the deck and then not come down until dinner.',
    },
  },
  {
    slug: 'solace-residence',
    name: 'Solace Residence',
    category: 'Residence',
    short:
      'The whole east wing — two bedrooms, a kitchen, a walled terrace and a pool — taken as one house for a week at a time.',
    description: [
      'The Residence is the east end of the original farmhouse, taken in its entirety. Two bedrooms with their own bathrooms, a kitchen with a long stone counter, a sitting room with a fireplace deep enough to stand in, and a walled terrace with a pool the length of the wall.',
      'It works as an annex of the hotel or as a house of its own. Breakfast can be brought over, the kitchen can be stocked before you arrive, and dinner can be cooked at your table by the restaurant team.',
      'We keep a seven-night minimum from June to September, and three nights the rest of the year.',
    ],
    price: 'From €1,450',
    priceNote: 'per night, up to six guests, breakfast included',
    size: '120 m²',
    occupancy: '6 guests',
    bed: 'Two king bedrooms, one twin',
    view: 'The full length of the valley',
    amenities: [
      'Private walled pool terrace',
      'Full kitchen and larder',
      'Fireplace and log store',
      'Two bathrooms, one with stone bath',
      'Daily housekeeping',
      'Private dinner service on request',
    ],
    highlights: [
      'Entirely separate entrance and gate',
      'Seven nights minimum in high season',
      'Sleeps six without folding anything out',
    ],
    artwork: {
      scene: 'pool',
      seed: 'solace-residence-hero',
      imageAlt: 'A long pool against a warm stone wall under a clear sky',
    },
    gallery: [
      {
        scene: 'table',
        seed: 'solace-residence-kitchen',
        imageAlt: 'A long stone kitchen counter laid for a private dinner',
      },
      {
        scene: 'terrace',
        seed: 'solace-residence-terrace',
        imageAlt: 'A walled terrace with olive trees in large clay pots',
      },
      {
        scene: 'night',
        seed: 'solace-residence-night',
        imageAlt: 'The residence terrace at night under an open sky',
      },
    ],
    atmosphere: {
      title: 'A house, not a room',
      body: 'Families take the Residence for a week and settle into it — bread on the counter, wet towels on the wall, somebody swimming at seven every morning. We stay out of the way unless asked.',
    },
  },
]

export const roomBySlug = (slug: string): Room | undefined =>
  rooms.find((room) => room.slug === slug)

/** Next room in the list, wrapping around — used for detail-page navigation. */
export const nextRoom = (slug: string): Room => {
  const index = rooms.findIndex((room) => room.slug === slug)
  return rooms[(index + 1) % rooms.length] ?? rooms[0]!
}

export const featuredRoom = rooms[2]!
