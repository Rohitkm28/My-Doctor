export type BookingStatus = 'confirmed' | 'cancelled'

export interface Booking {
  id: string
  date: string
  time: string
  name: string
  phone: string
  serviceType: string
  status: BookingStatus
  createdAt: string
  /** Demo: selected physician */
  doctorId?: string
  doctorName?: string
  /** Demo: booked via emergency / urgent slot lane */
  isEmergency?: boolean
}

export interface SlotSelection {
  date: string
  time: string
}
