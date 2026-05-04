import type { Booking } from '../types/booking'
import { apiClient } from './client'

export async function fetchBookingsByDate(date: string): Promise<Booking[]> {
  const { data } = await apiClient.get<Booking[]>('/bookings', {
    params: { date },
  })
  return data
}

export async function fetchAllBookings(): Promise<Booking[]> {
  const { data } = await apiClient.get<Booking[]>('/bookings')
  return data
}

export interface CreateBookingInput {
  date: string
  time: string
  name: string
  phone: string
  serviceType: string
  doctorId?: string
  doctorName?: string
  isEmergency?: boolean
}

export async function createBooking(
  input: CreateBookingInput,
): Promise<Booking> {
  const { data } = await apiClient.post<Booking>('/bookings', input)
  return data
}

export async function cancelBooking(bookingId: string): Promise<Booking> {
  const { data } = await apiClient.post<Booking>(
    `/bookings/${bookingId}/cancel`,
  )
  return data
}

export async function rescheduleBooking(
  bookingId: string,
  date: string,
  time: string,
): Promise<Booking> {
  const { data } = await apiClient.post<Booking>(
    `/bookings/${bookingId}/reschedule`,
    { date, time },
  )
  return data
}
