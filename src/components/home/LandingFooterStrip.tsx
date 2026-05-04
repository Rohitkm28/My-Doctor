import { NavLink } from 'react-router-dom'
import { clinicBrand } from '../../constants/clinicBrand'
import { siteFooter } from '../../constants/siteFooter'

export function LandingFooterStrip() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-brand-primary/20 bg-gradient-to-b from-brand-surface/95 via-white to-zinc-50/80 py-10">
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-8 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary">
              {clinicBrand.nameShort}
            </p>
            <p className="mt-2 text-lg font-bold tracking-tight text-brand-ink">
              Thanks for visiting
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-600">
              Information on this demo site is for illustration only and does not
              constitute medical advice. For emergencies, contact local emergency
              services.
            </p>
          </div>

          <nav
            className="flex flex-col gap-2 text-sm lg:col-span-3 lg:border-l lg:border-brand-primary/20 lg:pl-8"
            aria-label="Footer"
          >
            <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500">
              Navigate
            </p>
            <NavLink
              to="/book"
              className="font-medium text-zinc-700 transition hover:text-brand-primary"
            >
              Schedule an appointment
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

          <div className="rounded-2xl border border-brand-primary/20 bg-white/70 p-5 shadow-sm backdrop-blur-sm lg:col-span-4">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-primary">
              Developer
            </p>
            <p className="mt-3 text-sm font-semibold text-brand-ink">
              {siteFooter.developer.name}
            </p>
            <p className="mt-1 text-sm text-zinc-600">
              {siteFooter.developer.role}
            </p>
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

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-brand-primary/20 pt-6 text-center sm:flex-row sm:text-left">
          <p className="text-[11px] text-zinc-500">
            © {year} {clinicBrand.nameShort}. All rights reserved.
          </p>
          <p className="text-[11px] text-zinc-600">
            {siteFooter.developer.addressLine}
          </p>
        </div>
      </div>
    </footer>
  )
}
