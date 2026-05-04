import type {
  AxiosPromise,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios'
import type { Booking, BookingStatus } from '../types/booking'
import { isValidIndianMobile, normalizeIndianMobile } from '../utils/phoneValidation'
import { isSlotAvailable } from '../utils/slots'

const STORAGE_KEY = 'sbs_bookings'

function delay(ms = 280) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function readBookings(): Booking[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as Booking[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeBookings(bookings: Booking[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings))
}

function id() {
  return crypto.randomUUID()
}

/** Axios applies transformRequest before adapters — body is often a JSON string. */
function requestBodyAsRecord(data: unknown): Record<string, unknown> | null {
  if (data == null || data === '') return null
  if (typeof data === 'string') {
    const t = data.trim()
    if (!t) return null
    try {
      const parsed: unknown = JSON.parse(t)
      if (parsed !== null && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as Record<string, unknown>
      }
      return null
    } catch {
      return null
    }
  }
  if (typeof data === 'object' && !Array.isArray(data)) {
    return data as Record<string, unknown>
  }
  return null
}

function ok<T>(
  config: InternalAxiosRequestConfig,
  data: T,
  status = 200,
): AxiosPromise<T> {
  const response: AxiosResponse<T> = {
    data,
    status,
    statusText: 'OK',
    headers: {},
    config,
  }
  return Promise.resolve(response)
}

function err(
  config: InternalAxiosRequestConfig,
  message: string,
  status = 400,
): AxiosPromise<never> {
  const error = Object.assign(new Error(message), {
    config,
    response: {
      data: { message },
      status,
      statusText: 'Bad Request',
      headers: {},
      config,
    },
    isAxiosError: true,
  })
  return Promise.reject(error)
}

/** Axios adapter: same-domain `/api/bookings` backed by localStorage. */
export function bookingMemoryAdapter(
  config: InternalAxiosRequestConfig,
): AxiosPromise {
  const method = (config.method ?? 'get').toUpperCase()
  const path = (config.url ?? '').replace(/\/$/, '') || '/'

  if (method === 'GET' && path === '/bookings') {
    const date = (config.params as { date?: string } | undefined)?.date
    return delay().then(() => {
      const all = readBookings()
      if (date) {
        const filtered = all.filter((b) => b.date === date)
        return ok(config, filtered)
      }
      const sorted = [...all].sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      return ok(config, sorted)
    })
  }

  if (method === 'POST' && path === '/bookings') {
    return delay().then(() => {
      const raw = requestBodyAsRecord(config.data)
      if (!raw) {
        return err(config, 'Invalid request body.', 400)
      }
      const body = raw as {
        date: string
        time: string
        name: string
        phone: unknown
        serviceType: string
        doctorId?: string
        doctorName?: string
        isEmergency?: boolean
      }
      const phoneStr =
        body.phone == null ? '' : typeof body.phone === 'string' ? body.phone : String(body.phone)
      if (phoneStr.trim() === '') {
        return err(config, 'Phone number is required.', 422)
      }
      if (!isValidIndianMobile(phoneStr)) {
        return err(
          config,
          'Please enter a valid 10-digit Indian mobile number (6–9 as first digit). +91 or leading 0 is optional.',
          422,
        )
      }
      const normalizedPhone = normalizeIndianMobile(phoneStr)!
      const date = String(body.date ?? '')
      const time = String(body.time ?? '')
      const all = readBookings()
      if (!isSlotAvailable(date, time, all)) {
        return err(
          config,
          'That time was just booked. Please choose another slot.',
          409,
        )
      }
      const booking: Booking = {
        id: id(),
        date,
        time,
        name: String(body.name ?? ''),
        phone: normalizedPhone,
        serviceType: String(body.serviceType ?? ''),
        doctorId: typeof body.doctorId === 'string' ? body.doctorId : undefined,
        doctorName: typeof body.doctorName === 'string' ? body.doctorName : undefined,
        isEmergency: Boolean(body.isEmergency),
        status: 'confirmed',
        createdAt: new Date().toISOString(),
      }
      writeBookings([...all, booking])
      return ok(config, booking, 201)
    })
  }

  if (method === 'POST' && path.endsWith('/cancel')) {
    const bookingId = path.replace('/bookings/', '').replace('/cancel', '')
    return delay().then(() => {
      const all = readBookings()
      const idx = all.findIndex((b) => b.id === bookingId)
      if (idx === -1) return err(config, 'Appointment not found', 404)
      const updated = { ...all[idx], status: 'cancelled' as BookingStatus }
      const next = [...all]
      next[idx] = updated
      writeBookings(next)
      return ok(config, updated)
    })
  }

  if (method === 'POST' && path.endsWith('/reschedule')) {
    const bookingId = path.replace('/bookings/', '').replace('/reschedule', '')
    return delay().then(() => {
      const raw = requestBodyAsRecord(config.data)
      if (!raw) {
        return err(config, 'Invalid request body.', 400)
      }
      const body = raw as { date?: unknown; time?: unknown }
      const date = String(body.date ?? '')
      const time = String(body.time ?? '')
      const all = readBookings()
      const idx = all.findIndex((b) => b.id === bookingId)
      if (idx === -1) return err(config, 'Appointment not found', 404)
      if (!isSlotAvailable(date, time, all, bookingId)) {
        return err(config, 'That appointment time is no longer available.', 409)
      }
      const updated: Booking = {
        ...all[idx],
        date,
        time,
        status: 'confirmed',
      }
      const next = [...all]
      next[idx] = updated
      writeBookings(next)
      return ok(config, updated)
    })
  }

  return err(config, `Unknown request ${method} ${path}`, 404)
}
