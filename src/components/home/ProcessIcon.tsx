/** Simple line icons for the process strip (teal / logo-aligned). */
export function ProcessIcon({ name }: { name: string }) {
  const common = 'h-10 w-10 text-brand-primary'
  switch (name) {
    case 'stethoscope':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M6 4v5a4 4 0 008 0V4M10 4h4M8 20h8M12 17v3"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="6" cy="11" r="2" stroke="currentColor" strokeWidth="1.7" />
          <circle cx="18" cy="11" r="2" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      )
    case 'clipboard':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M9 4h6l1 2h3v16H5V6h3l1-2z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M9 11h6M9 15h4"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'plan':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M4 19h16M4 5h16v10H4V5z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M8 9h8M8 12h5"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'heart':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M12 21s-7-4.35-9-9c-1.5-3.5 0-7 4-7 2.5 0 4.5 2 5 3 .5-1 2.5-3 5-3 4 0 5.5 3.5 4 7-2 4.65-9 9-9 9z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'check':
      return (
        <svg className={common} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 13l4 4L19 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    default:
      return null
  }
}
