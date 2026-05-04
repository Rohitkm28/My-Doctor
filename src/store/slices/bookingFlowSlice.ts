import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { DoctorCategoryId } from '../../constants/doctors'
import { normalizeIndianMobile } from '../../utils/phoneValidation'

export type BookingStep = 'date' | 'slot' | 'form' | 'confirm'

export interface BookingFormDraft {
  name: string
  phone: string
  serviceType: string
}

const initialForm: BookingFormDraft = {
  name: '',
  phone: '',
  serviceType: '',
}

interface BookingFlowState {
  step: BookingStep
  selectedDate: string | null
  selectedSlot: string | null
  form: BookingFormDraft
  /** Demo: chosen physician (required before date step in UI) */
  selectedDoctorId: string | null
  searchCity: string
  categoryFilter: DoctorCategoryId | 'all'
  nearMeOnly: boolean
  patientLat: number | null
  patientLng: number | null
  emergencyBooking: boolean
}

const initialState: BookingFlowState = {
  step: 'date',
  selectedDate: null,
  selectedSlot: null,
  form: initialForm,
  selectedDoctorId: null,
  searchCity: 'Noida, UP',
  categoryFilter: 'all',
  nearMeOnly: false,
  patientLat: null,
  patientLng: null,
  emergencyBooking: false,
}

const bookingFlowSlice = createSlice({
  name: 'bookingFlow',
  initialState,
  reducers: {
    setStep(state, action: PayloadAction<BookingStep>) {
      state.step = action.payload
    },
    setSelectedDate(state, action: PayloadAction<string | null>) {
      state.selectedDate = action.payload
      state.selectedSlot = null
      if (action.payload) state.step = 'slot'
    },
    setSelectedSlot(state, action: PayloadAction<string | null>) {
      state.selectedSlot = action.payload
      if (action.payload) state.step = 'form'
    },
    updateForm(state, action: PayloadAction<Partial<BookingFormDraft>>) {
      state.form = { ...state.form, ...action.payload }
    },
    goToConfirm(state) {
      const digits = normalizeIndianMobile(state.form.phone)
      if (digits) {
        state.form.phone = digits
      }
      state.step = 'confirm'
    },
    setSelectedDoctorId(state, action: PayloadAction<string | null>) {
      state.selectedDoctorId = action.payload
    },
    setDoctorContext(
      state,
      action: PayloadAction<{
        searchCity?: string
        categoryFilter?: DoctorCategoryId | 'all'
        nearMeOnly?: boolean
        patientLat?: number | null
        patientLng?: number | null
        emergencyBooking?: boolean
      }>,
    ) {
      const p = action.payload
      if (p.searchCity !== undefined) state.searchCity = p.searchCity
      if (p.categoryFilter !== undefined) state.categoryFilter = p.categoryFilter
      if (p.nearMeOnly !== undefined) state.nearMeOnly = p.nearMeOnly
      if (p.patientLat !== undefined) state.patientLat = p.patientLat
      if (p.patientLng !== undefined) state.patientLng = p.patientLng
      if (p.emergencyBooking !== undefined) state.emergencyBooking = p.emergencyBooking
    },
    resetFlow() {
      return initialState
    },
  },
})

export const {
  setStep,
  setSelectedDate,
  setSelectedSlot,
  updateForm,
  goToConfirm,
  resetFlow,
  setSelectedDoctorId,
  setDoctorContext,
} = bookingFlowSlice.actions

export default bookingFlowSlice.reducer
