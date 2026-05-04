import type { Booking } from '../../types/booking'
import {
  getCustomerSlotTimes,
  isEmergencySlotTime,
  isPastSlot,
  isSlotAvailable,
} from '../../utils/slots'

interface SlotGridProps {
  date: string
  bookings: Booking[]
  adminDisabled: string[]
  selected: string | null
  onSelect: (time: string) => void
  /** When rescheduling, treat this booking as not blocking its current slot */
  excludeBookingId?: string
  /** When true, include extra “emergency” template times in the grid */
  emergencyBooking: boolean
}

export function SlotGrid({
  date,
  bookings,
  adminDisabled,
  selected,
  onSelect,
  excludeBookingId,
  emergencyBooking,
}: SlotGridProps) {
  const slots = getCustomerSlotTimes(date, emergencyBooking)

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
      {slots.map((time) => {
        const booked = !isSlotAvailable(
          date,
          time,
          bookings,
          excludeBookingId,
        )
        const closedByAdmin = adminDisabled.includes(time)
        const past = isPastSlot(date, time)
        const disabled = booked || closedByAdmin || past
        const isEmergency = isEmergencySlotTime(time)
        const label = booked
          ? 'Unavailable (booked)'
          : closedByAdmin
            ? 'Unavailable (provider)'
            : past
              ? 'Past'
              : null

        return (
          <button
            key={time}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(time)}
            title={label ?? 'Available'}
            className={`relative min-h-[2.875rem] rounded-xl border px-2.5 py-2.5 text-sm font-semibold transition-all duration-150 ${
              selected === time
                ? 'border-brand-primary bg-gradient-to-br from-brand-primary to-brand-primary-dark text-white shadow-lg shadow-brand-primary/25 ring-2 ring-brand-secondary/25'
                : disabled
                  ? 'cursor-not-allowed border-zinc-100 bg-zinc-100/80 text-zinc-400 line-through'
                  : isEmergency
                    ? 'border-brand-secondary/45 bg-brand-surface/95 text-brand-ink shadow-sm hover:border-brand-secondary hover:bg-emerald-100/80'
                    : 'border-emerald-300/45 bg-green-100/70 text-zinc-800 shadow-sm hover:border-teal-400/50 hover:bg-emerald-100/90 hover:shadow-md'
            }`}
          >
            {isEmergency ? (
              <span className="absolute right-1.5 top-1.5 rounded bg-brand-secondary px-1 py-0.5 text-[8px] font-bold uppercase tracking-wide text-white">
                ER
              </span>
            ) : null}
            <span className="font-mono">{time}</span>
          </button>
        )
      })}
    </div>
  )
}
