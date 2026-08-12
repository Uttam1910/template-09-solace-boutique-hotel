import type { NavItem } from './types'

export const primaryNav: NavItem[] = [
  { label: 'Rooms', href: '/rooms' },
  { label: 'Experiences', href: '/experiences' },
  { label: 'Dining', href: '/dining' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export const reserveCta: NavItem = { label: 'Reserve', href: '/contact#reservation' }

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: 'Stay',
    items: [
      { label: 'Rooms & suites', href: '/rooms' },
      { label: 'Experiences', href: '/experiences' },
      { label: 'Dining', href: '/dining' },
    ],
  },
  {
    title: 'House',
    items: [
      { label: 'About Solace', href: '/about' },
      { label: 'Contact', href: '/contact' },
      { label: 'Reservation enquiry', href: '/contact#reservation' },
    ],
  },
]
