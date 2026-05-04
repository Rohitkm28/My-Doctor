import {
  DEMO_DOCTORS,
  DOCTOR_CATEGORIES,
  type DemoDoctor,
} from '../constants/doctors'

export interface DoctorListing {
  readonly focusAreas: readonly string[]
  readonly languages: readonly string[]
  readonly careNotes: readonly string[]
}

const LANGUAGE_SETS: readonly (readonly string[])[] = [
  ['English', 'Hindi'],
  ['English', 'Hindi', 'Urdu'],
  ['English', 'Tamil'],
  ['English', 'Telugu'],
  ['English', 'Bengali'],
  ['English', 'Marathi'],
  ['English', 'Malayalam'],
  ['English', 'Gujarati'],
] as const

function hashId(id: string): number {
  let h = 0
  for (let i = 0; i < id.length; i += 1) {
    h = (Math.imul(31, h) + id.charCodeAt(i)) | 0
  }
  return Math.abs(h)
}

/** Structured bullets for directory + profile modals (demo copy). */
export function getDoctorListing(doctor: DemoDoctor): DoctorListing {
  const category =
    DOCTOR_CATEGORIES.find((c) => c.id === doctor.categoryId)?.label ?? doctor.categoryId
  const h = hashId(doctor.id)

  const focusAreas = [
    doctor.blurb,
    `${category} · ${doctor.city}`,
    h % 2 === 0 ? 'Same-week slots when available (demo)' : 'Telehealth-style follow-ups (demo)',
  ] as const

  const careNotes = [
    'Evidence-informed care pathways',
    h % 3 === 0 ? 'Coordinator support for referrals (demo)' : 'Digital visit summaries (demo)',
    'Transparent visit expectations',
  ] as const

  const languages = LANGUAGE_SETS[h % LANGUAGE_SETS.length]

  return { focusAreas, languages, careNotes }
}

export function doctorInitial(name: string): string {
  const cleaned = name.replace(/^Dr\.?\s*/i, '').trim()
  return (cleaned.charAt(0) || '?').toUpperCase()
}

export const DEMO_DOCTOR_COUNT = DEMO_DOCTORS.length
