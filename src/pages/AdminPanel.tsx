import { useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { useState } from 'react'
import { fetchAllBookings } from '../api/bookingsApi'
import { DateCalendar } from '../components/calendar/DateCalendar'
import { AdminSlotEditor } from '../components/slots/AdminSlotEditor'
import { StatusBadge } from '../components/StatusBadge'
import { ClinicImageRow } from '../components/ui/ClinicHero'
import { Skeleton } from '../components/ui/Skeleton'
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
import { clinicBrand } from '../constants/clinicBrand'
import { AdminGate } from '../features/auth/AdminGate'
import { queryKeys } from '../lib/queryClient'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { logoutAdmin } from '../store/slices/authSlice'
import { toggleSlotForDate } from '../store/slices/adminSlice'

function IconCalendarSm({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3.5" y="4.5" width="17" height="17" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M3.5 9.5h17M8 2.5v4M16 2.5v4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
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

function formatVisitWhen(date: string, time: string) {
  try {
    const day = format(new Date(`${date}T12:00:00`), 'EEE, MMM d, yyyy')
    return { day, time }
  } catch {
    return { day: date, time }
  }
}

export function AdminPanel() {
  return (
    <AdminGate>
      <AdminPanelInner />
    </AdminGate>
  )
}

function AdminPanelInner() {
  const dispatch = useAppDispatch()
  const [adminDate, setAdminDate] = useState(() => format(new Date(), 'yyyy-MM-dd'))
  const disabledTimes = useAppSelector((s) => s.admin.disabledSlotsByDate[adminDate] ?? [])

  const { data: bookings = [], isLoading } = useQuery({
    queryKey: queryKeys.bookings,
    queryFn: fetchAllBookings,
  })

  const confirmed = bookings.filter((b) => b.status === 'confirmed').length

  return (
    <div className={bookingPageShell}>
      <div className="relative mx-auto w-full max-w-6xl pb-8 sm:pb-10">
        <div className="mb-4 flex justify-end sm:mb-6">
          <button
            type="button"
            className="rounded-full border border-red-200/90 bg-white px-3.5 py-2 text-[11px] font-bold uppercase tracking-wide text-red-800 shadow-sm ring-1 ring-red-300/30 transition hover:bg-red-50 sm:px-4 sm:text-xs"
            onClick={() => dispatch(logoutAdmin())}
          >
            Sign out
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-6 lg:col-span-7">
            <div className={bookingPageCard}>
              <h1 className="flex flex-wrap items-center gap-3 text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
                <span className={bookingSectionIconTile}>
                  <IconStethoscopeSm className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
                </span>
                <span className="min-w-0 leading-tight">
                  <span className={bookingTitleWord1}>Provider</span>
                  <span className={bookingTitleWord2}> admin</span>
                </span>
              </h1>
              <p className="mt-2 text-[11px] font-bold uppercase tracking-wider text-brand-primary-dark">
                {clinicBrand.nameShort}
              </p>
              <div
                className="mt-4 h-1.5 max-w-[12rem] rounded-full bg-gradient-to-r from-brand-secondary via-brand-primary to-brand-ink"
                aria-hidden
              />
              <p className={`mt-4 max-w-3xl ${bookingMuted}`}>
                Block times when the doctor is unavailable and review every demo booking. Slot blocks apply to the
                public schedule picker right away.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
              {[
                { label: 'Bookings', value: bookings.length, tone: 'default' as const },
                { label: 'Confirmed', value: confirmed, tone: 'brand' as const },
                { label: 'Blocked (day)', value: disabledTimes.length, tone: 'muted' as const },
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
                  <span className={bookingTitleWord1}>Clinic</span>
                  <span className={bookingTitleWord2}> preview</span>
                </span>
              </p>
              <p className={bookingMuted}>Same gallery strip patients see when booking.</p>
              <ClinicImageRow />
            </div>
          </div>
        </div>

        <section className={`${bookingPageCardFlush} mt-10`}>
          <div className="border-b border-brand-primary/15 bg-gradient-to-r from-brand-surface/50 via-white to-white px-5 py-5 sm:px-8 sm:py-6">
            <p className={bookingSectionTitleRow}>
              <span className={bookingSectionIconTile}>
                <IconCalendarSm className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
              </span>
              <span className="min-w-0 leading-tight">
                <span className={bookingTitleWord1}>All</span>
                <span className={bookingTitleWord2}> appointments</span>
              </span>
            </p>
            <p className={`mt-3 max-w-3xl ${bookingMuted}`}>
              Live view of stored demo bookings across every date.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-zinc-100 text-sm">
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
                    Provider
                  </th>
                  <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-zinc-500">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 bg-white">
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-8">
                      <Skeleton className="h-4 w-full rounded-lg" />
                    </td>
                  </tr>
                ) : bookings.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-14 text-center">
                      <p className="text-sm font-semibold text-brand-ink">No appointments yet</p>
                      <p className="mt-1 text-sm text-zinc-500">Bookings from the schedule flow will appear here.</p>
                    </td>
                  </tr>
                ) : (
                  bookings.map((b) => {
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
                        <td className="max-w-[14rem] px-5 py-4 text-sm text-zinc-700">
                          {b.doctorName ?? (b.doctorId ? '—' : 'To be assigned')}
                        </td>
                        <td className="px-5 py-4">
                          <StatusBadge status={b.status} />
                        </td>
                      </tr>
                    )
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>

        <section className={`${bookingPageCard} mt-8 sm:mt-10`}>
          <p className={bookingSectionTitleRow}>
            <span className={bookingSectionIconTile}>
              <IconClipboardSm className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
            </span>
            <span className="min-w-0 leading-tight">
              <span className={bookingTitleWord1}>Doctor</span>
              <span className={bookingTitleWord2}> availability</span>
            </span>
          </p>
          <p className={`mt-3 max-w-3xl ${bookingMuted}`}>
            Pick a day on the left, then tap times on the right to open or close them for patients in this demo.
          </p>
          <div
            className={`mt-6 overflow-hidden ${bookingPageCardCompact} bg-gradient-to-br from-white/95 via-brand-surface/20 to-brand-surface/45`}
          >
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-0 md:divide-x md:divide-brand-primary/15">
              <div className="shrink-0 md:w-[min(100%,20rem)] md:pr-6 lg:w-[min(100%,22rem)] lg:pr-8">
                <p className="mb-3 text-[10px] font-extrabold uppercase tracking-wider text-brand-primary-dark md:mb-4">
                  Calendar
                </p>
                <DateCalendar value={adminDate} onChange={setAdminDate} maxWidth="full" />
              </div>
              <div className="min-w-0 flex-1 md:pl-6 lg:pl-8">
                <p className="mb-3 text-[10px] font-extrabold uppercase tracking-wider text-brand-primary-dark md:mb-4">
                  Slot times
                </p>
                <AdminSlotEditor
                  date={adminDate}
                  disabledTimes={disabledTimes}
                  onToggle={(time) => dispatch(toggleSlotForDate({ date: adminDate, time }))}
                  compact
                />
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
