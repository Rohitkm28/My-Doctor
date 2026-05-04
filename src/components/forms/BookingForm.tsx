import { useState } from 'react'
import { bookingPageCard } from '../../constants/bookingCardStyles'
import { VISIT_TYPES } from '../../constants/visitTypes'
import type { BookingFormDraft } from '../../store/slices/bookingFlowSlice'
import { INDIAN_MOBILE_HINT, isValidIndianMobile } from '../../utils/phoneValidation'

interface BookingFormProps {
  value: BookingFormDraft
  onChange: (patch: Partial<BookingFormDraft>) => void
  onSubmit: () => void
  disabled?: boolean
}

export function BookingForm({
  value,
  onChange,
  onSubmit,
  disabled,
}: BookingFormProps) {
  const [phoneError, setPhoneError] = useState('')

  const labelClass =
    'flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.12em] text-brand-ink sm:text-sm sm:tracking-[0.14em]'

  const fieldBase =
    'w-full rounded-2xl border-2 border-slate-300/90 bg-white px-4 py-3.5 text-base font-semibold text-brand-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] transition placeholder:text-slate-500 placeholder:font-medium focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/25 sm:px-5 sm:py-4 sm:text-[1.05rem]'

  const phoneFieldClass =
    phoneError !== ''
      ? 'w-full rounded-2xl border-2 border-red-400 bg-white px-4 py-3.5 text-base font-semibold text-brand-ink transition focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 sm:px-5 sm:py-4 sm:text-[1.05rem]'
      : fieldBase

  return (
    <form
      className={`mx-auto flex w-full max-w-lg flex-col gap-6 sm:gap-7 ${bookingPageCard}`}
      onSubmit={(e) => {
        e.preventDefault()
        if (!isValidIndianMobile(value.phone)) {
          setPhoneError(INDIAN_MOBILE_HINT)
          return
        }
        setPhoneError('')
        onSubmit()
      }}
    >
      <label className="flex flex-col gap-2.5">
        <span className={labelClass}>
          <svg className="h-5 w-5 shrink-0 text-brand-primary" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M12 11.5a3.25 3.25 0 1 0 0-6.5 3.25 3.25 0 0 0 0 6.5ZM5 20.5v-1a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v1"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
          Patient name
        </span>
        <input
          required
          className={fieldBase}
          value={value.name}
          onChange={(e) => onChange({ name: e.target.value })}
        />
      </label>
      <label className="flex flex-col gap-2.5">
        <span className={labelClass}>
          <svg className="h-5 w-5 shrink-0 text-brand-primary" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M8.5 4.5h7A2 2 0 0 1 17.5 6.5v11a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2Z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path d="M10 17.5h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
          Mobile number (India)
        </span>
        <input
          required
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={18}
          aria-invalid={phoneError ? true : undefined}
          className={phoneFieldClass}
          placeholder="e.g. 9876543210 or +91 98765 43210"
          value={value.phone}
          onChange={(e) => {
            setPhoneError('')
            onChange({ phone: e.target.value })
          }}
        />
        {phoneError ? (
          <span className="text-sm font-bold text-red-700" role="alert">
            {phoneError}
          </span>
        ) : (
          <span className="text-sm font-semibold text-brand-ink/80">{INDIAN_MOBILE_HINT}</span>
        )}
      </label>
      <label className="flex flex-col gap-2.5">
        <span className={labelClass}>
          <svg className="h-5 w-5 shrink-0 text-brand-primary" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M9 4.5h6l1 2h3.5v13a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-13H8l1-2Z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path d="M9 12h6M9 16h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
          </svg>
          Visit type
        </span>
        <select
          required
          className={fieldBase}
          value={value.serviceType}
          onChange={(e) => onChange({ serviceType: e.target.value })}
        >
          <option value="" disabled>
            Select…
          </option>
          {VISIT_TYPES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        disabled={disabled}
        className="mt-2 inline-flex w-full min-h-[3.15rem] items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-brand-secondary via-brand-primary to-brand-primary-dark px-6 py-4 text-base font-extrabold uppercase tracking-[0.1em] text-white shadow-lg shadow-brand-primary/25 transition hover:brightness-[1.06] active:scale-[0.99] disabled:opacity-50 sm:min-h-[3.35rem] sm:text-lg"
      >
        <svg className="h-5 w-5 shrink-0 text-white" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M9 12l2 2 4-4M12 3l7 3v6c0 5-3.5 9-7 10-3.5-1-7-5-7-10V6l7-3Z" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
        </svg>
        Review appointment
      </button>
    </form>
  )
}
