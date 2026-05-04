import { landingStats } from '../../constants/landingContent'

export function LandingStats() {
  return (
    <section className="border-y border-brand-primary/15 bg-gradient-to-r from-brand-surface/90 via-cyan-50/45 to-sky-50/55 py-12">
      <div className="mx-auto grid w-full max-w-none grid-cols-2 gap-8 px-4 sm:px-8 md:grid-cols-4 md:gap-6 lg:px-10">
        {landingStats.map((s) => (
          <div key={s.label} className="text-center">
            <p className="text-2xl font-bold tracking-tight text-brand-ink sm:text-3xl">
              {s.value}
            </p>
            <p className="mt-2 text-xs font-semibold uppercase leading-snug tracking-wide text-brand-primary/90">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}
