import { useMutation, useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  cancelBooking,
  fetchAllBookings,
  rescheduleBooking,
  fetchBookingsByDate,
} from '../api/bookingsApi'
import { DateCalendar } from '../components/calendar/DateCalendar'
import { SlotGrid } from '../components/slots/SlotGrid'
import { StatusBadge } from '../components/StatusBadge'
import { ClinicImageRow } from '../components/ui/ClinicHero'
import { Skeleton } from '../components/ui/Skeleton'
import { useToast } from '../components/ui/Toast'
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
import { queryClient, queryKeys } from '../lib/queryClient'
import { useAppSelector } from '../store/hooks'
import type { Booking, BookingStatus } from '../types/booking'

const STATUS_FILTERS: { id: 'all' | BookingStatus; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'confirmed', label: 'Confirmed' },
  { id: 'cancelled', label: 'Cancelled' },
]

function formatVisitWhen(date: string, time: string) {
  try {
    const day = format(new Date(`${date}T12:00:00`), 'EEE, MMM d, yyyy')
    return { day, time }
  } catch {
    return { day: date, time }
  }
}

function IconCalendarSm({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3.5" y="4.5" width="17" height="17" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M3.5 9.5h17M8 2.5v4M16 2.5v4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconClipboardSm({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M9 4.5h6l1 2h3.5v13a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-13H8l1-2Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M9 12h6M9 16h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconHeartSm({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M20.8 4.6a4.5 4.5 0 0 0-6.36 0L12 6.95 9.56 4.6a4.5 4.5 0 1 0-6.36 6.36l2.35 2.36L12 19.66l6.45-6.34 2.35-2.36a4.5 4.5 0 0 0 0-6.36Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const TABLE_COLS = 7

function BookingRowActions({
  b,
  cancelPending,
  onCancel,
  onReschedule,
}: {
  b: Booking
  cancelPending: boolean
  onCancel: () => void
  onReschedule: () => void
}) {
  const confirmed = b.status === 'confirmed'
  return (
    <div className="flex flex-wrap justify-end gap-2">
      <button
        type="button"
        disabled={!confirmed || cancelPending}
        className="rounded-xl border border-zinc-200/90 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-700 shadow-sm ring-1 ring-brand-primary/10 transition hover:border-red-200 hover:bg-red-50/80 hover:text-red-900 disabled:opacity-40"
        onClick={onCancel}
      >
        Cancel
      </button>
      <button
        type="button"
        disabled={!confirmed}
        className="rounded-xl bg-gradient-to-r from-brand-primary to-brand-primary-dark px-3 py-1.5 text-xs font-bold text-white shadow-md shadow-brand-primary/20 transition hover:opacity-95 disabled:opacity-40"
        onClick={onReschedule}
      >
        Reschedule
      </button>
    </div>
  )
}

export function MyBookings() {
  const disabledByDate = useAppSelector((s) => s.admin.disabledSlotsByDate)
  const { showToast } = useToast()
  const [filterDate, setFilterDate] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | BookingStatus>('all')
  const [rescheduleId, setRescheduleId] = useState<string | null>(null)
  const [rescheduleDate, setRescheduleDate] = useState<string | null>(null)
  const [rescheduleSlot, setRescheduleSlot] = useState<string | null>(null)

  const { data: allBookings = [], isLoading } = useQuery({
    queryKey: queryKeys.bookings,
    queryFn: fetchAllBookings,
  })

  const { data: dayBookings = [] } = useQuery({
    queryKey: rescheduleDate
      ? queryKeys.bookingsByDate(rescheduleDate)
      : ['bookings', 'reschedule-none'],
    queryFn: () => fetchBookingsByDate(rescheduleDate!),
    enabled: Boolean(rescheduleDate),
  })

  const filtered = useMemo(() => {
    return allBookings.filter((b) => {
      if (filterDate && b.date !== filterDate) return false
      if (filterStatus !== 'all' && b.status !== filterStatus) return false
      return true
    })
  }, [allBookings, filterDate, filterStatus])

  const counts = useMemo(() => {
    const confirmed = allBookings.filter((b) => b.status === 'confirmed').length
    const cancelled = allBookings.filter((b) => b.status === 'cancelled').length
    return { total: allBookings.length, confirmed, cancelled }
  }, [allBookings])

  const cancelMut = useMutation({
    mutationFn: cancelBooking,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.bookings })
      showToast('Appointment cancelled', 'info')
    },
    onError: (e: Error) => showToast(e.message, 'error'),
  })

  const rescheduleMut = useMutation({
    mutationFn: ({
      id,
      date,
      time,
    }: {
      id: string
      date: string
      time: string
    }) => rescheduleBooking(id, date, time),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: queryKeys.bookings })
      showToast('Appointment rescheduled', 'success')
      setRescheduleId(null)
      setRescheduleDate(null)
      setRescheduleSlot(null)
    },
    onError: (e: Error) => showToast(e.message, 'error'),
  })

  const activeReschedule = allBookings.find((b) => b.id === rescheduleId)

  return (
    <div className={bookingPageShell}>
      <div className="relative mx-auto w-full max-w-6xl pb-8 sm:pb-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-7">
            <div className={bookingPageCard}>
              <h1 className="flex flex-wrap items-center gap-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
                <span className={bookingSectionIconTile}>
                  <IconCalendarSm className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
                </span>
                <span className="min-w-0 leading-tight">
                  <span className={bookingTitleWord1}>My</span>
                  <span className={bookingTitleWord2}> appointments</span>
                </span>
              </h1>
              <div
                className="mt-4 h-1.5 max-w-[12rem] rounded-full bg-gradient-to-r from-brand-secondary via-brand-primary to-brand-ink"
                aria-hidden
              />
              <p className={`mt-4 max-w-3xl ${bookingMuted}`}>
                Filter, cancel, or reschedule a visit. In this demo, data is kept in your browser only.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              {[
                { label: 'Total', value: counts.total, tone: 'default' as const },
                { label: 'Active', value: counts.confirmed, tone: 'brand' as const },
                { label: 'Cancelled', value: counts.cancelled, tone: 'muted' as const },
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
          </div>

          <div className="lg:col-span-5">
            <div className={`${bookingPageCard} space-y-4`}>
              <p className={bookingSectionTitleRow}>
                <span className={bookingSectionIconTile}>
                  <IconHeartSm className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
                </span>
                <span className="min-w-0 leading-tight">
                  <span className={bookingTitleWord1}>Care</span>
                  <span className={bookingTitleWord2}> team</span>
                </span>
              </p>
              <p className={bookingMuted}>Meet the care team — photos and quick facts.</p>
              <ClinicImageRow />
            </div>
          </div>
        </div>

        <section className={`${bookingPageCardFlush} mt-10`}>
          <div className="space-y-5 border-b border-brand-primary/15 bg-gradient-to-r from-brand-surface/50 via-white to-white px-5 py-5 sm:px-8 sm:py-6">
            <div>
              <p className={bookingSectionTitleRow}>
                <span className={bookingSectionIconTile}>
                  <IconClipboardSm className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
                </span>
                <span className="min-w-0 leading-tight">
                  <span className={bookingTitleWord1}>Filter</span>
                  <span className={bookingTitleWord2}> controls</span>
                </span>
              </p>
              <p className={`mt-3 max-w-3xl ${bookingMuted}`}>
                Narrow the list by visit day or status. Clear to see everything again.
              </p>
            </div>
            <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="flex flex-col gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Status</span>
                <div className="inline-flex flex-wrap gap-1 rounded-2xl border border-zinc-200/90 bg-zinc-50/90 p-1 shadow-inner">
                  {STATUS_FILTERS.map((opt) => {
                    const active = filterStatus === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFilterStatus(opt.id)}
                        className={`rounded-xl px-3.5 py-2 text-xs font-bold uppercase tracking-wide transition sm:px-4 ${
                          active
                            ? 'bg-white text-brand-primary shadow-sm ring-1 ring-brand-primary/20'
                            : 'text-zinc-600 hover:text-brand-ink'
                        }`}
                      >
                        {opt.label}
                      </button>
                    )
                  })}
                </div>
              </div>
              <div className="flex flex-wrap items-end gap-4">
                <label className="flex min-w-[11rem] flex-col gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">Visit date</span>
                  <input
                    type="date"
                    className="rounded-2xl border border-zinc-200/90 bg-white px-3 py-2.5 text-sm shadow-sm ring-1 ring-brand-primary/10 focus:border-brand-primary/40 focus:outline-none focus:ring-2 focus:ring-brand-primary/20"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                  />
                </label>
                <button
                  type="button"
                  className="rounded-2xl border border-zinc-200/90 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm ring-1 ring-brand-primary/10 transition hover:border-brand-primary/25 hover:bg-brand-surface/40"
                  onClick={() => {
                    setFilterDate('')
                    setFilterStatus('all')
                  }}
                >
                  Clear filters
                </button>
              </div>
            </div>
            <p className="text-xs font-semibold text-brand-ink/70 sm:text-sm">
              Showing <span className="font-bold text-brand-primary-dark">{filtered.length}</span>
              {' '}of {allBookings.length} appointment{allBookings.length === 1 ? '' : 's'}
            </p>
          </div>

          <div className="border-b border-brand-primary/15 bg-gradient-to-r from-brand-surface/40 via-white to-white px-5 py-5 sm:px-8 sm:py-6">
            <p className={bookingSectionTitleRow}>
              <span className={bookingSectionIconTile}>
                <IconCalendarSm className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
              </span>
              <span className="min-w-0 leading-tight">
                <span className={bookingTitleWord1}>Upcoming</span>
                <span className={bookingTitleWord2}>{' & past visits'}</span>
              </span>
            </p>
            <p className={`mt-3 max-w-3xl ${bookingMuted}`}>
              Desktop: full table. On smaller screens, each visit appears as a card.
            </p>
          </div>

        {/* Mobile cards */}
        <ul className="divide-y divide-zinc-100 md:hidden">
          {isLoading ? (
            <li className="p-4">
              <div className="space-y-3">
                <Skeleton className="h-16 w-full rounded-2xl" />
                <Skeleton className="h-16 w-full rounded-2xl" />
              </div>
            </li>
          ) : filtered.length === 0 ? (
            <li className="px-4 py-12 text-center">
              <p className="text-sm font-semibold text-brand-ink">No appointments match</p>
              <p className="mt-1 text-sm text-zinc-500">
                Try clearing filters or booking a new visit.
              </p>
              <NavLink
                to="/book"
                className="mt-4 inline-flex rounded-full bg-gradient-to-r from-brand-primary to-brand-primary-dark px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-brand-primary/20"
              >
                Book a visit
              </NavLink>
            </li>
          ) : (
            filtered.map((b) => {
              const { day, time } = formatVisitWhen(b.date, b.time)
              return (
                <li key={b.id} className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wide text-brand-primary">{day}</p>
                      <p className="font-mono text-sm font-semibold text-brand-ink">{time}</p>
                      <p className="mt-2 font-semibold text-brand-ink">{b.name}</p>
                      <p className="text-xs text-zinc-500">{b.phone}</p>
                    </div>
                    <StatusBadge status={b.status} />
                  </div>
                  <dl className="mt-3 grid gap-2 text-sm text-zinc-600">
                    <div className="flex justify-between gap-2">
                      <dt className="text-zinc-500">Doctor</dt>
                      <dd className="text-right font-medium text-brand-ink">{b.doctorName ?? '—'}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-zinc-500">Visit type</dt>
                      <dd className="text-right font-medium text-brand-ink">{b.serviceType}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-zinc-500">Urgent</dt>
                      <dd>
                        {b.isEmergency ? (
                          <span className="rounded-full bg-brand-surface px-2 py-0.5 text-[10px] font-bold uppercase text-brand-ink ring-1 ring-brand-primary/20">
                            Yes
                          </span>
                        ) : (
                          <span className="text-zinc-400">—</span>
                        )}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-4 flex justify-end border-t border-zinc-100 pt-4">
                    <BookingRowActions
                      b={b}
                      cancelPending={cancelMut.isPending}
                      onCancel={() => cancelMut.mutate(b.id)}
                      onReschedule={() => {
                        setRescheduleId(b.id)
                        setRescheduleDate(b.date)
                        setRescheduleSlot(null)
                      }}
                    />
                  </div>
                </li>
              )
            })
          )}
        </ul>

        {/* Desktop table */}
        <div className="hidden overflow-x-auto md:block">
          <table className="min-w-full divide-y divide-zinc-200 text-sm">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50/95">
                <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500">
                  When
                </th>
                <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Patient
                </th>
                <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Visit type
                </th>
                <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Doctor
                </th>
                <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Urgent
                </th>
                <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Status
                </th>
                <th className="px-5 py-3.5 text-right text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 bg-white">
              {isLoading ? (
                <tr>
                  <td colSpan={TABLE_COLS} className="px-5 py-6">
                    <div className="space-y-2">
                      <Skeleton className="h-4 w-full rounded-lg" />
                      <Skeleton className="h-4 w-3/4 rounded-lg" />
                      <Skeleton className="h-4 w-2/3 rounded-lg" />
                    </div>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={TABLE_COLS} className="px-5 py-14 text-center">
                    <p className="text-sm font-semibold text-brand-ink">No appointments match your filters.</p>
                    <p className="mt-1 text-sm text-zinc-500">
                      Adjust filters or book a new visit from Schedule.
                    </p>
                  </td>
                </tr>
              ) : (
                filtered.map((b) => {
                  const { day, time } = formatVisitWhen(b.date, b.time)
                  return (
                    <tr key={b.id} className="transition-colors hover:bg-brand-surface/30">
                      <td className="whitespace-nowrap px-5 py-4">
                        <p className="text-xs font-semibold text-zinc-500">{day}</p>
                        <p className="font-mono text-xs font-bold text-brand-primary">{time}</p>
                      </td>
                      <td className="px-5 py-4">
                        <div className="font-semibold text-brand-ink">{b.name}</div>
                        <div className="text-xs text-zinc-500">{b.phone}</div>
                      </td>
                      <td className="px-5 py-4 text-zinc-700">{b.serviceType}</td>
                      <td className="px-5 py-4 text-sm text-zinc-700">{b.doctorName ?? '—'}</td>
                      <td className="px-5 py-4 text-sm">
                        {b.isEmergency ? (
                          <span className="rounded-full bg-brand-surface px-2 py-0.5 text-[10px] font-bold uppercase text-brand-ink ring-1 ring-brand-primary/20">
                            Yes
                          </span>
                        ) : (
                          <span className="text-zinc-400">—</span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <StatusBadge status={b.status} />
                      </td>
                      <td className="px-5 py-4 text-right">
                        <BookingRowActions
                          b={b}
                          cancelPending={cancelMut.isPending}
                          onCancel={() => cancelMut.mutate(b.id)}
                          onReschedule={() => {
                            setRescheduleId(b.id)
                            setRescheduleDate(b.date)
                            setRescheduleSlot(null)
                          }}
                        />
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
        </section>

      {rescheduleId && activeReschedule ? (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-brand-primary/10 p-4 backdrop-blur-md sm:items-center sm:bg-white/70"
          role="dialog"
          aria-modal="true"
          aria-labelledby="reschedule-title"
        >
          <div className="ui-modal max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-brand-primary/20 bg-white p-6 shadow-2xl ring-1 ring-brand-secondary/20 sm:p-8">
            <p className={bookingSectionTitleRow}>
              <span className={bookingSectionIconTile}>
                <IconCalendarSm className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
              </span>
              <span className="min-w-0 leading-tight">
                <span className={bookingTitleWord1}>Reschedule</span>
              </span>
            </p>
            <h3 id="reschedule-title" className="mt-4 text-xl font-extrabold tracking-tight text-brand-ink sm:text-2xl">
              Pick a new date &amp; time
            </h3>
            <p className={`mt-2 ${bookingMuted}`}>
              Was{' '}
              <span className="font-mono font-extrabold text-brand-primary-dark">
                {activeReschedule.date} {activeReschedule.time}
              </span>
            </p>
            <div className={`mt-5 space-y-5 ${bookingPageCardCompact} bg-brand-surface/35`}>
              <DateCalendar
                value={rescheduleDate}
                onChange={(d) => {
                  setRescheduleDate(d)
                  setRescheduleSlot(null)
                }}
              />
              {rescheduleDate ? (
                <SlotGrid
                  date={rescheduleDate}
                  bookings={dayBookings}
                  adminDisabled={disabledByDate[rescheduleDate] ?? []}
                  selected={rescheduleSlot}
                  onSelect={setRescheduleSlot}
                  excludeBookingId={rescheduleId}
                  emergencyBooking={Boolean(activeReschedule?.isEmergency)}
                />
              ) : null}
            </div>
            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end sm:gap-4">
              <button
                type="button"
                className="rounded-2xl border border-zinc-200/90 bg-white px-5 py-3 text-sm font-semibold text-zinc-800 shadow-sm ring-1 ring-brand-primary/10 transition hover:bg-brand-surface/60"
                onClick={() => {
                  setRescheduleId(null)
                  setRescheduleDate(null)
                  setRescheduleSlot(null)
                }}
              >
                Close
              </button>
              <button
                type="button"
                disabled={!rescheduleDate || !rescheduleSlot || rescheduleMut.isPending}
                className="rounded-2xl bg-gradient-to-r from-brand-primary to-brand-primary-dark px-6 py-3 text-sm font-bold text-white shadow-lg shadow-brand-primary/25 transition hover:opacity-95 disabled:opacity-40"
                onClick={() => {
                  if (!rescheduleDate || !rescheduleSlot) return
                  rescheduleMut.mutate({
                    id: rescheduleId,
                    date: rescheduleDate,
                    time: rescheduleSlot,
                  })
                }}
              >
                {rescheduleMut.isPending ? 'Saving…' : 'Save new time'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
      </div>
    </div>
  )
}
