import { useMutation, useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import { useSearchParams } from 'react-router-dom'
import { DoctorLocationPanel } from '../components/booking/DoctorLocationPanel'
import { DateCalendar } from '../components/calendar/DateCalendar'
import { BookingForm } from '../components/forms/BookingForm'
import { SlotGrid } from '../components/slots/SlotGrid'
import { SectionLabel } from '../components/ui/SectionLabel'
import { Skeleton } from '../components/ui/Skeleton'
import { useToast } from '../components/ui/Toast'
import { createBooking, fetchBookingsByDate } from '../api/bookingsApi'
import {
  bookingMuted,
  bookingPageCard,
  bookingPageCardActive,
  bookingPageCardCompact,
  bookingPageShell,
  bookingSectionIconTile,
  bookingSectionTitleRow,
  bookingTitleWord1,
  bookingTitleWord2,
} from '../constants/bookingCardStyles'
import { DOCTOR_CATEGORIES, getDoctorById } from '../constants/doctors'
import { queryClient, queryKeys } from '../lib/queryClient'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import type { BookingStep } from '../store/slices/bookingFlowSlice'
import {
  goToConfirm,
  resetFlow,
  setSelectedDate,
  setSelectedSlot,
  setStep,
  updateForm,
} from '../store/slices/bookingFlowSlice'
import { isEmergencySlotTime } from '../utils/slots'
import { INDIAN_MOBILE_HINT, normalizeIndianMobile } from '../utils/phoneValidation'

/** Centered content column + vertical rhythm */
const bookStack = 'mx-auto flex w-full max-w-6xl min-w-0 flex-col gap-14 sm:gap-16'

const bookOverline =
  'text-[11px] font-extrabold uppercase tracking-[0.14em] text-brand-primary-dark sm:text-xs sm:tracking-[0.16em]'
const bookStrong = 'font-bold text-brand-ink'

const steps = [
  { id: 'date', label: 'Date' },
  { id: 'slot', label: 'Time' },
  { id: 'form', label: 'Details' },
  { id: 'confirm', label: 'Confirm' },
] as const

const linkBtn =
  'inline-flex items-center gap-2 rounded-lg px-2 py-2 text-base font-bold text-brand-ink underline decoration-brand-secondary/50 underline-offset-[5px] transition hover:text-brand-primary-dark hover:decoration-brand-primary'

function IconChevronLeft({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M14.5 6.5 9 12l5.5 5.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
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

function IconCalendar({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="3.5" y="4.5" width="17" height="17" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M3.5 9.5h17M8 2.5v4M16 2.5v4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconClock({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.75" />
      <path d="M12 8.5V12l3 2" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconUser({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 11.5a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5ZM5 20.5v-1a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v1"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconCheckCircle({ className, filled }: { className?: string; filled?: boolean }) {
  if (filled) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="9" className="fill-brand-primary" />
        <path d="M8 12l2.5 2.5L16 9" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" className="text-slate-400" />
    </svg>
  )
}

function IconCheck({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M6 12l4 4 8-8" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconCircle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.75" strokeDasharray="3 4" />
    </svg>
  )
}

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

function IconPhone({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8.5 4.5h7A2 2 0 0 1 17.5 6.5v11a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M10 17.5h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconListOrdered({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M8 7h13M8 12h13M8 17h10" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="5" cy="7" r="1.25" fill="currentColor" />
      <circle cx="5" cy="12" r="1.25" fill="currentColor" />
      <circle cx="5" cy="17" r="1.25" fill="currentColor" />
    </svg>
  )
}

function IconPencilLine({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 20h9M4 13.5 14.5 4l3-3 6 6-3 3L4 13.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconClipboardList({ className }: { className?: string }) {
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

const stepMeta: Record<(typeof steps)[number]['id'], { title: string; hint: string }> = {
  date: {
    title: 'Choose visit date',
    hint: 'Pick a day — you can change it before confirming.',
  },
  slot: {
    title: 'Choose time slot',
    hint: 'Tap a free time. Booked slots are hidden for this demo.',
  },
  form: {
    title: 'Patient details',
    hint: 'Valid Indian mobile required for this demo booking.',
  },
  confirm: {
    title: 'Review & confirm',
    hint: 'Check details, then confirm. You will see a success toast.',
  },
}

/** Plain-text step trail for the schedule section. */
function ScheduleStepsHint({ activeIndex }: { activeIndex: number }) {
  const ix = Math.min(Math.max(activeIndex, 0), steps.length - 1)
  return (
    <p
      className="flex flex-wrap items-center gap-2 text-sm font-bold text-brand-ink/70 sm:text-base"
      aria-label="Booking steps"
    >
      <IconListOrdered className="h-5 w-5 shrink-0 text-brand-primary sm:h-5 sm:w-5" aria-hidden />
      <span className="min-w-0 leading-snug">
        {steps.map((s, i) => (
          <span key={s.id}>
            {i > 0 ? <span className="text-brand-primary/35"> · </span> : null}
            <span
              className={
                i === ix
                  ? 'font-extrabold bg-gradient-to-r from-brand-primary via-brand-primary-dark to-brand-ink bg-clip-text text-transparent'
                  : 'font-bold text-brand-ink/80'
              }
            >
              {s.label}
            </span>
          </span>
        ))}
      </span>
    </p>
  )
}

function doctorInitial(name: string) {
  const cleaned = name.replace(/^Dr\.?\s*/i, '').trim()
  return (cleaned.charAt(0) || '?').toUpperCase()
}

function stepOrder(s: BookingStep): number {
  switch (s) {
    case 'date':
      return 0
    case 'slot':
      return 1
    case 'form':
      return 2
    case 'confirm':
      return 3
    default:
      return 0
  }
}

/** Date + time summary — plain block, no card. */
function YourSlotSummary({
  selectedDate,
  selectedSlot,
  showChangeLink,
  onChangeSlot,
}: {
  selectedDate: string
  selectedSlot: string
  showChangeLink: boolean
  onChangeSlot: () => void
}) {
  return (
    <div className="space-y-3 text-right sm:text-left">
      <p className={`inline-flex items-center justify-end gap-2 sm:justify-start ${bookOverline}`}>
        <IconClock className="h-4 w-4 shrink-0 text-brand-primary sm:h-4 sm:w-4" aria-hidden />
        Your slot
      </p>
      <p className={`text-lg font-bold sm:text-xl ${bookStrong}`}>
        {format(new Date(selectedDate + 'T12:00:00'), 'EEEE, MMM d, yyyy')}
      </p>
      <p className="flex flex-wrap items-center justify-end gap-2 sm:justify-start">
        <span className="inline-flex items-center gap-2 font-mono text-lg font-extrabold text-brand-primary-dark sm:text-xl">
          <IconCalendar className="h-5 w-5 shrink-0 text-brand-primary sm:hidden" aria-hidden />
          {selectedSlot}
        </span>
        {isEmergencySlotTime(selectedSlot) ? (
          <span className="text-xs font-extrabold uppercase tracking-wide text-amber-900">
            Urgent
          </span>
        ) : null}
      </p>
      {showChangeLink ? (
        <button type="button" className={`${linkBtn} mt-2 justify-end sm:justify-start`} onClick={onChangeSlot}>
          <IconClock className="h-5 w-5 shrink-0 text-brand-primary" aria-hidden />
          Change slot
        </button>
      ) : null}
    </div>
  )
}

function BookingProgressPanel({
  step,
  selectedDoctorId,
  selectedDoctor,
  selectedDate,
  selectedSlot,
  categoryLabel,
  freeConsultation,
}: {
  step: BookingStep
  selectedDoctorId: string | null
  selectedDoctor: ReturnType<typeof getDoctorById>
  selectedDate: string | null
  selectedSlot: string | null
  categoryLabel: string | null
  freeConsultation: boolean
}) {
  const items = [
    {
      key: 'doctor',
      label: 'Doctor',
      done: Boolean(selectedDoctorId) || freeConsultation,
      detail: selectedDoctor
        ? `${selectedDoctor.name.split(',')[0]}${categoryLabel ? ` · ${categoryLabel}` : ''}`
        : freeConsultation
          ? 'Optional — we can assign later'
          : 'Choose in the panel',
      Icon: IconStethoscope,
    },
    {
      key: 'date',
      label: 'Date',
      done: Boolean(selectedDate),
      detail: selectedDate
        ? format(new Date(selectedDate + 'T12:00:00'), 'EEE, MMM d, yyyy')
        : 'Pick on calendar',
      Icon: IconCalendar,
    },
    {
      key: 'time',
      label: 'Time',
      done: Boolean(selectedSlot),
      detail: selectedSlot ?? 'Choose a slot',
      Icon: IconClock,
    },
    {
      key: 'details',
      label: 'Details & confirm',
      done: step === 'confirm',
      detail: step === 'confirm' ? 'Ready to submit' : 'Name, phone, visit type',
      Icon: IconUser,
    },
  ] as const

  return (
    <section className="w-full space-y-6">
      <div>
        <p className={bookingSectionTitleRow}>
          <span className={bookingSectionIconTile}>
            <IconSpark className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
          </span>
          <span className="min-w-0 leading-tight">
            <span className={bookingTitleWord1}>Your</span>
            <span className={bookingTitleWord2}> booking</span>
          </span>
        </p>
        <p className={`mt-3 max-w-3xl ${bookingMuted}`}>
          Follow the steps below — your choices stay in sync until you confirm.
        </p>
      </div>

      <ul
        className="grid min-w-0 grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4"
        aria-label="Booking progress"
      >
        {items.map((item) => {
          const Icon = item.Icon
          const currentIx = stepOrder(step)
          const itemIx =
            item.key === 'doctor'
              ? 0
              : item.key === 'date'
                ? 1
                : item.key === 'time'
                  ? 2
                  : 3
          const isPast = item.done || itemIx < currentIx
          const isCurrent =
            (item.key === 'doctor' && step === 'date' && !selectedDoctorId && !freeConsultation) ||
            (item.key === 'date' && step === 'date' && (Boolean(selectedDoctorId) || freeConsultation)) ||
            (item.key === 'time' && step === 'slot') ||
            (item.key === 'details' && (step === 'form' || step === 'confirm'))

          const iconEl =
            isPast && item.key !== 'details' ? (
              <IconCheckCircle className="h-6 w-6 shrink-0" filled />
            ) : item.key === 'details' && step === 'confirm' ? (
              <IconCheckCircle className="h-6 w-6 shrink-0" filled />
            ) : isCurrent ? (
              <Icon className="h-6 w-6 shrink-0 text-brand-primary" />
            ) : (
              <IconCircle className="h-6 w-6 shrink-0 text-slate-400" />
            )

          return (
            <li
              key={item.key}
              className={`flex min-w-0 gap-3.5 sm:gap-4 ${bookingPageCardCompact} ${
                isCurrent ? bookingPageCardActive : ''
              }`}
            >
              <span className="mt-0.5 shrink-0 text-brand-primary">{iconEl}</span>
              <div className="min-w-0">
                <p className={bookOverline}>{item.label}</p>
                <p
                  className={`mt-1.5 text-base leading-snug sm:text-[1.05rem] ${
                    isCurrent ? 'font-extrabold text-brand-ink' : 'font-bold text-brand-ink/80'
                  }`}
                >
                  {item.detail}
                </p>
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

const FREE_CONSULTATION_PROVIDER_LABEL = 'Free consultation (provider to be assigned)'

export function BookingPage() {
  const dispatch = useAppDispatch()
  const [searchParams] = useSearchParams()
  const isFreeConsultation = searchParams.get('consultation') === 'free'
  const {
    step,
    selectedDate,
    selectedSlot,
    form,
    selectedDoctorId,
    emergencyBooking,
  } = useAppSelector((s) => s.bookingFlow)
  const disabledByDate = useAppSelector((s) => s.admin.disabledSlotsByDate)
  const adminDisabled = selectedDate ? (disabledByDate[selectedDate] ?? []) : []

  const { showToast } = useToast()

  const { data: bookings = [], isLoading } = useQuery({
    queryKey: selectedDate ? queryKeys.bookingsByDate(selectedDate) : ['bookings', 'none'],
    queryFn: () => fetchBookingsByDate(selectedDate!),
    enabled: Boolean(selectedDate),
  })

  const createMut = useMutation({
    mutationFn: createBooking,
    onSuccess: () => {
      if (selectedDate) {
        void queryClient.invalidateQueries({
          queryKey: queryKeys.bookingsByDate(selectedDate),
        })
      }
      void queryClient.invalidateQueries({ queryKey: queryKeys.bookings })
      showToast('Appointment confirmed', 'success')
      dispatch(resetFlow())
    },
    onError: (e: Error) => {
      showToast(e.message, 'error')
    },
  })

  const stepIndex = steps.findIndex((s) => s.id === step)
  const selectedDoctor = selectedDoctorId ? getDoctorById(selectedDoctorId) : undefined
  const canPickDate = isFreeConsultation || Boolean(selectedDoctorId)
  const normalizedPhone = normalizeIndianMobile(form.phone)
  const canSubmitConfirm = Boolean(normalizedPhone) && !createMut.isPending
  const categoryLabel = selectedDoctor
    ? (DOCTOR_CATEGORIES.find((c) => c.id === selectedDoctor.categoryId)?.label ?? selectedDoctor.categoryId)
    : null
  const meta = stepMeta[step]
  const showSlotSummary = Boolean(selectedDate && selectedSlot)
  const showSlotChangeLink = showSlotSummary && (step === 'form' || step === 'confirm')

  return (
    <div className={bookingPageShell}>
      <div className={bookStack}>
        <header className="border-b border-brand-primary/20 pb-8 sm:pb-10">
          <h1 className="flex flex-wrap items-center gap-3 text-[2.125rem] font-extrabold tracking-tight sm:text-5xl sm:leading-[1.08] lg:text-[3.5rem] lg:leading-[1.04]">
            <span className={bookingSectionIconTile}>
              <IconCalendar className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
            </span>
            <span className="min-w-0 leading-[1.05]">
              <span className={bookingTitleWord1}>Book</span>
              <span className={bookingTitleWord2}> Appointment</span>
            </span>
          </h1>
          <div
            className="mt-5 h-1.5 max-w-[12rem] rounded-full bg-gradient-to-r from-brand-secondary via-brand-primary to-brand-ink"
            aria-hidden
          />
          <p className={`mt-5 max-w-3xl ${bookingMuted}`}>
            {isFreeConsultation ? (
              <>
                Free consultation: pick a date and time, then confirm your details. You may optionally choose a
                provider below — otherwise we assign one later.
              </>
            ) : (
              <>
                Select a doctor, choose a date and time, then enter your details to confirm. Your progress is saved as
                you move through each step.
              </>
            )}
          </p>
        </header>

        <div className="flex min-w-0 flex-col gap-6 lg:flex-row lg:items-start lg:gap-8">
          <div className={`min-w-0 flex-1 ${bookingPageCard}`}>
            <BookingProgressPanel
              step={step}
              selectedDoctorId={selectedDoctorId}
              selectedDoctor={selectedDoctor}
              selectedDate={selectedDate}
              selectedSlot={selectedSlot}
              categoryLabel={categoryLabel}
              freeConsultation={isFreeConsultation}
            />
          </div>
          {showSlotSummary ? (
            <div className={`w-full shrink-0 ${bookingPageCard} sm:max-w-[18rem]`}>
              <YourSlotSummary
                selectedDate={selectedDate!}
                selectedSlot={selectedSlot!}
                showChangeLink={showSlotChangeLink}
                onChangeSlot={() => dispatch(setStep('slot'))}
              />
            </div>
          ) : null}
        </div>

        <div className="flex min-w-0 flex-col gap-10 sm:gap-12">
          {selectedDoctor ? (
            <div
              className={`flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${bookingPageCard}`}
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-secondary to-brand-primary text-lg font-extrabold text-white shadow-lg shadow-brand-primary/30"
                  aria-hidden
                >
                  {doctorInitial(selectedDoctor.name)}
                </div>
                <div className="min-w-0">
                  <p className={`inline-flex items-center gap-2 ${bookOverline}`}>
                    <IconStethoscope className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden />
                    Selected provider
                  </p>
                  <p className="truncate text-xl font-extrabold text-brand-ink sm:text-2xl">
                    {selectedDoctor.name}
                  </p>
                  <p className="mt-1 text-sm font-bold leading-snug text-brand-ink/80 sm:text-base">
                    {categoryLabel} · {selectedDoctor.city}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-base font-bold text-brand-ink/90">
                {selectedDate ? (
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/25 bg-brand-surface/60 px-4 py-2 text-base shadow-sm ring-1 ring-brand-secondary/15">
                    <IconCalendar className="h-5 w-5 shrink-0 text-brand-primary" aria-hidden />
                    {format(new Date(selectedDate + 'T12:00:00'), 'EEE, MMM d')}
                  </span>
                ) : null}
                {selectedSlot ? (
                  <span className="inline-flex items-center gap-2 rounded-full border border-brand-primary/25 bg-brand-surface/60 px-4 py-2 font-mono text-base font-extrabold text-brand-primary-dark shadow-sm ring-1 ring-brand-secondary/15">
                    <IconClock className="h-5 w-5 shrink-0 text-brand-primary" aria-hidden />
                    {selectedSlot}
                  </span>
                ) : null}
                {emergencyBooking ? (
                  <span className="text-sm font-extrabold uppercase tracking-wide text-amber-900">
                    Urgent lane
                  </span>
                ) : null}
              </div>
            </div>
          ) : null}

          <section className={`${bookingPageCard} space-y-6`}>
            <div>
              <p className={bookingSectionTitleRow}>
                <span className={bookingSectionIconTile}>
                  <IconMapPin className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
                </span>
                <span className="min-w-0 leading-tight">
                  <span className={bookingTitleWord1}>Doctor</span>
                  <span className={bookingTitleWord2}>{' & location'}</span>
                </span>
              </p>
              <p className={`mt-3 max-w-3xl ${bookingMuted}`}>
                {isFreeConsultation
                  ? 'Optional for this visit — skip and use the calendar below, or pick a provider if you already have one in mind. List sorts by distance when your city or device location is available.'
                  : 'List sorts by distance when your city or device location is available.'}
              </p>
            </div>
            <DoctorLocationPanel />
          </section>

          <section className={`${bookingPageCard} space-y-6`}>
            <header className="space-y-4 border-b border-brand-primary/15 pb-7 sm:space-y-5 sm:pb-8">
              <p className={bookingSectionTitleRow}>
                <span className={bookingSectionIconTile}>
                  <IconSpark className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
                </span>
                <span className="min-w-0 leading-tight">
                  <span className={bookingTitleWord1}>Current</span>
                  <span className={bookingTitleWord2}> step</span>
                </span>
              </p>
              <h2 className="border-l-[5px] border-brand-primary pl-4 text-2xl font-extrabold tracking-tight text-brand-ink sm:pl-5 sm:text-3xl sm:leading-snug lg:text-[2.125rem]">
                {meta.title}
              </h2>
              <p className={`mt-1 max-w-2xl text-pretty ${bookingMuted}`}>{meta.hint}</p>
              <div className="pt-1">
                <ScheduleStepsHint activeIndex={stepIndex < 0 ? 0 : stepIndex} />
              </div>
            </header>

            <div className="min-w-0 pt-1">
              {step === 'date' && (
                <div className="mx-auto flex max-w-3xl flex-col gap-5">
                  {!canPickDate ? (
                    <p className="flex gap-3 text-base font-bold leading-relaxed text-amber-950 sm:text-lg">
                      <IconStethoscope className="mt-0.5 h-6 w-6 shrink-0 text-amber-800" aria-hidden />
                      Select a doctor above to unlock the calendar.
                    </p>
                  ) : isFreeConsultation && !selectedDoctorId ? (
                    <p className="flex items-start gap-3 text-base font-extrabold text-brand-ink sm:text-lg">
                      <IconCalendar className="mt-0.5 h-6 w-6 shrink-0 text-brand-primary" aria-hidden />
                      Tap a date for your free consultation — no doctor selection required.
                    </p>
                  ) : (
                    <p className="flex items-start gap-3 text-base font-extrabold text-brand-ink sm:text-lg">
                      <IconCalendar className="mt-0.5 h-6 w-6 shrink-0 text-brand-primary" aria-hidden />
                      Tap a date to move on to time slots.
                    </p>
                  )}
                  <div
                    className={`flex w-full justify-center ${canPickDate ? '' : 'pointer-events-none select-none opacity-45'}`}
                    aria-hidden={!canPickDate}
                  >
                    <div className="w-full max-w-md">
                      <DateCalendar
                        value={selectedDate}
                        onChange={(d) => {
                          if (!canPickDate) return
                          dispatch(setSelectedDate(d))
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 'slot' && selectedDate && (
                <div className="mx-auto flex max-w-4xl flex-col gap-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <button type="button" className={linkBtn} onClick={() => dispatch(setStep('date'))}>
                      <IconChevronLeft className="h-5 w-5 shrink-0 opacity-90" aria-hidden />
                      Change date
                    </button>
                    <div className="flex min-w-0 flex-col gap-1 sm:items-end sm:text-right">
                      <span className={`inline-flex items-center justify-end gap-2 sm:justify-start ${bookOverline}`}>
                        <IconCalendar className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden />
                        Selected day
                      </span>
                      <span className="inline-flex max-w-full items-center gap-2 text-lg font-extrabold text-brand-ink sm:text-xl">
                        <IconCalendar className="h-5 w-5 shrink-0 text-brand-primary sm:hidden" aria-hidden />
                        <span className="truncate">{format(new Date(selectedDate + 'T12:00:00'), 'EEEE, MMM d')}</span>
                      </span>
                    </div>
                  </div>
                  {emergencyBooking ? (
                    <p className="flex gap-3 text-sm font-bold leading-relaxed text-amber-950 sm:text-base">
                      <IconClock className="mt-0.5 h-6 w-6 shrink-0 text-amber-800" aria-hidden />
                      Urgent slots show an “ER” tag (demo times only — not for real emergencies).
                    </p>
                  ) : null}
                  <p className={`flex items-start gap-3 ${bookingMuted}`}>
                    <IconClock className="mt-0.5 h-6 w-6 shrink-0 text-brand-primary" aria-hidden />
                    <span>Tap an available time to continue to patient details.</span>
                  </p>
                  {isLoading ? (
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <Skeleton key={i} className="h-14 rounded-xl" />
                      ))}
                    </div>
                  ) : (
                    <SlotGrid
                      date={selectedDate}
                      bookings={bookings}
                      adminDisabled={adminDisabled}
                      selected={selectedSlot}
                      onSelect={(t) => dispatch(setSelectedSlot(t))}
                      emergencyBooking={emergencyBooking}
                    />
                  )}
                </div>
              )}

              {step === 'form' && selectedDate && selectedSlot && (
                <div className="mx-auto max-w-2xl space-y-5">
                  <div>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                      <span
                        className="mx-auto flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-surface ring-2 ring-brand-primary/20 sm:mx-0 sm:mt-1 sm:h-14 sm:w-14"
                        aria-hidden
                      >
                        <IconUser className="h-7 w-7 text-brand-primary sm:h-8 sm:w-8" />
                      </span>
                      <div className="min-w-0 flex-1 space-y-3">
                        <SectionLabel className="mb-2 text-sm font-extrabold tracking-[0.14em] text-brand-ink sm:mb-3">
                          Patient information
                        </SectionLabel>
                        <p className={`flex items-start gap-3 ${bookingMuted}`}>
                          <IconPhone className="mt-0.5 h-6 w-6 shrink-0 text-brand-primary" aria-hidden />
                          <span>
                            Valid Indian mobile required for this demo booking. Change the time from{' '}
                            <button
                              type="button"
                              className="font-extrabold text-brand-primary underline decoration-brand-primary/45 underline-offset-2 hover:text-brand-primary-dark hover:decoration-brand-primary"
                              onClick={() => dispatch(setStep('slot'))}
                            >
                              your slot
                            </button>{' '}
                            above if needed.
                          </span>
                        </p>
                      </div>
                    </div>
                    <div className="mt-4">
                      <BookingForm
                        value={form}
                        onChange={(p) => dispatch(updateForm(p))}
                        onSubmit={() => dispatch(goToConfirm())}
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 'confirm' && selectedDate && selectedSlot && (isFreeConsultation || selectedDoctor) && (
                <div className={`mx-auto w-full max-w-2xl space-y-1 sm:max-w-3xl lg:max-w-none ${bookingPageCard}`}>
                  <p className={`flex items-start gap-3 ${bookingMuted}`}>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-surface ring-1 ring-brand-primary/25">
                      <IconCheck className="h-6 w-6 shrink-0 text-brand-primary" aria-hidden />
                    </span>
                    <span className="min-w-0 pt-1">
                      Verify details below. In production, confirmations would go to your phone and email.
                    </span>
                  </p>
                  {!normalizedPhone ? (
                    <p className="mt-4 flex gap-3 text-sm font-bold leading-relaxed text-red-900 sm:text-base">
                      <span
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-100 text-lg font-extrabold text-red-700"
                        aria-hidden
                      >
                        !
                      </span>
                      <span>
                        {INDIAN_MOBILE_HINT} Go back to details to fix your mobile number.
                      </span>
                    </p>
                  ) : null}
                  <dl className="mt-5 grid gap-x-8 gap-y-4 border-t border-brand-primary/15 pt-5 sm:grid-cols-2">
                    <div className="flex flex-col gap-0.5 border-b border-brand-primary/12 pb-4">
                      <dt className={`flex items-center gap-1.5 ${bookOverline}`}>
                        <IconStethoscope className="h-5 w-5 shrink-0 text-brand-primary" aria-hidden />
                        Physician
                      </dt>
                      <dd className={`text-base font-extrabold sm:text-lg ${bookStrong}`}>
                        {selectedDoctor?.name ?? FREE_CONSULTATION_PROVIDER_LABEL}
                      </dd>
                    </div>
                    {emergencyBooking ? (
                      <div className="flex flex-col gap-0.5 border-b border-brand-primary/12 pb-4">
                        <dt className="text-[10px] font-bold uppercase tracking-wider text-amber-900">
                          Visit lane
                        </dt>
                        <dd className="text-base font-extrabold text-amber-950">
                          Urgent / emergency (demo)
                        </dd>
                      </div>
                    ) : null}
                    <div className="flex flex-col gap-0.5 border-b border-brand-primary/12 pb-4">
                      <dt className={`flex items-center gap-1.5 ${bookOverline}`}>
                        <IconCalendar className="h-5 w-5 shrink-0 text-brand-primary" aria-hidden />
                        When
                      </dt>
                      <dd className={`text-base font-extrabold sm:text-lg ${bookStrong}`}>
                        {format(new Date(selectedDate + 'T12:00:00'), 'MMM d, yyyy')}{' '}
                        <span className="font-bold text-brand-primary/40">·</span>{' '}
                        <span className="font-mono text-lg font-extrabold text-brand-primary-dark sm:text-xl">
                          {selectedSlot}
                        </span>
                      </dd>
                    </div>
                    <div className="flex flex-col gap-0.5 border-b border-brand-primary/12 pb-4">
                      <dt className={`flex items-center gap-1.5 ${bookOverline}`}>
                        <IconUser className="h-5 w-5 shrink-0 text-brand-primary" aria-hidden />
                        Patient
                      </dt>
                      <dd className={`text-base font-extrabold sm:text-lg ${bookStrong}`}>{form.name}</dd>
                    </div>
                    <div className="flex flex-col gap-0.5 border-b border-brand-primary/12 pb-4">
                      <dt className={`flex items-center gap-2 ${bookOverline}`}>
                        <IconPhone className="h-5 w-5 shrink-0 text-brand-primary" aria-hidden />
                         Phone
                      </dt>
                      <dd className={`font-mono text-base font-extrabold sm:text-lg ${bookStrong}`}>{form.phone}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <div className="flex flex-col gap-0.5 pb-1">
                        <dt className={`flex items-center gap-2 ${bookOverline}`}>
                          <IconClipboardList className="h-5 w-5 shrink-0 text-brand-primary" aria-hidden />
                          Visit type
                        </dt>
                        <dd className={`text-base font-extrabold sm:text-lg ${bookStrong}`}>{form.serviceType}</dd>
                      </div>
                    </div>
                  </dl>
                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-end sm:gap-3">
                    <button
                      type="button"
                      className={`order-2 sm:order-1 ${linkBtn}`}
                      onClick={() => dispatch(setStep('form'))}
                    >
                      <IconPencilLine className="h-5 w-5 shrink-0 text-brand-primary" aria-hidden />
                      Edit details
                    </button>
                    <button
                      type="button"
                      disabled={!canSubmitConfirm}
                      className="order-1 inline-flex min-h-[3rem] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-brand-secondary via-brand-primary to-brand-primary-dark px-7 py-3.5 text-base font-extrabold uppercase tracking-wide text-white shadow-lg shadow-brand-primary/25 transition hover:brightness-[1.06] disabled:opacity-50 sm:order-2 sm:px-8"
                      onClick={() => {
                        const phone = normalizeIndianMobile(form.phone)
                        if (!phone) {
                          showToast(INDIAN_MOBILE_HINT, 'error')
                          return
                        }
                        if (!isFreeConsultation && !selectedDoctor) {
                          showToast('Please select a doctor to continue.', 'error')
                          return
                        }
                        createMut.mutate({
                          date: selectedDate,
                          time: selectedSlot,
                          name: form.name,
                          phone,
                          serviceType: form.serviceType,
                          ...(selectedDoctor
                            ? {
                                doctorId: selectedDoctor.id,
                                doctorName: selectedDoctor.name,
                              }
                            : isFreeConsultation
                              ? { doctorName: FREE_CONSULTATION_PROVIDER_LABEL }
                              : {}),
                          isEmergency: emergencyBooking,
                        })
                      }}
                    >
                      <IconCheck className="h-5 w-5 text-white" aria-hidden />
                      {createMut.isPending ? 'Saving…' : 'Confirm appointment'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
