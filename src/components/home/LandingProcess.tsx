import { Link } from 'react-router-dom'
import {
  landingProcess,
  landingContact,
  landingServices,
} from '../../constants/landingContent'
import { ProcessIcon } from './ProcessIcon'

export function LandingProcess() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto w-full max-w-none px-4 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
            Process — step by step
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            From search to follow-up, MyDoctor keeps the journey clear — demo flow only.
          </p>
        </div>

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {landingProcess.map((p) => (
            <div
              key={p.step}
              className="rounded-3xl border border-brand-primary/15 bg-brand-surface/50 p-6 text-center shadow-sm"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-inner">
                <ProcessIcon name={p.icon} />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-wide text-brand-primary">
                {p.step}. {p.title}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                {p.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <h2 className="text-center text-2xl font-bold tracking-tight text-brand-ink">
            Popular care lanes
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-zinc-600">
            Examples of how patients discover providers on the platform — not exhaustive.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {landingServices.map((svc) => (
              <div
                key={svc.title}
                className="rounded-3xl bg-gradient-to-b from-brand-primary to-emerald-600 p-8 pt-10 text-center shadow-xl shadow-brand-primary/20 ring-1 ring-white/30"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/25 bg-white/10 text-white">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    aria-hidden
                  >
                    <path
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v12M8 10h8M8 14h5"
                    />
                  </svg>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{svc.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85">
                  {svc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          id="schedule-cta"
          className="mx-auto mt-20 max-w-2xl scroll-mt-28 text-center"
        >
          <h2 className="text-2xl font-bold tracking-tight text-brand-ink">
            Schedule your appointment
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Prefer to talk first? Call our front desk — or continue online to
            pick a slot.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <a
              href={`tel:${landingContact.phoneTel}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-primary px-8 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-brand-primary-dark"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
              </svg>
              Call now — {landingContact.phoneDisplay}
            </a>
            <Link
              to="/book"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-secondary px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-cyan-600/15 transition hover:opacity-95"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
                <rect
                  x="4"
                  y="5"
                  width="16"
                  height="15"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="1.7"
                />
                <path
                  d="M8 3v4M16 3v4M4 11h16"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
              Book now
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
