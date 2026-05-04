import { startTransition, useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Navbar } from './Navbar'
import { clinicBrand } from '../../constants/clinicBrand'
import { siteFooter } from '../../constants/siteFooter'
import { useAppSelector } from '../../store/hooks'

const linkClassMobile = (isHome: boolean) => ({ isActive }: { isActive: boolean }) =>
  `flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-[15px] font-semibold tracking-tight transition-colors outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-secondary/45 ${
    isActive
      ? isHome
        ? 'bg-brand-primary/12 text-brand-navy'
        : 'bg-brand-primary/12 text-brand-ink'
      : 'text-zinc-700 hover:bg-brand-surface/90'
  }`

function IconHome({ className }: { className?: string }) {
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

function IconCalendar({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="3.5"
        y="4.5"
        width="17"
        height="17"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M3.5 9.5h17M8 2.5v4M16 2.5v4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconClipboard({ className }: { className?: string }) {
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

function IconStaff({ className }: { className?: string }) {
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
      <path
        d="M4 10.5c0 3.5 2.5 6.5 8 6.5s8-3 8-6.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function AppLayout() {
  const isAdmin = useAppSelector((s) => s.auth.isAdmin)
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const isAdminPage = pathname === '/admin'
  const hideFooter = pathname === '/my-appointments' || pathname === '/admin'
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    startTransition(() => {
      setMenuOpen(false)
    })
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [menuOpen])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  const staffLabel = isAdmin ? 'Provider admin' : 'Provider portal'

  return (
    <div className="relative flex min-h-svh flex-col text-left">
      <div
        className={
          isAdminPage
            ? 'pointer-events-none fixed inset-0 -z-20 bg-gradient-to-b from-brand-surface via-emerald-50/90 to-brand-surface'
            : 'pointer-events-none fixed inset-0 -z-20 bg-gradient-to-b from-white via-[#f3fbf9] to-emerald-50/35'
        }
        aria-hidden
      />
      <div
        className="pointer-events-none fixed inset-0 -z-10 opacity-80"
        aria-hidden
        style={
          isAdminPage
            ? {
                backgroundImage: `radial-gradient(ellipse 80% 50% at 50% -10%, rgb(20 184 166 / 0.22), transparent 55%),
            radial-gradient(ellipse 55% 40% at 100% 0%, rgb(16 185 129 / 0.14), transparent 45%),
            radial-gradient(ellipse 50% 35% at 0% 20%, rgb(167 243 208 / 0.35), transparent 50%)`,
              }
            : {
                backgroundImage: `radial-gradient(ellipse 75% 50% at 50% 0%, rgb(0 191 165 / 0.09), transparent 52%),
            radial-gradient(ellipse 55% 42% at 100% 8%, rgb(209 250 229 / 0.65), transparent 48%),
            radial-gradient(ellipse 50% 38% at 0% 25%, rgb(230 250 248 / 0.55), transparent 50%)`,
              }
        }
      />

      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      {menuOpen ? (
        <>
          <button
            type="button"
            className="ui-overlay-scrim"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          />
          <div
            id="site-nav-mobile"
            className="ui-bottom-sheet pb-[max(1rem,env(safe-area-inset-bottom))]"
          >
            <div
              className="mx-auto mb-3 h-1 w-10 shrink-0 rounded-full bg-zinc-300/90"
              aria-hidden
            />
            <nav className="mx-auto flex max-w-lg flex-col gap-1 pb-1" aria-label="Main">
              <NavLink to="/" className={linkClassMobile(isHome)} end onClick={() => setMenuOpen(false)}>
                <IconHome className="h-5 w-5 text-brand-primary" />
                Home
              </NavLink>
              <NavLink to="/book" className={linkClassMobile(isHome)} onClick={() => setMenuOpen(false)}>
                <IconCalendar className="h-5 w-5 text-brand-primary" />
                Schedule
              </NavLink>
              <NavLink to="/doctors" className={linkClassMobile(isHome)} onClick={() => setMenuOpen(false)}>
                <IconStethoscope className="h-5 w-5 text-brand-primary" />
                All doctors
              </NavLink>
              <NavLink
                to="/my-appointments"
                className={linkClassMobile(isHome)}
                onClick={() => setMenuOpen(false)}
              >
                <IconClipboard className="h-5 w-5 text-brand-primary" />
                My appointments
              </NavLink>
              <NavLink to="/admin" className={linkClassMobile(isHome)} onClick={() => setMenuOpen(false)}>
                <IconStaff className="h-5 w-5 text-brand-primary" />
                {staffLabel}
              </NavLink>
            </nav>
          </div>
        </>
      ) : null}

      <main
        className={`relative mx-auto w-full max-w-none flex-1 ${
          isHome ? 'px-0 py-0' : 'px-4 py-8 sm:px-8 sm:py-10 lg:px-10'
        }`}
      >
        <Outlet />
      </main>

      {!isHome && !hideFooter ? (
        <footer className="border-t border-emerald-100/90 bg-gradient-to-b from-white to-brand-surface/50 py-10 backdrop-blur-md">
          <div className="mx-auto w-full max-w-5xl px-4 sm:px-8 lg:px-10">
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-5">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary">Demo platform</p>
                <p className="mt-2 text-base font-bold tracking-tight text-zinc-900">{clinicBrand.nameShort}</p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600">{clinicBrand.photoNote}</p>
              </div>
              <nav
                className="flex flex-col gap-2 text-sm lg:col-span-3 lg:border-l lg:border-emerald-100/90 lg:pl-8"
                aria-label="Footer"
              >
                <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">Quick links</p>
                <NavLink
                  to="/"
                  className="font-medium text-zinc-700 transition hover:text-brand-primary"
                >
                  Home
                </NavLink>
                <NavLink
                  to="/book"
                  className="font-medium text-zinc-700 transition hover:text-brand-primary"
                >
                  Schedule
                </NavLink>
                <NavLink
                  to="/doctors"
                  className="font-medium text-zinc-700 transition hover:text-brand-primary"
                >
                  All doctors
                </NavLink>
                <NavLink
                  to="/my-appointments"
                  className="font-medium text-zinc-700 transition hover:text-brand-primary"
                >
                  My appointments
                </NavLink>
              </nav>
              <div className="rounded-2xl border border-emerald-100/90 bg-white/80 p-5 shadow-sm lg:col-span-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary">
                  Contact / attribution
                </p>
                <p className="mt-3 text-sm font-semibold text-zinc-900">{siteFooter.developer.name}</p>
                <p className="mt-1 text-sm text-zinc-600">{siteFooter.developer.role}</p>
                <p className="mt-3 flex items-start gap-2 text-sm text-zinc-600">
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-brand-primary"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                  >
                    <path
                      d="M12 21s7-4.35 7-10a7 7 0 1 0-14 0c0 5.65 7 10 7 10Z"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinejoin="round"
                    />
                    <circle cx="12" cy="11" r="2.25" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                  <span>{siteFooter.developer.city}</span>
                </p>
              </div>
            </div>
            <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-emerald-100/90 pt-6 text-center sm:flex-row sm:text-left">
              <p className="text-[11px] text-zinc-500">
                © {new Date().getFullYear()} {clinicBrand.nameShort}. Demo project.
              </p>
              <p className="text-[11px] text-zinc-500">{siteFooter.developer.addressLine}</p>
            </div>
          </div>
        </footer>
      ) : null}
    </div>
  )
}
