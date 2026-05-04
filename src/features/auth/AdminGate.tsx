import { type FormEvent, type ReactNode, useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import {
  bookingMuted,
  bookingSectionIconTile,
  bookingSectionTitleRow,
  bookingTitleWord1,
  bookingTitleWord2,
} from '../../constants/bookingCardStyles'
import { clinicBrand } from '../../constants/clinicBrand'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { loginAdmin } from '../../store/slices/authSlice'

function IconLockSm({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect x="5" y="10.5" width="14" height="10.5" rx="2" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M8 10.5V8a4 4 0 0 1 8 0v2.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

function IconHomeSm({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconEyeSm({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M2.04 12.32c0-.21.02-.42.07-.63C3.42 7.51 7.36 4.5 12 4.5c4.64 0 8.57 3.01 9.89 7.19.06.2.06.42 0 .63-1.32 4.18-5.25 7.18-9.89 7.18-4.64 0-8.58-3-9.96-7.18Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  )
}

function IconEyeOffSm({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 3l18 18M10.58 10.58a3 3 0 104.24 4.24M9.88 9.88A9.94 9.94 0 0012 5c4.64 0 8.57 3.01 9.89 7.19.09.3.09.62 0 .93M14.12 14.12c-.67.48-1.45.82-2.29.96M6.21 6.21C4.12 7.62 2.55 9.63 2.11 12c0 .21.02.42.07.63 1.32 4.18 5.25 7.18 9.89 7.18 1.17 0 2.29-.23 3.32-.65"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

const backLinkClass =
  'inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-zinc-200/90 bg-white px-4 py-3 text-sm font-semibold text-brand-ink shadow-sm ring-1 ring-brand-primary/10 transition hover:border-brand-primary/30 hover:bg-brand-surface/50'

export function AdminGate({ children }: { children: ReactNode }) {
  const isAdmin = useAppSelector((s) => s.auth.isAdmin)
  const dispatch = useAppDispatch()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  useEffect(() => {
    if (isAdmin) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [isAdmin])

  if (!isAdmin) {
    return (
      <div className="fixed inset-0 z-[130] flex items-end justify-center bg-brand-primary/15 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:items-center sm:bg-white/80 sm:p-6">
        <div
          className="ui-modal max-h-[min(92vh,32rem)] w-full max-w-md overflow-y-auto rounded-3xl border border-brand-primary/20 bg-white p-6 shadow-2xl ring-1 ring-brand-secondary/20 sm:max-h-[90vh] sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-gate-title"
          aria-describedby="admin-gate-desc"
        >
          <p id="admin-gate-title" className={bookingSectionTitleRow}>
            <span className={bookingSectionIconTile}>
              <IconLockSm className="h-6 w-6 text-brand-primary sm:h-7 sm:w-7" aria-hidden />
            </span>
            <span className="min-w-0 leading-tight">
              <span className={bookingTitleWord1}>Provider</span>
              <span className={bookingTitleWord2}> sign-in</span>
            </span>
          </p>
          <div
            className="mt-4 h-1 max-w-[10rem] rounded-full bg-gradient-to-r from-brand-secondary via-brand-primary to-brand-ink"
            aria-hidden
          />
          <p id="admin-gate-desc" className={`mt-4 ${bookingMuted}`}>
            Enter the demo password to open the admin console for {clinicBrand.nameShort}.
          </p>
          <p className="mt-3 text-sm font-semibold text-brand-ink">
            Demo password:{' '}
            <code className="rounded-lg bg-brand-surface/80 px-2 py-1 font-mono text-sm text-brand-primary-dark ring-1 ring-brand-primary/20">
              admin
            </code>
          </p>

          <form
            className="mt-6 flex flex-col gap-4"
            onSubmit={(e: FormEvent) => {
              e.preventDefault()
              dispatch(loginAdmin({ password }))
              if (password !== 'admin') {
                setError('Invalid password. Try again.')
              } else {
                setError('')
                setPassword('')
              }
            }}
          >
            <label className="sr-only" htmlFor="admin-password">
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                className="w-full rounded-2xl border border-zinc-200/90 bg-white py-3.5 pl-4 pr-12 text-sm shadow-sm ring-1 ring-brand-primary/10 placeholder:text-zinc-400 focus:border-brand-primary/45 focus:outline-none focus:ring-2 focus:ring-brand-primary/25"
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  if (error) setError('')
                }}
              />
              <button
                type="button"
                className="absolute right-1 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-xl text-zinc-500 transition hover:bg-brand-surface/80 hover:text-brand-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/35"
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((v) => !v)}
              >
                {showPassword ? (
                  <IconEyeOffSm className="h-5 w-5" aria-hidden />
                ) : (
                  <IconEyeSm className="h-5 w-5" aria-hidden />
                )}
              </button>
            </div>
            {error ? (
              <p className="text-sm font-semibold text-red-700" role="alert">
                {error}
              </p>
            ) : null}
            <button
              type="submit"
              className="w-full rounded-2xl bg-gradient-to-r from-brand-primary to-brand-primary-dark py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-primary/25 transition hover:opacity-95"
            >
              Continue to admin
            </button>
          </form>

          <div className="mt-2 border-t border-brand-primary/15 pt-6">
            <NavLink to="/" className={backLinkClass}>
              <IconHomeSm className="h-4 w-4 shrink-0 text-brand-primary" aria-hidden />
              Back to site
            </NavLink>
          </div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
