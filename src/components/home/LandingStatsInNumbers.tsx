import { marketingStatsNumbers } from '../../constants/marketingContent'

function StatGlyph({ tone }: { tone: string }) {
  return (
    <div
      className={`relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${tone} shadow-lg ring-2 ring-white/40`}
      aria-hidden
    >
      <svg className="h-7 w-7 text-white/95" viewBox="0 0 24 24" fill="none">
        <path
          d="M7 17V9m5 8V5m5 12v-6"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-brand-primary/8 to-transparent" />
    </div>
  )
}

export function LandingStatsInNumbers() {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 bg-white py-16 sm:py-20 lg:py-24">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/25 to-transparent"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(ellipse 50% 40% at 50% -10%, rgba(0, 191, 165, 0.06), transparent 60%)',
        }}
      />

      <div className="ui-container relative">
        <header className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-primary">Scale snapshot</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            MyDoctor in numbers
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-sm leading-relaxed text-slate-600 sm:text-base">
            Illustrative metrics for layout and storytelling — the live demo uses a small sample dataset only.
          </p>
        </header>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-14 lg:grid-cols-3 lg:gap-6">
          {marketingStatsNumbers.map((s) => (
            <div
              key={s.label}
              className="group relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/90 p-6 shadow-[0_12px_40px_-24px_rgba(15,23,42,0.14)] ring-1 ring-white/80 transition duration-300 hover:-translate-y-0.5 hover:border-brand-primary/20 hover:shadow-[0_20px_48px_-24px_rgba(10,35,81,0.15)] sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Indicator</p>
                <p className="mt-1 font-mono text-3xl font-bold tracking-tight text-brand-navy tabular-nums sm:text-[2rem] sm:leading-none">
                  {s.value}
                </p>
                <p className="mt-2 text-sm font-medium leading-snug text-slate-600">{s.label}</p>
              </div>
              <StatGlyph tone={s.tone} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
