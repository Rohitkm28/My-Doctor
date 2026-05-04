import { Link } from 'react-router-dom'
import { marketingWhy } from '../../constants/marketingContent'

function IconSpark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3v2.5M12 18.5V21M4.22 4.22l1.77 1.77M17.99 17.99l1.79 1.79M3 12h2.5M18.5 12H21M4.22 19.78l1.77-1.77M17.99 6.01l1.79-1.79"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M12 8.5 13.5 12 12 15.5 10.5 12 12 8.5Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function LandingWhySection() {
  return (
    <section
      id="why"
      className="relative scroll-mt-24 overflow-hidden border-y border-slate-200/80 bg-gradient-to-b from-white via-slate-50/70 to-white py-16 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(ellipse 45% 50% at 0% 30%, rgba(0, 191, 165, 0.07), transparent 55%), radial-gradient(ellipse 40% 45% at 100% 70%, rgba(45, 212, 191, 0.06), transparent 50%)',
        }}
      />

      <div className="ui-container relative grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
        <div className="lg:col-span-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-primary/20 bg-brand-surface/80 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-brand-primary">
            <IconSpark className="h-3.5 w-3.5" />
            Why us
          </div>
          <h2 className="mt-5 text-balance text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl lg:text-[2.4rem] lg:leading-[1.15]">
            {marketingWhy.title}
          </h2>
          <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-slate-600 sm:text-[17px]">
            {marketingWhy.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              to="/book"
              className="inline-flex min-h-[3rem] items-center justify-center rounded-full bg-brand-orange px-8 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-lg shadow-teal-900/20 transition hover:bg-brand-orange-dark hover:shadow-xl hover:shadow-teal-900/25"
            >
              {marketingWhy.cta}
            </Link>
            <Link
              to="/book"
              className="text-sm font-semibold text-brand-navy underline-offset-4 transition hover:text-brand-primary hover:underline"
            >
              Explore scheduling
            </Link>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7 lg:gap-6">
          {marketingWhy.points.map((p) => (
            <div
              key={p.n}
              className="group relative flex flex-col rounded-3xl border border-slate-200/90 bg-white/90 p-5 shadow-[0_10px_36px_-20px_rgba(15,23,42,0.12)] ring-1 ring-white/70 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-brand-primary/25 hover:shadow-[0_20px_44px_-22px_rgba(10,35,81,0.16)] sm:p-6"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-primary to-brand-secondary text-sm font-bold text-white shadow-md shadow-teal-900/20">
                  {p.n}
                </span>
                <span
                  className="rounded-full border border-slate-100 bg-slate-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 transition group-hover:border-brand-primary/15 group-hover:bg-brand-surface/60 group-hover:text-brand-primary"
                  aria-hidden
                >
                  Step
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold leading-snug text-brand-navy transition group-hover:text-brand-primary">
                {p.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 sm:text-[15px] sm:leading-relaxed">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
