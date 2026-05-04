/** Marketing copy for the MyDoctor home page (specialty-care coordination style). */
export const landingHero = {
  title: 'Specialty care, booked the modern way',
  subtitle:
    'Think day-care and elective specialties across cities: one platform to shortlist surgeons and physicians, see who is nearest, and reserve a consult or follow-up — without juggling five phone numbers.',
  bullets: [
    'City + specialty search with distance-aware doctor lists',
    'Visit types that match consult, procedure planning, and follow-up',
    'Demo flow only — no real PHI; shows how coordination could feel',
    'Multi-hospital style network — not one standalone clinic website',
  ],
  trustStrip: [
    'Multi-city demo',
    'Specialty-first',
    'Near-me ranking',
    'Urgent demo slots',
  ],
  highlights: [
    {
      title: 'Shortlist fast',
      desc: 'Filter by specialty and distance, then compare profiles side by side.',
      icon: 'clock' as const,
    },
    {
      title: 'Journey clarity',
      desc: 'Prep, documents, and what happens next — spelled out before you book.',
      icon: 'clipboard' as const,
    },
    {
      title: 'After you book',
      desc: 'Reschedule or cancel in a few taps; continuity stays in one thread.',
      icon: 'heart' as const,
    },
  ],
  cardEyebrow: 'Start your MyDoctor journey',
  cardTitle: 'Tell us who you are',
}

export type LandingHeroHighlight = (typeof landingHero.highlights)[number]

export const landingStats = [
  { value: '50+', label: 'Demo specialists & surgeons' },
  { value: '20', label: 'Cities in the demo network' },
  { value: '20+', label: 'Specialty & procedure lanes' },
  { value: '24/7', label: 'Browse & plan anytime (demo)' },
] as const

export const landingProcess = [
  {
    step: 1,
    title: 'Discover',
    desc: 'Pick your city or turn on location to surface nearby hospitals and doctors.',
    icon: 'stethoscope',
  },
  {
    step: 2,
    title: 'Match',
    desc: 'Narrow by specialty — from general surgery to ENT — and compare experience.',
    icon: 'clipboard',
  },
  {
    step: 3,
    title: 'Schedule',
    desc: 'Lock a consult or follow-up slot; confirm details in one guided step.',
    icon: 'plan',
  },
  {
    step: 4,
    title: 'Prepare',
    desc: 'Know fasting rules, reports to carry, and arrival time — before you travel.',
    icon: 'heart',
  },
  {
    step: 5,
    title: 'Recover',
    desc: 'Reschedule reviews or post-op visits without losing context.',
    icon: 'check',
  },
] as const

export const landingServices = [
  {
    title: 'Elective & day-care lanes',
    desc: 'Orthopedics, general surgery, urology, gynecology, and more — consult to procedure planning.',
  },
  {
    title: 'Multi-specialty bench',
    desc: 'Cardiology, neurology, oncology consults, and supporting specialties in one search.',
  },
  {
    title: 'When timing matters',
    desc: 'Optional urgent-style demo slots for same-week needs that are still non-emergency.',
  },
] as const

export const landingContact = {
  phoneDisplay: '+1 (555) 010-4271',
  phoneTel: '+15550104271',
  whatsappUrl: 'https://wa.me/15550104271',
} as const
