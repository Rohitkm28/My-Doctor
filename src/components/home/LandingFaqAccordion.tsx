import { useState } from 'react'
import { marketingFaq } from '../../constants/marketingContent'

function IconChevron({ open, className }: { open: boolean; className?: string }) {
  return (
    <span
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/90 text-brand-primary shadow-sm transition duration-300 ease-out ${open ? 'rotate-180 border-brand-primary/25 bg-brand-surface/50 text-brand-navy' : ''} ${className ?? ''}`}
      aria-hidden
    >
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none">
        <path
          d="m6 9 6 6 6-6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  )
}

export function LandingFaqAccordion() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="relative scroll-mt-24 overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-slate-50/90 via-white to-brand-surface/35 py-16 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.45]"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(ellipse 50% 42% at 50% -5%, rgba(0, 191, 165, 0.09), transparent 55%), radial-gradient(ellipse 40% 35% at 100% 100%, rgba(45, 212, 191, 0.06), transparent 45%)',
        }}
      />

      <div className="ui-container-sm relative">
        <header className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-primary">Help center</p>
          <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight text-brand-navy sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-sm leading-relaxed text-slate-600 sm:text-base">
            Straight answers for this demo — nothing here replaces medical advice or a real care team.
          </p>
        </header>

        <div className="mx-auto mt-12 max-w-3xl space-y-3 sm:mt-14 sm:space-y-4">
          {marketingFaq.map((item, i) => {
            const isOpen = open === i
            return (
              <div
                key={item.q}
                className={`overflow-hidden rounded-2xl border transition duration-300 sm:rounded-3xl ${
                  isOpen
                    ? 'border-brand-primary/25 bg-white shadow-[0_16px_48px_-28px_rgba(10,35,81,0.18)] ring-1 ring-brand-primary/10'
                    : 'border-slate-200/90 bg-white/90 shadow-[0_8px_32px_-24px_rgba(15,23,42,0.1)] ring-1 ring-white/80 hover:border-slate-300/90 hover:shadow-[0_12px_36px_-22px_rgba(15,23,42,0.12)]'
                }`}
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left transition sm:gap-5 sm:px-6 sm:py-5"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${i}`}
                  id={`faq-trigger-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="min-w-0 flex-1 text-[15px] font-bold leading-snug text-brand-navy sm:text-base">
                    {item.q}
                  </span>
                  <IconChevron open={isOpen} />
                </button>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-trigger-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="border-t border-slate-100 px-4 pb-5 pt-1 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-[15px] sm:leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

       
      </div>
    </section>
  )
}
