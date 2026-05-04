import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import { LocaleProvider } from './contexts/LocaleContext'
import { AdminPanel } from './pages/AdminPanel'
import { BookingPage } from './pages/BookingPage'
import { DoctorsPage } from './pages/DoctorsPage'
import { HomePage } from './pages/HomePage'
import { MyBookings } from './pages/MyBookings'

export default function App() {
  return (
    <LocaleProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<HomePage />} />
            <Route path="book" element={<BookingPage />} />
            <Route path="doctors" element={<DoctorsPage />} />
            <Route path="my-appointments" element={<MyBookings />} />
            <Route
              path="my-bookings"
              element={<Navigate to="/my-appointments" replace />}
            />
            <Route path="admin" element={<AdminPanel />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LocaleProvider>
  )
}
