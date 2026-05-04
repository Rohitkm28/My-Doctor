import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

const STORAGE_KEY = 'sbs_admin_session'

interface AuthState {
  isAdmin: boolean
}

function loadAdmin(): boolean {
  return localStorage.getItem(STORAGE_KEY) === '1'
}

const initialState: AuthState = {
  isAdmin: loadAdmin(),
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginAdmin(state, action: PayloadAction<{ password: string }>) {
      if (action.payload.password === 'admin') {
        state.isAdmin = true
        localStorage.setItem(STORAGE_KEY, '1')
      }
    },
    logoutAdmin(state) {
      state.isAdmin = false
      localStorage.removeItem(STORAGE_KEY)
    },
  },
})

export const { loginAdmin, logoutAdmin } = authSlice.actions

export default authSlice.reducer
