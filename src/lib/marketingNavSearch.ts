import { PLATFORM_CITIES } from '../constants/cities'
import {
  DEMO_DOCTORS,
  DOCTOR_CATEGORIES,
  type DoctorCategoryId,
} from '../constants/doctors'

export type NavSearchHit =
  | { kind: 'doctor'; id: string; title: string; subtitle: string }
  | { kind: 'category'; id: DoctorCategoryId; title: string }
  | { kind: 'city'; slug: string; title: string }
  | { kind: 'link'; to: string; hash?: string; title: string; subtitle?: string }

function norm(s: string) {
  return s.trim().toLowerCase()
}

/** Demo search across doctors, specialties, cities, and quick links. */
export function marketingNavSearch(raw: string, limit = 10): NavSearchHit[] {
  const q = norm(raw)
  if (!q) {
    const popular: NavSearchHit[] = [
      { kind: 'link', to: '/book', title: 'Book appointment', subtitle: 'Choose doctor, date & time' },
      {
        kind: 'link',
        to: '/doctors',
        title: 'All doctors',
        subtitle: 'Profiles, focus areas & languages',
      },
      { kind: 'link', to: '/my-appointments', title: 'My appointments', subtitle: 'View or manage visits' },
      { kind: 'category', id: 'cardiology', title: 'Cardiology' },
      { kind: 'category', id: 'dermatology', title: 'Dermatology' },
      { kind: 'category', id: 'orthopedics', title: 'Orthopedics' },
    ]
    return popular.slice(0, limit)
  }

  const out: NavSearchHit[] = []
  const seen = new Set<string>()

  function hitKey(h: NavSearchHit): string {
    switch (h.kind) {
      case 'doctor':
        return `d:${h.id}`
      case 'category':
        return `c:${h.id}`
      case 'city':
        return `y:${h.slug}`
      case 'link':
        return `l:${h.to}${h.hash ?? ''}`
      default:
        return ''
    }
  }

  const push = (h: NavSearchHit) => {
    const key = hitKey(h)
    if (!key || seen.has(key) || out.length >= limit) return
    seen.add(key)
    out.push(h)
  }

  for (const d of DEMO_DOCTORS) {
    const hay = norm(`${d.name} ${d.title} ${d.blurb} ${d.city}`)
    if (hay.includes(q)) {
      push({
        kind: 'doctor',
        id: d.id,
        title: d.name,
        subtitle: `${d.title} · ${d.city}`,
      })
    }
  }

  for (const c of DOCTOR_CATEGORIES) {
    if (norm(c.label).includes(q) || c.id.includes(q)) {
      push({ kind: 'category', id: c.id, title: c.label })
    }
  }

  for (const c of PLATFORM_CITIES) {
    if (
      norm(c.label).includes(q) ||
      c.slug.includes(q) ||
      norm(c.label).replace(/[\s,]/g, '').includes(q.replace(/[\s,]/g, ''))
    ) {
      push({ kind: 'city', slug: c.slug, title: c.label })
    }
  }

  const linkNeedles: { needle: string; hit: NavSearchHit }[] = [
    { needle: 'book', hit: { kind: 'link', to: '/book', title: 'Book appointment' } },
    { needle: 'appoint', hit: { kind: 'link', to: '/my-appointments', title: 'My appointments' } },
    { needle: 'faq', hit: { kind: 'link', to: '/', hash: 'faq', title: 'FAQs', subtitle: 'Common questions' } },
    { needle: 'help', hit: { kind: 'link', to: '/', hash: 'faq', title: 'Help & FAQs' } },
    { needle: 'admin', hit: { kind: 'link', to: '/admin', title: 'Provider portal' } },
    {
      needle: 'doctor',
      hit: { kind: 'link', to: '/doctors', title: 'All doctors', subtitle: 'Browse directory & profiles' },
    },
  ]
  for (const { needle, hit } of linkNeedles) {
    if (q.includes(needle)) push(hit)
  }

  return out.slice(0, limit)
}
