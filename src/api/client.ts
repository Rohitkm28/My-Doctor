import axios from 'axios'
import { bookingMemoryAdapter } from './bookingMemory'

export const apiClient = axios.create({
  baseURL: '/api',
  adapter: bookingMemoryAdapter,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10_000,
})
