import type { BookingStatus } from '../types/booking'

const styles: Record<BookingStatus, string> = {
  confirmed: 'bg-brand-surface text-brand-ink ring-brand-primary/25',
  cancelled: 'bg-slate-100 text-slate-600 ring-slate-200/80',
}

export function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ring-1 ring-inset ${styles[status]}`}
    >
      {status === 'confirmed' ? 'Confirmed' : 'Cancelled'}
    </span>
  )
}
