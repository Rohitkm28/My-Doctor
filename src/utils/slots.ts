import { isBefore, parse } from 'date-fns'
import type { Booking } from '../types/booking'

/** Half-hour slots from 09:00 through 17:30 (last slot before 18:00). */
export function generateSlots(): string[] {
  const slots: string[] = []
  for (let i = 9; i < 18; i++) {
    const h = String(i).padStart(2, '0')
    slots.push(`${h}:00`, `${h}:30`)
  }
  return slots
}

/** Extra urgent-care style windows (demo). Shown only when `emergencyBooking` is on. */
export const EMERGENCY_TEMPLATE_SLOTS = ['08:15', '12:45', '16:15'] as const

function sortTimes(times: string[]): string[] {
  return [...new Set(times)].sort((a, b) => {
    const [ah, am] = a.split(':').map(Number)
    const [bh, bm] = b.split(':').map(Number)
    return ah * 60 + am - (bh * 60 + bm)
  })
}

/** All slot labels the clinic can configure (regular + emergency template). */
export function getAdminSlotTimes(): string[] {
  return sortTimes([...generateSlots(), ...EMERGENCY_TEMPLATE_SLOTS])
}

/** Slots shown to patients for a given day. */
export function getCustomerSlotTimes(
  _date: string,
  emergencyBooking: boolean,
): string[] {
  const base = generateSlots()
  if (!emergencyBooking) return base
  return sortTimes([...base, ...EMERGENCY_TEMPLATE_SLOTS])
}

export function isSlotAvailable(
  date: string,
  time: string,
  bookings: Booking[],
  excludeBookingId?: string,
): boolean {
  return !bookings.some(
    (b) =>
      b.date === date &&
      b.time === time &&
      b.status === 'confirmed' &&
      b.id !== excludeBookingId,
  )
}

export function isPastSlot(date: string, time: string): boolean {
  const slotDate = parse(`${date} ${time}`, 'yyyy-MM-dd HH:mm', new Date())
  return isBefore(slotDate, new Date())
}

export function isEmergencySlotTime(time: string): boolean {
  return (EMERGENCY_TEMPLATE_SLOTS as readonly string[]).includes(time)
}
