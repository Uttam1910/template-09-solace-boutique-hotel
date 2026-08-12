import type { Experience } from './types'

export const experiencesIntro = {
  eyebrow: 'Experiences',
  title: 'Five things worth getting up for',
  body: [
    'Nothing here is compulsory and nothing runs to a timetable you did not agree to. Reception arranges everything the evening before, usually over a glass of something on the terrace.',
    'All five are included for house guests except where noted; the private table carries a supplement.',
  ],
}

export const experiences: Experience[] = [
  {
    slug: 'sunrise-ridge-walk',
    index: '01',
    title: 'The sunrise ridge',
    tagline: 'Out before the valley wakes, back before breakfast is cleared',
    description: [
      'A guided walk up the old shepherds’ path to the west ridge, leaving in the dark and reaching the top a few minutes before the sun clears the far range. It is 40 minutes of steady climbing on a stone track, not a scramble.',
      'We carry a flask and something to sit on. Most mornings there is a layer of mist sitting in the bottom of the valley that burns off while you watch it.',
    ],
    duration: '2 hours, returning by 08:30',
    setting: 'West ridge, 520 m',
    details: [
      { label: 'Group', value: 'Up to six guests' },
      { label: 'Effort', value: 'Steady climb, stone track' },
      { label: 'Bring', value: 'Shoes with grip, a warm layer' },
      { label: 'Season', value: 'All year, weather permitting' },
    ],
    artwork: {
      scene: 'valley',
      seed: 'experience-sunrise',
      imageAlt: 'Mist lying in a valley below a ridge at first light',
    },
  },
  {
    slug: 'table-in-the-orchard',
    index: '02',
    title: 'A table in the orchard',
    tagline: 'One table, one fire, four courses under the apricot trees',
    description: [
      'The kitchen carries a table down to the lower orchard and cooks over wood beside it. Four courses, whatever the garden and the coast delivered that morning, served slowly across a long evening.',
      'It seats two to eight and it happens once a night at most, so it is worth asking when you book rather than when you arrive.',
    ],
    duration: 'Three hours, from 20:00',
    setting: 'Lower orchard',
    details: [
      { label: 'Table', value: 'Two to eight guests' },
      { label: 'Menu', value: 'Four courses, no choices' },
      { label: 'Supplement', value: '€95 per guest' },
      { label: 'Season', value: 'May to October' },
    ],
    artwork: {
      scene: 'table',
      seed: 'experience-orchard-table',
      imageAlt: 'A single long table laid under fruit trees in the evening',
    },
  },
  {
    slug: 'forest-hours',
    index: '03',
    title: 'Forest hours',
    tagline: 'Two hours among the pines with no particular objective',
    description: [
      'Forest bathing, if you want the name for it. In practice: a slow, mostly silent walk through the pine slope above the villas, with long stops, and a guide who says very little.',
      'It is not a fitness activity and it covers perhaps a kilometre in two hours. People arrive sceptical and leave asking when the next one is.',
    ],
    duration: 'Two hours, mornings',
    setting: 'Pine slope above the villas',
    details: [
      { label: 'Group', value: 'Up to eight guests' },
      { label: 'Effort', value: 'Gentle, level ground' },
      { label: 'Bring', value: 'Nothing at all' },
      { label: 'Season', value: 'All year' },
    ],
    artwork: {
      scene: 'canopy',
      seed: 'experience-forest',
      imageAlt: 'Light falling between tall pine trunks onto a soft forest floor',
    },
  },
  {
    slug: 'clay-and-hand',
    index: '04',
    title: 'Clay and hand',
    tagline: 'An afternoon at the wheel with the potter who made our plates',
    description: [
      'Almost everything you eat from at Solace was thrown eleven kilometres away, in a workshop at the edge of Puerto Aldena. Twice a week the potter opens the workshop to four guests for an afternoon.',
      'You will make something imperfect. It is fired and glazed over the following weeks and sent on to you, which means it arrives long after you have gone home and reminds you of the valley in the middle of an ordinary week.',
    ],
    duration: 'Half a day, including the drive',
    setting: 'Workshop, Puerto Aldena',
    details: [
      { label: 'Group', value: 'Four guests' },
      { label: 'Travel', value: 'House car, 25 minutes' },
      { label: 'Included', value: 'Firing and shipping' },
      { label: 'Days', value: 'Tuesdays and Fridays' },
    ],
    artwork: {
      scene: 'stone',
      seed: 'experience-clay',
      imageAlt: 'Raw clay surfaces and turned vessels in workshop light',
    },
  },
  {
    slug: 'the-night-field',
    index: '05',
    title: 'The night field',
    tagline: 'The upper field, blankets, and no light for thirty kilometres',
    description: [
      'The nearest town is over the ridge and the valley faces away from it, so on a clear moonless night the sky above the upper field is genuinely dark. We take blankets, a low chair each and a thermos.',
      'An astronomer from the coast joins us on new-moon weekends. The rest of the time it is simply a field, in the dark, which is enough.',
    ],
    duration: 'Ninety minutes, after dinner',
    setting: 'Upper field, above the orchard',
    details: [
      { label: 'Group', value: 'Up to ten guests' },
      { label: 'Effort', value: 'Ten-minute walk on level track' },
      { label: 'Bring', value: 'A coat — it drops quickly' },
      { label: 'Best', value: 'Around the new moon' },
    ],
    artwork: {
      scene: 'night',
      seed: 'experience-night-field',
      imageAlt: 'A dark ridge under a sky full of stars with a single lantern',
    },
  },
]
