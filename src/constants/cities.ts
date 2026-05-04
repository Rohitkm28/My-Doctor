/** Demo city list for MyDoctor — coordinates are approximate for distance ranking. */
export interface PlatformCity {
  slug: string
  label: string
  lat: number
  lng: number
}

const PLATFORM_CITIES_UNSORTED: PlatformCity[] = [
  { slug: 'noida', label: 'Noida, UP', lat: 28.5355, lng: 77.391 },
  { slug: 'delhi', label: 'New Delhi', lat: 28.6139, lng: 77.209 },
  { slug: 'ghaziabad', label: 'Ghaziabad, UP', lat: 28.6692, lng: 77.4538 },
  { slug: 'gurgaon', label: 'Gurugram, HR', lat: 28.4595, lng: 77.0266 },
  { slug: 'faridabad', label: 'Faridabad, HR', lat: 28.4089, lng: 77.3178 },
  { slug: 'mumbai', label: 'Mumbai, MH', lat: 19.076, lng: 72.8777 },
  { slug: 'pune', label: 'Pune, MH', lat: 18.5204, lng: 73.8567 },
  { slug: 'bangalore', label: 'Bengaluru, KA', lat: 12.9716, lng: 77.5946 },
  { slug: 'hyderabad', label: 'Hyderabad, TS', lat: 17.385, lng: 78.4867 },
  { slug: 'chennai', label: 'Chennai, TN', lat: 13.0827, lng: 80.2707 },
  { slug: 'kolkata', label: 'Kolkata, WB', lat: 22.5726, lng: 88.3639 },
  { slug: 'jaipur', label: 'Jaipur, RJ', lat: 26.9124, lng: 75.7873 },
  { slug: 'lucknow', label: 'Lucknow, UP', lat: 26.8467, lng: 80.9462 },
  { slug: 'indore', label: 'Indore, MP', lat: 22.7196, lng: 75.8577 },
  { slug: 'ahmedabad', label: 'Ahmedabad, GJ', lat: 23.0225, lng: 72.5714 },
  { slug: 'kochi', label: 'Kochi, KL', lat: 9.9312, lng: 76.2673 },
  { slug: 'chandigarh', label: 'Chandigarh', lat: 30.7333, lng: 76.7794 },
  { slug: 'bhopal', label: 'Bhopal, MP', lat: 23.2599, lng: 77.4126 },
  { slug: 'patna', label: 'Patna, BR', lat: 25.5941, lng: 85.1376 },
  { slug: 'guwahati', label: 'Guwahati, AS', lat: 26.1445, lng: 91.7362 },
]

export const PLATFORM_CITIES: PlatformCity[] = [...PLATFORM_CITIES_UNSORTED].sort((a, b) =>
  a.label.localeCompare(b.label),
)

/** Popular grid order (reference-style city picker). */
export const POPULAR_CITY_SLUGS: readonly string[] = [
  'bangalore',
  'chennai',
  'delhi',
  'gurgaon',
  'hyderabad',
  'kolkata',
  'lucknow',
  'mumbai',
  'pune',
]

export function getPopularCities(): PlatformCity[] {
  return POPULAR_CITY_SLUGS.map((slug) => PLATFORM_CITIES.find((c) => c.slug === slug)).filter(
    (c): c is PlatformCity => c != null,
  )
}

export function getOtherCitiesExcludingPopular(): PlatformCity[] {
  const popular = new Set(POPULAR_CITY_SLUGS)
  return PLATFORM_CITIES.filter((c) => !popular.has(c.slug))
}

export function filterCitiesByQuery(query: string, limit = 10): PlatformCity[] {
  const q = String(query ?? '')
    .trim()
    .toLowerCase()
  if (!q) return PLATFORM_CITIES.slice(0, limit)
  return PLATFORM_CITIES.filter(
    (c) =>
      c.label.toLowerCase().includes(q) ||
      c.slug.includes(q) ||
      c.label.toLowerCase().replace(/[\s,]/g, '').includes(q.replace(/[\s,]/g, '')),
  ).slice(0, limit)
}

export function findCityBySlug(slug: string): PlatformCity | undefined {
  return PLATFORM_CITIES.find((c) => c.slug === slug)
}

/** Match stored city string to a canonical platform label (exact or same primary name). */
export function cityLabelsLooselyMatch(stored: string, canonicalLabel: string): boolean {
  const a = stored.trim().toLowerCase()
  const b = canonicalLabel.trim().toLowerCase()
  if (!a || !b) return false
  if (a === b) return true
  const primary = (s: string) => s.split(',')[0]?.trim().toLowerCase() ?? ''
  return primary(stored) === primary(canonicalLabel) && primary(a).length > 0
}

/**
 * Match typed city to coordinates for doctor distance ranking.
 */
export function resolveCityCoords(
  city: string | null | undefined,
): { lat: number; lng: number; label: string } | null {
  if (city == null || typeof city !== 'string') return null
  const key = city.trim().toLowerCase()
  if (!key) return null

  const exact = PLATFORM_CITIES.find((c) => c.label.toLowerCase() === key)
  if (exact) return { lat: exact.lat, lng: exact.lng, label: exact.label }

  const bySlug = PLATFORM_CITIES.find((c) => c.slug === key)
  if (bySlug) return { lat: bySlug.lat, lng: bySlug.lng, label: bySlug.label }

  for (const c of PLATFORM_CITIES) {
    if (
      key.includes(c.slug) ||
      c.slug.includes(key) ||
      c.label.toLowerCase().includes(key)
    ) {
      return { lat: c.lat, lng: c.lng, label: c.label }
    }
  }
  return null
}
