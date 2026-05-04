import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { FREE_CONSULTATION_BOOKING_SEARCH } from '../../constants/bookingEntry'
import { PLATFORM_CITIES } from '../../constants/cities'
import { landingHero } from '../../constants/landingContent'
import { VISIT_TYPES } from '../../constants/visitTypes'
import { useAppDispatch } from '../../store/hooks'
import { resetFlow, setDoctorContext, updateForm } from '../../store/slices/bookingFlowSlice'
import { INDIAN_MOBILE_HINT, isValidIndianMobile, normalizeIndianMobile } from '../../utils/phoneValidation'

export type LandingBookingVisual = 'legacy' | 'marketingLight' | 'marketingDark'

const quickCities = PLATFORM_CITIES.slice(0, 4)

/** Home hero card — white fields, slate labels, aqua focus (matches marketing reference). */
const inputMarketing =
  'w-full rounded-2xl border border-slate-200/95 bg-white px-4 py-3 text-sm font-medium text-brand-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] outline-none transition placeholder:text-slate-400 focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/25'

const inputDark =
  'w-full rounded-xl border border-white/15 bg-white px-3 py-2.5 text-sm font-medium text-brand-navy outline-none transition focus:border-brand-orange focus:ring-2 focus:ring-brand-orange/30'

const inputErrorLight =
  'w-full rounded-2xl border border-red-400 bg-white px-4 py-3 text-sm font-medium text-brand-navy outline-none focus:ring-2 focus:ring-red-400/30'

const inputErrorDark =
  'w-full rounded-xl border border-red-400 bg-white px-3 py-2.5 text-sm font-medium text-brand-navy outline-none focus:ring-2 focus:ring-red-400/30'

interface LandingBookingCardProps {
  /** `legacy` = original teal card; marketing variants match landing reference layout */
  visual?: LandingBookingVisual
}

export function LandingBookingCard({ visual = 'legacy' }: LandingBookingCardProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [phoneError, setPhoneError] = useState('')
  const [serviceType, setServiceType] = useState('')
  const [verified, setVerified] = useState(visual !== 'legacy')
  const [cityMenu, setCityMenu] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (visual === 'legacy' && !verified) return
    if (!isValidIndianMobile(phone)) {
      setPhoneError(INDIAN_MOBILE_HINT)
      return
    }
    setPhoneError('')
    dispatch(resetFlow())
    dispatch(
      updateForm({
        name,
        phone: normalizeIndianMobile(phone)!,
        serviceType,
      }),
    )
    void navigate({ pathname: '/book', search: FREE_CONSULTATION_BOOKING_SEARCH })
  }

  function pickCity(label: string) {
    setCityMenu(label)
    dispatch(setDoctorContext({ searchCity: label, patientLat: null, patientLng: null }))
  }

  if (visual === 'marketingLight') {
    return (
      <div className="relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_24px_64px_-20px_rgba(10,35,81,0.18),0_0_0_1px_rgba(0,191,165,0.06)] ring-1 ring-brand-primary/8">
        <div className="border-b border-slate-100/90 bg-gradient-to-b from-white to-slate-50/40 px-6 pb-5 pt-6 text-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-primary">
            {landingHero.cardEyebrow}
          </p>
          <h3 className="mt-2.5 text-xl font-bold tracking-tight text-brand-navy">Book free consultation</h3>
        </div>
        <form className="space-y-4 px-6 pb-6 pt-5" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Patient name
            </span>
            <input required className={inputMarketing} value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Mobile number
            </span>
            <input
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={18}
              className={phoneError ? inputErrorLight : inputMarketing}
              value={phone}
              onChange={(e) => {
                setPhoneError('')
                setPhone(e.target.value)
              }}
            />
            {phoneError ? (
              <span className="mt-1 block text-xs text-red-600" role="alert">
                {phoneError}
              </span>
            ) : null}
          </label>
          <div>
            <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
              City
            </span>
            <select
              className={inputMarketing}
              value={cityMenu}
              onChange={(e) => {
                const v = e.target.value
                if (v) pickCity(v)
              }}
            >
              <option value="" disabled>
                Select city
              </option>
              {PLATFORM_CITIES.map((c) => (
                <option key={c.slug} value={c.label}>
                  {c.label}
                </option>
              ))}
            </select>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {quickCities.map((c) => {
                const short = c.label.split(',')[0]
                const selected = cityMenu === c.label
                return (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => pickCity(c.label)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
                      selected
                        ? 'border-brand-primary/50 bg-brand-primary text-white shadow-sm shadow-brand-primary/25'
                        : 'border-cyan-200/80 bg-cyan-50 text-brand-primary hover:border-brand-primary/35 hover:bg-brand-surface'
                    }`}
                  >
                    {short}
                  </button>
                )
              })}
            </div>
          </div>
          <label className="block">
            <span className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-slate-500">
              Visit type
            </span>
            <select
              required
              className={inputMarketing}
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              <option value="" disabled>
                Select…
              </option>
              {VISIT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="mt-1 w-full rounded-2xl bg-gradient-to-r from-brand-secondary via-brand-primary to-brand-primary-dark py-3.5 text-sm font-bold uppercase tracking-[0.18em] text-white shadow-lg shadow-brand-primary/30 transition hover:brightness-[1.06] active:scale-[0.99]"
          >
            Book now
          </button>
        </form>
      </div>
    )
  }

  if (visual === 'marketingDark') {
    return (
      <div className="overflow-hidden rounded-2xl bg-brand-navy p-6 shadow-2xl ring-1 ring-black/20 sm:p-7">
        <h3 className="text-center text-lg font-bold text-white sm:text-xl">Let&apos;s schedule your visit</h3>
        <p className="mt-2 text-center text-xs text-white/70">Demo — same flow as the main scheduler.</p>
        <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-white/70">
              Patient name
            </span>
            <input required className={inputDark} value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-white/70">
              Mobile number
            </span>
            <input
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={18}
              className={phoneError ? inputErrorDark : inputDark}
              value={phone}
              onChange={(e) => {
                setPhoneError('')
                setPhone(e.target.value)
              }}
            />
            {phoneError ? (
              <span className="mt-1 block text-xs text-red-300" role="alert">
                {phoneError}
              </span>
            ) : null}
          </label>
          <div>
            <span className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-white/70">City</span>
            <select
              className={inputDark}
              value={cityMenu}
              onChange={(e) => {
                const v = e.target.value
                if (v) pickCity(v)
              }}
            >
              <option value="" disabled>
                Select city
              </option>
              {PLATFORM_CITIES.map((c) => (
                <option key={c.slug} value={c.label}>
                  {c.label}
                </option>
              ))}
            </select>
            <div className="mt-2 flex flex-wrap gap-2">
              {quickCities.map((c) => (
                <button
                  key={c.slug}
                  type="button"
                  onClick={() => pickCity(c.label)}
                  className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  {c.label.split(',')[0]}
                </button>
              ))}
            </div>
          </div>
          <label className="block">
            <span className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-white/70">
              Visit type
            </span>
            <select
              required
              className={inputDark}
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              <option value="" disabled>
                Select…
              </option>
              {VISIT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <button
            type="submit"
            className="mt-2 w-full rounded-xl bg-brand-orange py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-lg transition hover:bg-brand-orange-dark"
          >
            Book free appointment
          </button>
        </form>
      </div>
    )
  }

  /* legacy */
  const inputClass =
    'w-full rounded-xl border border-zinc-200 bg-zinc-50/80 px-3 py-2 text-[13px] font-medium leading-snug text-brand-ink outline-none transition focus:border-brand-primary focus:ring-[1.5px] focus:ring-brand-secondary/25 sm:text-sm sm:py-2.5'

  const inputErrorClass =
    'w-full rounded-xl border border-red-400 bg-zinc-50/80 px-3 py-2 text-[13px] font-medium leading-snug text-brand-ink outline-none transition focus:border-red-500 focus:ring-[1.5px] focus:ring-red-500/20 sm:text-sm sm:py-2.5'

  return (
    <div className="relative mx-auto w-full max-w-[19.5rem] overflow-hidden rounded-2xl border border-brand-primary/20 bg-white shadow-[0_16px_40px_-14px_rgba(15,118,110,0.28)] sm:max-w-[20.5rem]">
      <div className="bg-gradient-to-r from-brand-primary to-brand-secondary px-3 py-2 text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/95">
          {landingHero.cardEyebrow}
        </p>
      </div>
      <div className="p-4 sm:p-5">
        <h3 className="text-base font-bold tracking-tight text-brand-ink">
          {landingHero.cardTitle}
        </h3>
        <p className="mt-0.5 text-xs leading-snug text-zinc-600">
          Next step: pick a date and time.
        </p>
        <form className="mt-4 space-y-3" onSubmit={handleSubmit}>
          <label className="block">
            <span className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-zinc-500">
              Name
            </span>
            <input
              required
              className={inputClass}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Full name"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-zinc-500">
              Mobile (India)
            </span>
            <input
              required
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              maxLength={18}
              aria-invalid={phoneError ? true : undefined}
              className={phoneError ? inputErrorClass : inputClass}
              value={phone}
              onChange={(e) => {
                setPhoneError('')
                setPhone(e.target.value)
              }}
              placeholder="9876543210 or +91 98765 43210"
            />
            {phoneError ? (
              <span className="mt-1 block text-[11px] font-medium text-red-600" role="alert">
                {phoneError}
              </span>
            ) : (
              <span className="mt-1 block text-[10px] text-zinc-500">{INDIAN_MOBILE_HINT}</span>
            )}
          </label>
          <label className="block">
            <span className="mb-1 block text-[10px] font-bold uppercase tracking-wide text-zinc-500">
              Visit type
            </span>
            <select
              required
              className={inputClass}
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
            >
              <option value="">Select visit type</option>
              {VISIT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>
          <label className="flex cursor-pointer items-start gap-2 rounded-xl border border-zinc-200 bg-zinc-50/50 p-2.5">
            <input
              type="checkbox"
              className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded border-zinc-300 text-brand-primary focus:ring-brand-secondary"
              checked={verified}
              onChange={(e) => setVerified(e.target.checked)}
            />
            <span className="text-[11px] leading-snug text-zinc-600">
              I understand this is a demo and not for emergencies.
            </span>
          </label>
          <button
            type="submit"
            disabled={!verified}
            className="flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary py-2.5 text-xs font-bold uppercase tracking-wide text-white shadow-md shadow-brand-primary/20 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-40 sm:text-[13px]"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  )
}
