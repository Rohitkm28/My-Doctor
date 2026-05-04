import { getAdminSlotTimes, isEmergencySlotTime } from '../../utils/slots'

interface AdminSlotEditorProps {
  date: string
  disabledTimes: string[]
  onToggle: (time: string) => void
  /** Shorter copy when a calendar is shown beside this editor (date not repeated). */
  compact?: boolean
}

/** Toggle which slots are closed for customers on this date (includes emergency template times). */
export function AdminSlotEditor({
  date,
  disabledTimes,
  onToggle,
  compact = false,
}: AdminSlotEditorProps) {
  const slots = getAdminSlotTimes()
  return (
    <div className="min-w-0" role="region" aria-label={compact ? `Slot times for ${date}` : undefined}>
      {compact ? (
        <p className="mb-4 text-sm leading-relaxed text-zinc-600">
          Tap a time to open or close it for online booking on the selected day. Amber tags mark
          urgent-capable slots when patients book as emergency.
        </p>
      ) : (
        <p className="mb-5 max-w-2xl text-sm leading-relaxed text-zinc-600">
          Date{' '}
          <span className="rounded-md bg-zinc-100 px-1.5 py-0.5 font-mono text-xs font-semibold text-zinc-800">
            {date}
          </span>{' '}
          — tap a slot to mark it closed or open for online booking. Amber-tagged slots are extra urgent
          windows when “Emergency / urgent” is enabled for patients.
        </p>
      )}
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
        {slots.map((time) => {
          const closed = disabledTimes.includes(time)
          const isEmergency = isEmergencySlotTime(time)
          return (
            <button
              key={time}
              type="button"
              onClick={() => onToggle(time)}
              className={`rounded-2xl border px-3 py-3.5 text-left text-sm font-semibold shadow-sm transition-all duration-150 hover:shadow-md ${
                closed
                  ? 'border-zinc-300/90 bg-zinc-100/90 text-zinc-600 hover:border-zinc-400'
                  : isEmergency
                    ? 'border-brand-primary/25 bg-brand-surface/90 text-brand-ink hover:border-brand-primary/40'
                    : 'border-zinc-200/90 bg-white text-zinc-800 hover:border-zinc-300'
              }`}
            >
              <span className="flex items-center justify-between gap-2">
                <span className="font-mono text-[15px] tracking-tight">{time}</span>
                {isEmergency ? (
                  <span className="rounded bg-brand-secondary px-1 py-0.5 text-[8px] font-bold uppercase text-white">
                    ER
                  </span>
                ) : null}
              </span>
              <span className="mt-1.5 block text-[11px] font-bold uppercase tracking-wide text-zinc-500">
                {closed ? 'Closed' : 'Open'}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
