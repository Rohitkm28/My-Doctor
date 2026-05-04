import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DoctorUniquePanel } from '../components/doctors/DoctorUniquePanel'
import {
  bookingMuted,
  bookingPageCard,
  bookingPageCardCompact,
  bookingPageCardFlush,
  bookingPageShell,
  bookingSectionIconTile,
  bookingSectionTitleRow,
  bookingTitleWord1,
  bookingTitleWord2,
} from '../constants/bookingCardStyles'
import {
  DEMO_DOCTORS,
  DOCTOR_CATEGORIES,
  type DemoDoctor,
  type DoctorCategoryId,
} from '../constants/doctors'
import { clinicBrand } from '../constants/clinicBrand'
import { DEMO_DOCTOR_COUNT, doctorInitial, getDoctorListing } from '../lib/doctorListing'
import { useAppDispatch } from '../store/hooks'
import { setDoctorContext, setSelectedDoctorId, setStep } from '../store/slices/bookingFlowSlice'

function IconClipboardSm({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M9 4.5h6l1 2h3.5v13a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-13H8l1-2Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M9 12.5h6M9 16h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconStethoscopeSm({ className }: { className?: string }) {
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

function IconSpark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3v2.5M12 18.5V21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M3 12h2.5M18.5 12H21M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M12 8.5 13.2 12l1.2 3.5L12 14.8 10.8 15.5 12 12l-1.2-3.5L12 8.5Z"
        fill="currentColor"
        opacity="0.35"
      />
    </svg>
  )
}

export function DoctorsPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const [category, setCategory] = useState<DoctorCategoryId | 'all'>('all')
  const [active, setActive] = useState<DemoDoctor | null>(null)

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return DEMO_DOCTORS.filter((d) => {
      if (category !== 'all' && d.categoryId !== category) return false
      if (!needle) return true
      const hay = `${d.name} ${d.title} ${d.blurb} ${d.city}`.toLowerCase()
      return hay.includes(needle)
    })
  }, [q, category])

  const directoryStats = useMemo(() => {
    const cities = new Set(DEMO_DOCTORS.map((d) => d.city))
    return {
      cities: cities.size,
      doctors: DEMO_DOCTORS.length,
      categories: DOCTOR_CATEGORIES.length,
    }
  }, [])

  function startBooking(doctor: DemoDoctor) {
    dispatch(setSelectedDoctorId(doctor.id))
    dispatch(setDoctorContext({ categoryFilter: 'all' }))
    dispatch(setStep('date'))
    void navigate('/book')
  }

  return (
    <div className={bookingPageShell}>
      <div className="relative mx-auto w-full max-w-6xl pb-8 sm:pb-10">
        <div className={bookingPageCard}>
          <p className="text-[11px] font-bold uppercase tracking-wider text-brand-primary-dark">
            {clinicBrand.nameShort} · doctor directory (demo)
          </p>
          <h1 className="mt-3 flex flex-wrap items-center gap-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            <span className={bookingSectionIconTile}>
              <IconStethoscopeSm className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
            </span>
            <span className="min-w-0 leading-tight">
              <span className={bookingTitleWord1}>Our</span>
              <span className={bookingTitleWord2}> doctors</span>
            </span>
          </h1>
          <div
            className="mt-4 h-1.5 max-w-[12rem] rounded-full bg-gradient-to-r from-brand-secondary via-brand-primary to-brand-ink"
            aria-hidden
          />
          <p className={`mt-4 max-w-3xl ${bookingMuted}`}>
            Every provider has a profile panel and structured focus list. Search by name or city, filter by
            specialty, then open a profile or book to continue on the schedule with that doctor pre-selected.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-brand-primary/25 bg-brand-surface/60 px-3 py-1.5 text-xs font-bold text-brand-ink shadow-sm ring-1 ring-brand-primary/15">
            <span className="tabular-nums text-brand-primary-dark">{DEMO_DOCTOR_COUNT}</span>
            demo specialists across India
          </p>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-3 sm:gap-4">
          {[
            { label: 'Providers', value: directoryStats.doctors, tone: 'brand' as const },
            { label: 'Cities', value: directoryStats.cities, tone: 'default' as const },
            { label: 'Specialties', value: directoryStats.categories, tone: 'muted' as const },
          ].map((c) => (
            <div
              key={c.label}
              className={`text-center ${bookingPageCardCompact} ${
                c.tone === 'brand'
                  ? 'border-brand-primary/35 bg-gradient-to-br from-brand-surface/70 via-white to-emerald-50/20 ring-2 ring-brand-secondary/25'
                  : ''
              }`}
            >
              <p className="text-[10px] font-extrabold uppercase tracking-wider text-brand-primary-dark sm:text-[11px]">
                {c.label}
              </p>
              <p
                className={`mt-1 text-2xl font-extrabold tabular-nums tracking-tight sm:text-3xl ${
                  c.tone === 'brand' ? 'text-brand-primary' : 'text-brand-ink'
                }`}
              >
                {c.value}
              </p>
            </div>
          ))}
        </div>

        <section className={`${bookingPageCard} mt-10`}>
          <p className={bookingSectionTitleRow}>
            <span className={bookingSectionIconTile}>
              <IconClipboardSm className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
            </span>
            <span className="min-w-0 leading-tight">
              <span className={bookingTitleWord1}>Find</span>
              <span className={bookingTitleWord2}> a doctor</span>
            </span>
          </p>
          <p className={`mt-3 max-w-3xl ${bookingMuted}`}>
            Narrow the directory with search and specialty. The count updates as you filter.
          </p>
          <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <label className="min-w-0 flex-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Search</span>
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Name, city, specialty, or keyword…"
                className="mt-1.5 w-full rounded-2xl border border-zinc-200/90 bg-white px-4 py-3 text-sm shadow-sm ring-1 ring-brand-primary/10 placeholder:text-zinc-400 focus:border-brand-primary/40 focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
              />
            </label>
            <div className="flex shrink-0 flex-wrap items-center gap-2 self-stretch sm:self-end">
              <div className="flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-primary to-brand-primary-dark px-3.5 py-1.5 text-xs font-bold text-white shadow-md shadow-brand-primary/20">
                <span className="opacity-90">Showing</span>
                <span className="tabular-nums">{filtered.length}</span>
              </div>
              {q ? (
                <button
                  type="button"
                  className="rounded-full border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 shadow-sm ring-1 ring-brand-primary/10 transition hover:bg-brand-surface/50"
                  onClick={() => setQ('')}
                >
                  Clear search
                </button>
              ) : null}
            </div>
          </div>
          <div className={`mt-6 ${bookingPageCardCompact} bg-white/70`}>
            <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Specialty</p>
            <div className="mt-2 flex max-w-full gap-2 overflow-x-auto pb-1 [-ms-overflow-style:none] [scrollbar-width:none] sm:flex-wrap sm:overflow-x-visible [&::-webkit-scrollbar]:hidden">
              <button
                type="button"
                onClick={() => setCategory('all')}
                className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold uppercase tracking-wide transition ${
                  category === 'all'
                    ? 'bg-gradient-to-r from-brand-primary to-brand-primary-dark text-white shadow-md shadow-brand-primary/15'
                    : 'border border-zinc-200/90 bg-white text-zinc-600 hover:border-brand-primary/30'
                }`}
              >
                All
              </button>
              {DOCTOR_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={`shrink-0 rounded-full px-3.5 py-2 text-xs font-bold tracking-wide transition ${
                    category === c.id
                      ? 'bg-gradient-to-r from-brand-primary to-brand-primary-dark text-white shadow-md shadow-brand-primary/15'
                      : 'border border-zinc-200/90 bg-white text-zinc-600 hover:border-brand-primary/30'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className={`${bookingPageCardFlush} mt-8 sm:mt-10`}>
          <div className="border-b border-brand-primary/15 bg-gradient-to-r from-brand-surface/50 via-white to-white px-5 py-5 sm:px-8 sm:py-6">
            <p className={bookingSectionTitleRow}>
              <span className={bookingSectionIconTile}>
                <IconStethoscopeSm className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
              </span>
              <span className="min-w-0 leading-tight">
                <span className={bookingTitleWord1}>Browse</span>
                <span className={bookingTitleWord2}> &amp; book</span>
              </span>
            </p>
            <p className={`mt-3 max-w-3xl ${bookingMuted}`}>
              Open a profile for full detail, or book to jump to the schedule with that doctor pre-selected.
            </p>
          </div>

          <div className="p-5 sm:p-8">
            {filtered.length === 0 ? (
              <div
                className={`flex flex-col items-center gap-4 sm:flex-row sm:items-start sm:text-left ${bookingPageCardCompact} border-dashed border-brand-primary/30 bg-brand-surface/25`}
              >
                <div
                  className={`flex h-14 w-14 shrink-0 items-center justify-center ${bookingSectionIconTile}`}
                  aria-hidden
                >
                  <IconSpark className="h-7 w-7 text-brand-primary" />
                </div>
                <div>
                  <p className="text-base font-bold text-brand-ink">No matches</p>
                  <p className="mt-1 text-sm text-zinc-600">
                    Try another keyword or reset specialty filters to see the full demo roster.
                  </p>
                  <button
                    type="button"
                    className="mt-4 rounded-full bg-gradient-to-r from-brand-primary to-brand-primary-dark px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-primary/20 transition hover:opacity-95"
                    onClick={() => {
                      setQ('')
                      setCategory('all')
                    }}
                  >
                    Reset filters
                  </button>
                </div>
              </div>
            ) : (
              <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((d) => {
                  const cat = DOCTOR_CATEGORIES.find((c) => c.id === d.categoryId)?.label ?? d.categoryId
                  return (
                    <li key={d.id}>
                      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-brand-primary/20 bg-white/95 shadow-lg shadow-brand-primary/[0.08] ring-1 ring-brand-secondary/15 transition hover:-translate-y-0.5 hover:border-brand-primary/35 hover:shadow-xl">
                        <div
                          className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-brand-primary to-brand-secondary opacity-0 transition-opacity group-hover:opacity-100"
                          aria-hidden
                        />
                        <div className="relative flex items-start gap-4 border-b border-brand-primary/10 bg-gradient-to-br from-brand-surface/50 via-white to-white p-5">
                          <div
                            className="flex h-[3.75rem] w-[3.75rem] shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-secondary text-lg font-bold text-white shadow-lg shadow-brand-primary/25 ring-2 ring-white/45"
                            aria-hidden
                          >
                            {doctorInitial(d.name)}
                          </div>
                          <div className="min-w-0 flex-1">
                            <h2 className="truncate text-lg font-bold tracking-tight text-brand-ink">{d.name}</h2>
                            <p className="text-xs font-semibold text-brand-primary">{d.title}</p>
                            <p className="mt-1 flex items-center gap-1.5 text-xs text-zinc-500">
                              <span className="inline-block h-1 w-1 rounded-full bg-brand-primary/50" aria-hidden />
                              {d.city}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-1 flex-col p-5">
                          <span className="inline-flex w-fit rounded-full border border-brand-primary/20 bg-brand-surface/80 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-brand-ink ring-1 ring-brand-primary/12">
                            {cat}
                          </span>
                          <p className="mt-3 line-clamp-3 flex-1 text-sm leading-relaxed text-zinc-600">{d.blurb}</p>
                          <div className="mt-5 flex flex-wrap gap-2">
                            <button
                              type="button"
                              className="min-w-[7.5rem] flex-1 rounded-2xl border border-zinc-200/90 bg-white px-4 py-2.5 text-center text-sm font-semibold text-zinc-800 shadow-sm ring-1 ring-brand-primary/10 transition hover:border-brand-primary/30 hover:bg-brand-surface/45"
                              onClick={() => setActive(d)}
                            >
                              View profile
                            </button>
                            <button
                              type="button"
                              className="min-w-[7.5rem] flex-1 rounded-2xl bg-gradient-to-r from-brand-primary to-brand-primary-dark px-4 py-2.5 text-center text-sm font-bold text-white shadow-md shadow-brand-primary/25 transition hover:opacity-95"
                              onClick={() => startBooking(d)}
                            >
                              Book
                            </button>
                          </div>
                        </div>
                      </article>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </section>
      </div>

      {active ? (
        <div
          className="fixed inset-0 z-[120] flex items-end justify-center bg-brand-primary/10 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:items-center sm:bg-white/75 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="doctor-profile-title"
        >
          <div className="ui-modal max-h-[min(92vh,46rem)] w-full max-w-3xl overflow-y-auto rounded-3xl border border-brand-primary/20 bg-white p-0 shadow-2xl ring-1 ring-brand-secondary/20">
            <div className="relative border-b border-brand-primary/15 bg-gradient-to-r from-brand-surface/50 via-white to-white px-6 py-6 sm:px-8 sm:py-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div
                  className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-secondary text-2xl font-bold text-white shadow-xl shadow-brand-primary/25 ring-2 ring-white/35"
                  aria-hidden
                >
                  {doctorInitial(active.name)}
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-brand-primary-dark">
                    Provider profile
                  </p>
                  <h3 id="doctor-profile-title" className="mt-2 text-2xl font-extrabold tracking-tight text-brand-ink">
                    {active.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-brand-primary">{active.title}</p>
                  <p className="mt-2 text-sm text-zinc-600">{active.city}</p>
                </div>
              </div>
            </div>

            <div className="space-y-6 px-6 py-6 sm:px-8 sm:py-7">
              <p className={`text-sm leading-relaxed ${bookingMuted}`}>{active.blurb}</p>
              <dl className="grid gap-3 sm:grid-cols-2">
                <div className={`${bookingPageCardCompact} py-4`}>
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Focus</dt>
                  <dd className="mt-1 text-sm font-semibold text-brand-ink">
                    {DOCTOR_CATEGORIES.find((c) => c.id === active.categoryId)?.label ?? active.categoryId}
                  </dd>
                </div>
                <div className={`${bookingPageCardCompact} py-4`}>
                  <dt className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Languages</dt>
                  <dd className="mt-1 text-sm font-semibold text-brand-ink">
                    {getDoctorListing(active).languages.join(' · ')}
                  </dd>
                </div>
              </dl>
              <div className={`${bookingPageCardCompact} bg-brand-surface/35 p-1`}>
                <DoctorUniquePanel doctor={active} />
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-brand-primary/10 px-6 py-5 sm:flex-row sm:justify-end sm:gap-4 sm:px-8">
              <button
                type="button"
                className="rounded-2xl border border-zinc-200/90 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 shadow-sm ring-1 ring-brand-primary/10 transition hover:bg-brand-surface/60"
                onClick={() => setActive(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="rounded-2xl bg-gradient-to-r from-brand-primary to-brand-primary-dark px-7 py-3 text-sm font-bold text-white shadow-lg shadow-brand-primary/25 transition hover:opacity-95"
                onClick={() => {
                  startBooking(active)
                  setActive(null)
                }}
              >
                Book appointment
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}
