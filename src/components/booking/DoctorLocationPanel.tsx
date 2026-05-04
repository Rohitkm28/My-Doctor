import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import {
  bookingMuted,
  bookingSectionIconTile,
  bookingSectionTitleRow,
  bookingTitleWord1,
  bookingTitleWord2,
} from '../../constants/bookingCardStyles'
import { cityLabelsLooselyMatch, PLATFORM_CITIES, resolveCityCoords } from '../../constants/cities'
import {
  DOCTOR_CATEGORIES,
  rankDoctors,
  getDoctorById,
  type DoctorCategoryId,
} from '../../constants/doctors'
import { distanceKm, formatDistanceKm } from '../../lib/geo'
import { useGeolocation } from '../../hooks/useGeolocation'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  setDoctorContext,
  setSelectedDoctorId,
  setSelectedSlot,
  setStep,
} from '../../store/slices/bookingFlowSlice'
import { isEmergencySlotTime } from '../../utils/slots'

const MAX_SUGGESTED_DOCTORS = 8

const triggerClass =
  'flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-white py-2.5 pl-3 pr-3 text-left text-sm font-medium text-brand-navy shadow-sm ring-1 ring-brand-primary/10 transition hover:border-brand-primary/35 hover:bg-brand-surface/60 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/20'

const listPanelClass =
  'absolute left-0 right-0 top-full z-[80] mt-1 max-h-60 overflow-y-auto rounded-xl border border-slate-200/90 bg-white py-1 shadow-lg shadow-brand-primary/10 ring-1 ring-brand-primary/10'

const listOptionClass =
  'flex w-full items-center px-3 py-2.5 text-left text-sm text-brand-navy transition hover:bg-brand-surface/90'

const listOptionActiveClass =
  'bg-brand-surface font-semibold text-brand-ink ring-1 ring-inset ring-brand-primary/15'

function IconMapPin({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s7-4.35 7-10a7 7 0 1 0-14 0c0 5.65 7 10 7 10Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="2.25" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  )
}

function IconCrosshair({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.75" />
      <path d="M12 5v3M12 16v3M5 12h3M16 12h3" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconStethoscope({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.5 6.5v3a5.5 5.5 0 0 0 11 0v-3M9 6.5V5a3 3 0 0 1 6 0v1.5M12 14.5v3M12 20.5h.01"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M4 10.5c0 3.5 2.5 6.5 8 6.5s8-3 8-6.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconAlert({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M12 8v5M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M10.3 3.6 2.6 16.2c-.7 1.3.2 2.8 1.7 2.8h14.4c1.5 0 2.4-1.5 1.7-2.8L13.7 3.6a1 1 0 0 0-1.8 0Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconChevronDown({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function resolveCitySlug(searchCity: string): string {
  const t = searchCity.trim()
  if (!t) return ''
  const exact = PLATFORM_CITIES.find((c) => c.label === t)
  if (exact) return exact.slug
  const loose = PLATFORM_CITIES.find((c) => cityLabelsLooselyMatch(searchCity, c.label))
  return loose?.slug ?? ''
}

export function DoctorLocationPanel() {
  const dispatch = useAppDispatch()
  const {
    selectedDoctorId,
    searchCity,
    categoryFilter,
    nearMeOnly,
    emergencyBooking,
    selectedSlot,
    step,
  } = useAppSelector((s) => s.bookingFlow)

  const [cityOpen, setCityOpen] = useState(false)
  const [categoryOpen, setCategoryOpen] = useState(false)
  const [showAllDoctors, setShowAllDoctors] = useState(false)

  const cityWrapRef = useRef<HTMLDivElement>(null)
  const categoryWrapRef = useRef<HTMLDivElement>(null)
  const cityListId = useId()
  const categoryListId = useId()

  const geo = useGeolocation()

  const referenceCoords = useMemo(() => {
    if (geo.lat != null && geo.lng != null) {
      return { lat: geo.lat, lng: geo.lng, source: 'device' as const }
    }
    const city = resolveCityCoords(searchCity)
    if (city) return { lat: city.lat, lng: city.lng, source: 'city' as const }
    return null
  }, [geo.lat, geo.lng, searchCity])

  const ranked = useMemo(
    () =>
      rankDoctors({
        referenceLat: referenceCoords?.lat ?? null,
        referenceLng: referenceCoords?.lng ?? null,
        categoryId: categoryFilter,
        nearMeOnly,
        nearMeRadiusKm: 35,
      }),
    [referenceCoords, categoryFilter, nearMeOnly],
  )

  const rankedLimited = useMemo(() => ranked.slice(0, MAX_SUGGESTED_DOCTORS), [ranked])
  const moreCount = Math.max(0, ranked.length - MAX_SUGGESTED_DOCTORS)
  const displayRanked = showAllDoctors ? ranked : rankedLimited

  const citySlug = useMemo(() => resolveCitySlug(searchCity), [searchCity])
  const selectedCityLabel = useMemo(() => {
    if (!citySlug) return 'Select city…'
    const fromSlug = PLATFORM_CITIES.find((c) => c.slug === citySlug)?.label
    return fromSlug ?? (searchCity.trim() || 'Select city…')
  }, [citySlug, searchCity])

  const selectedCategoryLabel = useMemo(() => {
    if (categoryFilter === 'all') return 'All specialties'
    return DOCTOR_CATEGORIES.find((c) => c.id === categoryFilter)?.label ?? 'All specialties'
  }, [categoryFilter])

  const closeDropdowns = useCallback(() => {
    setCityOpen(false)
    setCategoryOpen(false)
  }, [])

  useEffect(() => {
    function onDocMouseDown(e: MouseEvent) {
      const t = e.target as Node
      if (cityWrapRef.current?.contains(t) || categoryWrapRef.current?.contains(t)) return
      closeDropdowns()
    }
    document.addEventListener('mousedown', onDocMouseDown)
    return () => document.removeEventListener('mousedown', onDocMouseDown)
  }, [closeDropdowns])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') closeDropdowns()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeDropdowns])

  useEffect(() => {
    setShowAllDoctors(false)
  }, [categoryFilter, searchCity, nearMeOnly])

  function distanceFor(doctorLat: number, doctorLng: number): string | null {
    if (referenceCoords == null) return null
    const km = distanceKm(referenceCoords.lat, referenceCoords.lng, doctorLat, doctorLng)
    return formatDistanceKm(km)
  }

  function applyGeoSuccess() {
    geo.request()
  }

  useEffect(() => {
    if (geo.lat != null && geo.lng != null) {
      dispatch(
        setDoctorContext({
          patientLat: geo.lat,
          patientLng: geo.lng,
        }),
      )
    }
  }, [dispatch, geo.lat, geo.lng])

  function handleEmergencyToggle(next: boolean) {
    if (
      !next &&
      selectedSlot &&
      isEmergencySlotTime(selectedSlot) &&
      (step === 'form' || step === 'confirm')
    ) {
      dispatch(setSelectedSlot(null))
      dispatch(setStep('slot'))
    }
    dispatch(setDoctorContext({ emergencyBooking: next }))
  }

  function setSearchCity(next: string) {
    dispatch(
      setDoctorContext({
        searchCity: next,
        patientLat: null,
        patientLng: null,
      }),
    )
  }

  return (
    <div className="space-y-5">
      <div className="grid min-w-0 gap-4 lg:grid-cols-2 lg:gap-6">
        <div className="flex min-w-0 flex-col gap-2">
          <span
            id="md-city-label"
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500"
          >
            <IconMapPin className="h-3.5 w-3.5 text-brand-primary" aria-hidden />
            Your city
          </span>
          <div ref={cityWrapRef} className="relative">
            <button
              type="button"
              id="md-city-trigger"
              className={triggerClass}
              aria-labelledby="md-city-label"
              aria-expanded={cityOpen}
              aria-haspopup="listbox"
              aria-controls={cityListId}
              onClick={() => {
                setCategoryOpen(false)
                setCityOpen((o) => !o)
              }}
            >
              <span className="min-w-0 truncate">{selectedCityLabel}</span>
              <IconChevronDown
                className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${cityOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {cityOpen ? (
              <ul
                id={cityListId}
                role="listbox"
                aria-label="Cities"
                className={listPanelClass}
              >
                {PLATFORM_CITIES.map((c) => {
                  const active = citySlug === c.slug
                  return (
                    <li key={c.slug} role="presentation">
                  <button
                    type="button"
                        role="option"
                        aria-selected={active}
                        className={`${listOptionClass} ${active ? listOptionActiveClass : ''}`}
                        onClick={() => {
                          setSearchCity(c.label)
                          setCityOpen(false)
                        }}
                  >
                    {c.label}
                  </button>
                    </li>
                  )
                })}
              </ul>
            ) : null}
              </div>
          <p className="text-[11px] leading-snug text-slate-500">
            Distance ranking uses this city when GPS is off.
          </p>
        </div>

        <div className="flex min-w-0 flex-col gap-2">
          <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500">
            <IconCrosshair className="h-3.5 w-3.5 text-brand-primary" aria-hidden />
            Near me
          </span>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                applyGeoSuccess()
              }}
              disabled={geo.loading}
              className="rounded-xl border border-brand-primary/25 bg-brand-surface/90 px-4 py-2.5 text-sm font-semibold text-brand-ink shadow-sm transition hover:bg-brand-surface disabled:opacity-60"
            >
              {geo.loading ? 'Locating…' : 'Use my location'}
            </button>
            <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3 py-2.5 text-sm font-medium text-brand-navy shadow-sm ring-1 ring-brand-primary/10">
              <input
                type="checkbox"
                className="h-4 w-4 rounded border-zinc-300 text-brand-primary focus:ring-brand-secondary"
                checked={nearMeOnly}
                onChange={(e) => dispatch(setDoctorContext({ nearMeOnly: e.target.checked }))}
              />
              Near me only (≤35 km)
            </label>
          </div>
          {geo.error ? <p className="text-xs text-red-600">{geo.error}</p> : null}
        </div>
      </div>

      <div className="grid min-w-0 gap-4 lg:grid-cols-2 lg:gap-6">
        <div className="flex min-w-0 flex-col gap-2">
          <span
            id="md-category-label"
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-slate-500"
          >
            <IconStethoscope className="h-3.5 w-3.5 text-brand-primary" aria-hidden />
            Specialty
          </span>
          <div ref={categoryWrapRef} className="relative">
            <button
              type="button"
              id="md-category-trigger"
              className={triggerClass}
              aria-labelledby="md-category-label"
              aria-expanded={categoryOpen}
              aria-haspopup="listbox"
              aria-controls={categoryListId}
              onClick={() => {
                setCityOpen(false)
                setCategoryOpen((o) => !o)
              }}
            >
              <span className="min-w-0 truncate">{selectedCategoryLabel}</span>
              <IconChevronDown
                className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${categoryOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {categoryOpen ? (
              <ul
                id={categoryListId}
                role="listbox"
                aria-label="Specialties"
                className={listPanelClass}
              >
                <li role="presentation">
                  <button
                    type="button"
                    role="option"
                    aria-selected={categoryFilter === 'all'}
                    className={`${listOptionClass} ${categoryFilter === 'all' ? listOptionActiveClass : ''}`}
                    onClick={() => {
                      dispatch(setDoctorContext({ categoryFilter: 'all' }))
                      setCategoryOpen(false)
                    }}
                  >
                    All specialties
                  </button>
                </li>
                {DOCTOR_CATEGORIES.map((c) => {
                  const active = categoryFilter === c.id
                  return (
                    <li key={c.id} role="presentation">
                      <button
                        type="button"
                        role="option"
                        aria-selected={active}
                        className={`${listOptionClass} ${active ? listOptionActiveClass : ''}`}
                        onClick={() => {
                          dispatch(setDoctorContext({ categoryFilter: c.id as DoctorCategoryId }))
                          setCategoryOpen(false)
                        }}
                      >
                        {c.label}
                      </button>
                    </li>
                  )
                })}
              </ul>
            ) : null}
          </div>
        </div>
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-brand-secondary/30 bg-brand-surface/80 p-3.5 shadow-sm ring-1 ring-brand-primary/[0.06]">
        <input
          type="checkbox"
          className="mt-0.5 h-4 w-4 rounded border-brand-primary/40 text-brand-primary focus:ring-brand-secondary"
          checked={emergencyBooking}
          onChange={(e) => handleEmergencyToggle(e.target.checked)}
        />
        <span>
          <span className="flex items-center gap-1.5 text-sm font-bold text-brand-ink">
            <IconAlert className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden />
            Show emergency / urgent visit slots
          </span>
          <span className="mt-1 block text-xs leading-relaxed text-brand-ink/85">
            Adds a few same-day-style windows (demo). Not for life-threatening emergencies — call emergency
            services if needed.
          </span>
        </span>
      </label>

      <div className="rounded-3xl border border-brand-primary/20 bg-white/95 p-4 shadow-lg shadow-brand-primary/[0.06] ring-1 ring-brand-secondary/15 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-brand-primary/15 pb-4">
          <div className="min-w-0 flex-1">
            <p className={bookingSectionTitleRow}>
              <span className={bookingSectionIconTile}>
                <IconStethoscope className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
              </span>
              <span className="min-w-0 leading-tight">
                <span className={bookingTitleWord1}>Suggested</span>
                <span className={bookingTitleWord2}> doctors</span>
              </span>
            </p>
            <p className={`mt-3 max-w-3xl ${bookingMuted}`}>
              {showAllDoctors
                ? `Showing all ${ranked.length} match${ranked.length === 1 ? '' : 'es'}`
                : `Showing top ${Math.min(MAX_SUGGESTED_DOCTORS, ranked.length)} of ${ranked.length}`}
              {referenceCoords ? ' · sorted by distance' : ''}
            </p>
          </div>
          {selectedDoctorId ? (
            <span className="max-w-[14rem] shrink-0 truncate pt-1 text-sm font-bold text-brand-primary sm:text-right">
              {getDoctorById(selectedDoctorId)?.name ?? selectedDoctorId}
            </span>
          ) : (
            <span className="shrink-0 pt-1 text-sm font-bold text-brand-primary/90 sm:text-right">
              Tap a card to select
            </span>
          )}
        </div>

        {nearMeOnly && !referenceCoords ? (
          <p className="mt-3 text-sm text-brand-primary">
            Turn on location or choose a city to use “Near me only”.
          </p>
        ) : ranked.length === 0 ? (
          <p className="mt-3 text-sm text-slate-600">
            No doctors match these filters. Try another specialty or city.
          </p>
        ) : (
          <>
            <ul className="mt-4 grid list-none gap-3 sm:grid-cols-2 xl:grid-cols-4" aria-label="Suggested doctors">
              {displayRanked.map((d) => {
              const active = selectedDoctorId === d.id
              const dist = distanceFor(d.lat, d.lng)
                const catLabel = DOCTOR_CATEGORIES.find((c) => c.id === d.categoryId)?.label ?? d.categoryId
              return (
                <li key={d.id}>
                  <button
                    type="button"
                    onClick={() => dispatch(setSelectedDoctorId(d.id))}
                      className={`flex h-full w-full flex-col rounded-xl border px-3 py-3 text-left text-sm transition ${
                      active
                          ? 'border-brand-primary bg-brand-surface shadow-md ring-2 ring-brand-secondary/20'
                          : 'border-slate-200/90 bg-white hover:border-brand-primary/35 hover:bg-brand-surface/50 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-bold text-brand-navy">{d.name}</p>
                          <p className="truncate text-xs text-brand-primary">{d.title}</p>
                      </div>
                      {dist ? (
                          <span className="shrink-0 rounded-full bg-brand-surface px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-primary">
                          {dist}
                        </span>
                      ) : null}
                    </div>
                      <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600">{d.blurb}</p>
                      <p className="mt-2 border-t border-slate-100 pt-2 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
                        {catLabel} · {d.city}
                    </p>
                  </button>
                </li>
              )
            })}
          </ul>
            {moreCount > 0 ? (
              <div className="mt-4 flex justify-center border-t border-slate-200/80 pt-4">
                <button
                  type="button"
                  className="inline-flex items-center gap-2 rounded-full border border-brand-primary/25 bg-brand-surface px-4 py-2 text-sm font-semibold text-brand-primary shadow-sm transition hover:bg-white"
                  onClick={() => setShowAllDoctors((v) => !v)}
                >
                  {showAllDoctors ? (
                    <>
                      Show fewer
                      <IconChevronDown className="h-4 w-4 rotate-180" />
                    </>
                  ) : (
                    <>
                      Show all doctors ({ranked.length})
                      <IconChevronDown className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            ) : null}
          </>
        )}
      </div>
    </div>
  )
}
