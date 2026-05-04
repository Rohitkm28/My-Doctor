import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

const STORAGE_KEY = 'sbs_admin_disabled_slots'

function loadFromStorage(): Record<string, string[]> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return {}
    const parsed = JSON.parse(raw) as Record<string, string[]>
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function persist(state: Record<string, string[]>) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

interface AdminState {
  /** Date (yyyy-MM-dd) → list of HH:mm slots closed by admin */
  disabledSlotsByDate: Record<string, string[]>
}

const initialState: AdminState = {
  disabledSlotsByDate: loadFromStorage(),
}

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    toggleSlotForDate(
      state,
      action: PayloadAction<{ date: string; time: string }>,
    ) {
      const { date, time } = action.payload
      const list = state.disabledSlotsByDate[date] ?? []
      const has = list.includes(time)
      state.disabledSlotsByDate[date] = has
        ? list.filter((t) => t !== time)
        : [...list, time]
      if (state.disabledSlotsByDate[date].length === 0) {
        delete state.disabledSlotsByDate[date]
      }
      persist(state.disabledSlotsByDate)
    },
    hydrateAdminFromStorage(state) {
      state.disabledSlotsByDate = loadFromStorage()
    },
  },
})

export const { toggleSlotForDate, hydrateAdminFromStorage } = adminSlice.actions

export default adminSlice.reducer
