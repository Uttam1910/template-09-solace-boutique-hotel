import type { Fact, Section } from './types'

export const contactIntro: Section = {
  eyebrow: 'Contact',
  title: 'Write to us and a person will answer',
  body: [
    'Reservations are handled by the same two people who run the front of the house, which means replies take a few hours rather than a few seconds — and that the answer is a real one.',
    'For dates inside 48 hours, telephone rather than write.',
  ],
}

export const arrival: { title: string; items: Fact[] }[] = [
  {
    title: 'Getting here',
    items: [
      { label: 'By air', value: 'Aldena Coast Airport, 1 h 20 min by road' },
      { label: 'By car', value: 'Valley road CS-4 to its end; gate on the left' },
      { label: 'Transfer', value: 'House car, arranged at least 48 hours ahead' },
      { label: 'Parking', value: 'Free, under the carob trees by the gate' },
    ],
  },
  {
    title: 'Arriving and leaving',
    items: [
      { label: 'Check in', value: 'From 15:00' },
      { label: 'Check out', value: 'Until 11:00' },
      { label: 'Late arrival', value: 'Kitchen leaves a cold supper until 23:00' },
      { label: 'Children', value: 'Welcome in villas and the Residence' },
    ],
  },
]

export const reservationIntro: Section = {
  eyebrow: 'Reservation enquiry',
  title: 'Tell us roughly when, and for how many',
  body: [
    'This form is part of a website template. It validates and shows a confirmation, and nothing is sent anywhere — there is no booking system behind it.',
  ],
}

export const roomOptions = [
  'No preference',
  'Garden Room',
  'Courtyard Suite',
  'Stone Suite',
  'Canopy Villa',
  'Solace Residence',
] as const
