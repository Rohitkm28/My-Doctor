import type { LandingHeroHighlight } from '../../constants/landingContent'

function IconFor({ name }: { name: LandingHeroHighlight['icon'] }) {
  const common = 'h-6 w-6 shrink-0 text-brand-primary'
  if (name === 'clock') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="8.25" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M12 8.25V12l3 2.25"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
  if (name === 'clipboard') {
    return (
      <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d="M9 4.5h6l1 2h3.5v13a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-13H8l1-2Z"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        <path d="M9 12h6M9 15.5h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      </svg>
    )
  }
  return (
    <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21a8.25 8.25 0 0 0 6.47-13.12L12 12l-6.47-4.12A8.25 8.25 0 0 0 12 21Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function HeroHighlights({
  items,
}: {
  items: readonly LandingHeroHighlight[]
}) {
  return (
    <div className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-3 lg:mx-0 lg:max-w-none">
      {items.map((item, i) => (
        <div
          key={item.title}
          className="hero-motion group relative overflow-hidden rounded-2xl border border-brand-primary/15 bg-gradient-to-b from-white/95 to-brand-surface/50 p-4 shadow-sm animate-hero-fade-up"
          style={{ animationDelay: `${120 + i * 90}ms` }}
        >
          <div
            className="hero-motion pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-secondary/55 to-transparent opacity-0 transition duration-500 group-hover:opacity-100"
            aria-hidden
          />
          <div className="hero-motion flex h-11 w-11 items-center justify-center rounded-xl bg-brand-surface/90 ring-1 ring-brand-primary/20 motion-reduce:animate-none animate-hero-float-y">
            <IconFor name={item.icon} />
          </div>
          <p className="mt-3 text-sm font-bold text-brand-ink">{item.title}</p>
          <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{item.desc}</p>
        </div>
      ))}
    </div>
  )
}
