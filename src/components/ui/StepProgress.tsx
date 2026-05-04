import { Fragment } from 'react'

interface StepItem {
  id: string
  label: string
}

interface StepProgressProps {
  steps: readonly StepItem[]
  /** Zero-based index of the active step */
  currentIndex: number
}

/** Connected step indicator for multi-step flows. */
export function StepProgress({ steps, currentIndex }: StepProgressProps) {
  const last = steps.length - 1

  return (
    <nav aria-label="Booking steps" className="w-full select-none">
      <ol className="flex w-full items-center">
        {steps.map((s, i) => (
          <Fragment key={s.id}>
            <li className="flex w-14 shrink-0 flex-col items-center sm:w-16">
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-full border-2 text-xs font-bold shadow-sm transition-all duration-200 ${
                  i < currentIndex
                    ? 'border-brand-primary bg-brand-primary text-white'
                    : i === currentIndex
                      ? 'scale-105 border-brand-primary bg-white text-brand-primary shadow-md shadow-brand-primary/15 ring-4 ring-brand-secondary/20'
                      : 'border-zinc-200 bg-white text-zinc-400'
                }`}
              >
                {i < currentIndex ? (
                  <span aria-hidden className="text-[13px] leading-none">
                    ✓
                  </span>
                ) : (
                  i + 1
                )}
              </span>
              <span
                className={`mt-2.5 hidden max-w-[4.5rem] text-center text-[10px] font-bold uppercase leading-tight tracking-wider text-balance sm:block ${
                  i === currentIndex ? 'text-brand-primary' : 'text-zinc-500'
                }`}
              >
                {s.label}
              </span>
            </li>
            {i < last ? (
              <li
                className="flex min-h-[2.25rem] min-w-0 flex-1 items-center px-0.5 sm:px-1"
                aria-hidden
              >
                <div className="relative h-1 w-full rounded-full bg-emerald-100">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-brand-primary to-brand-secondary transition-[width] duration-300 ease-out"
                    style={{
                      width:
                        currentIndex > i
                          ? '100%'
                          : currentIndex === i
                            ? '50%'
                            : '0%',
                    }}
                  />
                </div>
              </li>
            ) : null}
          </Fragment>
        ))}
      </ol>
      <p className="mt-3 text-center text-xs font-medium text-zinc-500 sm:hidden">
        Step {currentIndex + 1} of {steps.length}:{' '}
        <span className="text-zinc-800">{steps[currentIndex]?.label}</span>
      </p>
    </nav>
  )
}
