import { useState } from 'react'
import { Link } from 'react-router-dom'
import { marketingTestimonials } from '../../constants/marketingContent'

function Stars({ className }: { className?: string }) {
  return (
    <span className={`text-amber-400 tracking-[0.12em] ${className ?? ''}`} aria-hidden>
      ★★★★★
    </span>
  )
}

function IconQuote({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 28" fill="currentColor" aria-hidden>
      <path
        opacity="0.12"
        d="M0 28V12.5C0 5.6 5.1.5 12 .5h6c1.7 0 3 1.3 3 3v2c0 1.7-1.3 3-3 3h-4.5c-2.5 0-4.5 2-4.5 4.5V28H0Zm22 0V12.5C22 5.6 27.1.5 34 .5h6c1.7 0 3 1.3 3 3v2c0 1.7-1.3 3-3 3h-4.5c-2.5 0-4.5 2-4.5 4.5V28H22Z"
      />
    </svg>
  )
}

export function LandingTestimonials() {
  const [page, setPage] = useState(0)
  const perPage = 3
  const totalPages = Math.ceil(marketingTestimonials.length / perPage)
  const slice = marketingTestimonials.slice(page * perPage, page * perPage + perPage)

  return (
    <section
      id="reviews"
      className="relative scroll-mt-24 overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-brand-surface via-white/60 to-brand-surface py-16 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(ellipse 55% 50% at 15% 20%, rgba(0, 191, 165, 0.1), transparent 50%), radial-gradient(ellipse 50% 45% at 90% 80%, rgba(45, 212, 191, 0.08), transparent 50%)',
        }}
      />

      <div className="ui-container relative">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-primary">Social proof</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            What patients say
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base">
            Demo quotes for layout — not from real patients or verified reviews.
          </p>
        </header>

        <div className="mt-12 grid gap-6 md:mt-14 md:grid-cols-3 md:gap-6 lg:gap-7">
          {slice.map((t) => (
            <article
              key={t.name}
              className="relative flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_14px_44px_-24px_rgba(15,23,42,0.16)] ring-1 ring-white/80 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-brand-primary/25 hover:shadow-[0_22px_50px_-24px_rgba(10,35,81,0.18)]"
            >
              <IconQuote className="absolute right-4 top-4 h-8 w-10 text-brand-primary" />

              <div className="flex items-center gap-4">
                <div className="relative shrink-0">
                  <div className="absolute -inset-0.5 rounded-full bg-gradient-to-br from-brand-primary to-brand-secondary opacity-80 blur-[2px]" />
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-slate-100 to-slate-200 text-sm font-bold text-brand-navy ring-2 ring-white">
                    {t.initials}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-bold text-brand-navy">
                    {t.name}
                    <span className="ml-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full bg-emerald-500/15 text-xs text-emerald-700 ring-1 ring-emerald-500/25" title="Demo profile" aria-label="Demo profile">
                      ✓
                    </span>
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <Stars className="text-xs sm:text-sm" />
                    <span className="text-xs font-semibold text-slate-500">5.0</span>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-[11px] font-bold uppercase tracking-wide text-brand-primary/90">Recommends</p>

              <blockquote className="mt-2 flex-1 border-l-2 border-brand-primary/25 pl-4 text-sm leading-relaxed text-slate-700 sm:text-[15px] sm:leading-relaxed">
                <p className="text-pretty">&ldquo;{t.quote}&rdquo;</p>
              </blockquote>

              <p className="mt-6 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
                <span className="inline-flex h-1.5 w-1.5 rounded-full bg-brand-primary/70" aria-hidden />
                {t.city}
              </p>
            </article>
          ))}
        </div>

        {totalPages > 1 ? (
          <nav className="mt-10 flex justify-center gap-2" aria-label="Testimonial pages">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show testimonial page ${i + 1}`}
                aria-current={page === i ? 'true' : undefined}
                onClick={() => setPage(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  page === i ? 'w-10 bg-brand-primary shadow-sm shadow-teal-900/15' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </nav>
        ) : null}

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:mt-12 sm:flex-row sm:gap-4">
          <Link
            to="/book"
            className="inline-flex min-w-[11rem] items-center justify-center rounded-full border-2 border-brand-navy/15 bg-white px-7 py-3 text-sm font-bold text-brand-navy shadow-sm transition hover:border-brand-primary/35 hover:bg-brand-surface/50 hover:text-brand-primary"
          >
            View all reviews
          </Link>
          <Link
            to="/book"
            className="inline-flex min-w-[11rem] items-center justify-center rounded-full bg-brand-orange px-7 py-3 text-sm font-bold text-white shadow-lg shadow-teal-900/20 transition hover:bg-brand-orange-dark hover:shadow-xl"
          >
            Write a review
          </Link>
        </div>
      </div>
    </section>
  )
}
