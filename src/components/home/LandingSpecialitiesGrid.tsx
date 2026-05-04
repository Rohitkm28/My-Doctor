import { useNavigate } from 'react-router-dom'
import { marketingSpecialities } from '../../constants/marketingContent'

type Accent = (typeof marketingSpecialities)[number]['accent']

const accentIconShell: Record<Accent, string> = {
  teal: 'bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 shadow-lg shadow-teal-500/30',
  blue: 'bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 shadow-lg shadow-blue-500/25',
  violet: 'bg-gradient-to-br from-violet-400 via-purple-500 to-fuchsia-600 shadow-lg shadow-violet-500/25',
  amber: 'bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 shadow-lg shadow-amber-500/25',
  rose: 'bg-gradient-to-br from-rose-400 via-pink-500 to-rose-600 shadow-lg shadow-rose-500/25',
  cyan: 'bg-gradient-to-br from-cyan-400 via-teal-500 to-emerald-600 shadow-lg shadow-cyan-500/25',
}

const accentGlow: Record<Accent, string> = {
  teal: 'from-brand-primary/0 via-brand-primary/8 to-brand-primary/0',
  blue: 'from-sky-500/0 via-sky-400/10 to-sky-500/0',
  violet: 'from-violet-500/0 via-violet-400/10 to-violet-500/0',
  amber: 'from-amber-500/0 via-amber-400/10 to-amber-500/0',
  rose: 'from-rose-500/0 via-rose-400/10 to-rose-500/0',
  cyan: 'from-cyan-500/0 via-cyan-400/10 to-cyan-500/0',
}

function initials(title: string) {
  const parts = title.split(/[\s&,]+/).filter(Boolean)
  const a = parts[0]?.charAt(0) ?? ''
  const b = parts[1]?.charAt(0) ?? parts[0]?.charAt(1) ?? ''
  return `${a}${b}`.toUpperCase() || '?'
}

function IconArrow({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M5 12h14m-5-6 6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function LandingSpecialitiesGrid() {
  const navigate = useNavigate()

  return (
    <section
      id="specialities"
      className="relative scroll-mt-24 overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-white via-slate-50/80 to-brand-surface py-16 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(ellipse 55% 45% at 85% 0%, rgba(0, 191, 165, 0.09), transparent 50%), radial-gradient(ellipse 50% 40% at 10% 100%, rgba(45, 212, 191, 0.07), transparent 50%)',
        }}
      />

      <div className="ui-container relative">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-primary">Departments</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl lg:text-[2.35rem] lg:leading-tight">
            Specialities you can explore
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-slate-600 sm:text-[17px]">
            Browse common care lanes — each card opens the demo booking flow so you can feel a real multi-specialty
            experience.
          </p>
        </header>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-6 xl:gap-7">
          {marketingSpecialities.map((s) => (
            <button
              key={s.title}
              type="button"
              onClick={() => void navigate('/book')}
              className="group relative flex h-full flex-col rounded-3xl border border-slate-200/90 bg-white/90 p-5 text-left shadow-[0_10px_40px_-18px_rgba(15,23,42,0.14)] ring-1 ring-white/60 backdrop-blur-sm transition duration-300 ease-out hover:-translate-y-1 hover:border-brand-primary/30 hover:shadow-[0_24px_50px_-20px_rgba(10,35,81,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/45 focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:p-6"
            >
              <div
                className={`pointer-events-none absolute inset-x-4 -top-px h-px rounded-full bg-gradient-to-r opacity-0 transition duration-300 group-hover:opacity-100 ${accentGlow[s.accent]}`}
                aria-hidden
              />

              <div className="flex flex-1 flex-col gap-4">
                <div className="flex items-start gap-4">
                  <div
                    className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-[13px] font-bold tracking-tight text-white ${accentIconShell[s.accent]}`}
                    aria-hidden
                  >
                    {initials(s.title)}
                  </div>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <h3 className="text-lg font-bold leading-snug text-brand-navy transition-colors duration-200 group-hover:text-brand-primary">
                      {s.title}
                    </h3>
                  </div>
                </div>

                <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600 sm:text-[15px] sm:leading-relaxed">
                  {s.blurb}
                </p>

                <div className="mt-1 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-brand-primary/90">
                    Book visit
                  </span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200/90 bg-slate-50 text-brand-navy transition duration-200 group-hover:border-brand-primary/25 group-hover:bg-brand-surface group-hover:text-brand-primary">
                    <IconArrow className="h-4 w-4 -translate-x-px" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-2xl text-center text-xs leading-relaxed text-slate-500 sm:mt-12 sm:text-sm">
          Demo data only — specialties and copy are illustrative. Availability and clinicians in the booking flow are
          sample content.
        </p>
      </div>
    </section>
  )
}
