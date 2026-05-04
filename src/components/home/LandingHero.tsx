import { marketingHero } from '../../constants/marketingContent'
import { clinicImages } from '../../constants/clinicImages'
import { LandingBookingCard } from './LandingBookingCard'

function IconPhone({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M8.5 3.5h2l1.5 4.5-2 1a12.1 12.1 0 0 0 5.5 5.5l1-2 4.5 1.5v2a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.7 2 2 0 0 1 5 3.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function LandingHero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-white via-brand-surface/80 to-brand-surface pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-28 lg:pt-16">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(ellipse 65% 55% at 85% 5%, rgba(0, 191, 165, 0.14), transparent 52%), radial-gradient(ellipse 50% 45% at 8% 85%, rgba(45, 212, 191, 0.1), transparent 48%), radial-gradient(ellipse 40% 30% at 50% 100%, rgba(10, 35, 81, 0.04), transparent 55%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white/40 to-transparent"
        aria-hidden
      />

      <div className="ui-container relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10 lg:gap-y-14">
        <div className="lg:col-span-5">
          <span className="inline-flex items-center rounded-full border border-brand-primary/25 bg-white/70 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-primary shadow-sm shadow-brand-primary/5 backdrop-blur-sm">
            MyDoctor · Specialty platform (demo)
          </span>

          <h1 className="mt-5 text-balance text-3xl font-bold leading-[1.1] tracking-tight text-brand-navy sm:mt-6 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.08]">
            {marketingHero.headline}
          </h1>
          <p className="mt-4 max-w-xl text-pretty text-base leading-relaxed text-slate-600 sm:mt-5 sm:text-lg sm:leading-relaxed">
            {marketingHero.subline}
          </p>

          <div className="mt-8 grid max-w-md grid-cols-3 gap-2 sm:mt-10 sm:gap-3">
            {marketingHero.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-slate-200/80 bg-white/90 px-2 py-3 text-center shadow-sm shadow-slate-900/5 ring-1 ring-white/80 backdrop-blur-sm sm:rounded-3xl sm:px-3 sm:py-4"
              >
                <p className="text-lg font-bold tabular-nums text-brand-navy sm:text-xl">{s.value}</p>
                <p className="mt-1 text-[9px] font-bold uppercase leading-tight tracking-wide text-slate-500 sm:text-[10px]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <a
            href={marketingHero.callTel}
            className="mt-8 inline-flex w-full max-w-md items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-brand-orange to-brand-orange-dark px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-teal-900/25 transition hover:brightness-[1.03] hover:shadow-xl hover:shadow-teal-900/30 sm:mt-10 sm:w-auto"
          >
            <IconPhone className="h-4 w-4 shrink-0 opacity-95" />
            <span>
              {marketingHero.callLabel}: {marketingHero.callDisplay}
            </span>
          </a>

          <div className="mt-10 rounded-3xl border border-slate-200/80 bg-white/75 p-5 shadow-[0_12px_40px_-28px_rgba(15,23,42,0.15)] ring-1 ring-white/90 backdrop-blur-md sm:mt-12 sm:p-6">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-brand-primary">Why book here</p>
            <ul className="mt-4 space-y-3.5">
              {marketingHero.bullets.map((line) => (
                <li key={line} className="flex gap-3.5 text-sm font-medium leading-snug text-slate-700 sm:text-[15px] sm:leading-snug">
                  <span
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-primary to-brand-secondary text-[11px] font-bold text-white shadow-md shadow-teal-900/15"
                    aria-hidden
                  >
                    ✓
                  </span>
                  <span className="min-w-0 pt-0.5">{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative hidden justify-center lg:col-span-4 lg:flex">
          <div className="hero-motion relative w-full max-w-[17rem] animate-hero-float-y motion-reduce:animate-none">
            <div
              className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-brand-primary/15 via-transparent to-brand-secondary/10 blur-2xl"
              aria-hidden
            />
            <div className="relative rounded-[2rem] bg-gradient-to-b from-white/50 to-transparent p-1 ring-1 ring-white/60">
              <img
                src={clinicImages.doctor}
                alt=""
                className="relative z-10 w-full rounded-[1.65rem] object-cover drop-shadow-2xl"
                width={280}
                height={320}
                loading="eager"
                decoding="async"
              />
            </div>
            <div
              className="absolute -bottom-5 left-1/2 h-10 w-[88%] -translate-x-1/2 rounded-[100%] bg-brand-primary/12 blur-2xl"
              aria-hidden
            />
          </div>
        </div>

        <div className="lg:col-span-3 lg:justify-self-end lg:w-full lg:max-w-md">
          <div className="relative">
            <div
              className="pointer-events-none absolute -inset-3 rounded-[1.75rem] bg-gradient-to-br from-brand-primary/10 to-transparent opacity-90 blur-xl lg:-inset-4"
              aria-hidden
            />
            <div className="relative">
              <LandingBookingCard visual="marketingLight" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
