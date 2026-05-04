import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  startOfMonth,
  startOfWeek,
} from 'date-fns'
import { useMemo, useState } from 'react'

interface DateCalendarProps {
  value: string | null
  onChange: (isoDate: string) => void
  /** Earliest selectable calendar day */
  minDate?: Date
  /** When `full`, width follows the parent (e.g. beside a slot grid). Default caps at `md`. */
  maxWidth?: 'md' | 'full'
}

export function DateCalendar({ value, onChange, minDate, maxWidth = 'md' }: DateCalendarProps) {
  const selected = value ? new Date(value + 'T12:00:00') : null
  const [visibleMonth, setVisibleMonth] = useState(() => selected ?? new Date())

  const { days, monthLabel } = useMemo(() => {
    const start = startOfWeek(startOfMonth(visibleMonth), { weekStartsOn: 1 })
    const end = endOfWeek(endOfMonth(visibleMonth), { weekStartsOn: 1 })
    const days = eachDayOfInterval({ start, end })
    return {
      days,
      monthLabel: format(visibleMonth, 'MMMM yyyy'),
    }
  }, [visibleMonth])

  const todayStart = useMemo(() => {
    const t = new Date()
    t.setHours(0, 0, 0, 0)
    return t
  }, [])

  const floor = minDate ?? todayStart

  const widthClass = maxWidth === 'full' ? 'max-w-none' : 'max-w-md'

  return (
    <div
      className={`w-full ${widthClass} rounded-xl border border-brand-primary/20 bg-gradient-to-b from-white via-brand-surface/40 to-brand-surface/70 p-4 shadow-sm ring-1 ring-brand-primary/10 sm:p-5`}
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-brand-navy shadow-sm transition hover:border-brand-primary/35 hover:bg-brand-surface"
          onClick={() => setVisibleMonth((d) => addMonths(d, -1))}
          aria-label="Previous month"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M14.5 6.5 9 12l5.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="min-w-0 truncate text-center text-sm font-bold tracking-tight text-brand-navy">
          {monthLabel}
        </span>
        <button
          type="button"
          className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200/90 bg-white text-brand-navy shadow-sm transition hover:border-brand-primary/35 hover:bg-brand-surface"
          onClick={() => setVisibleMonth((d) => addMonths(d, 1))}
          aria-label="Next month"
        >
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path d="M9.5 6.5 15 12l-5.5 5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
      <div className="mb-2 grid grid-cols-7 gap-1 text-center text-[11px] font-bold uppercase tracking-wider text-slate-400">
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
          <span key={d}>{d}</span>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1">
        {days.map((day) => {
          const iso = format(day, 'yyyy-MM-dd')
          const inMonth = isSameMonth(day, visibleMonth)
          const isSelected = selected ? isSameDay(day, selected) : false
          const isDisabled = day < floor
          return (
            <button
              key={iso}
              type="button"
              disabled={isDisabled}
              onClick={() => onChange(iso)}
              className={`aspect-square rounded-lg text-sm font-semibold transition-all duration-150 ${
                !inMonth ? 'text-slate-300' : 'text-brand-navy'
              } ${
                isSelected
                  ? 'bg-gradient-to-br from-brand-primary to-brand-primary-dark text-white shadow-md shadow-brand-primary/25 ring-2 ring-brand-secondary/30'
                  : isDisabled
                    ? 'cursor-not-allowed opacity-35'
                    : 'hover:bg-brand-surface hover:shadow-sm'
              }`}
            >
              {format(day, 'd')}
            </button>
          )
        })}
      </div>
    </div>
  )
}
