/** User-facing copy for invalid Indian mobile input */
export const INDIAN_MOBILE_HINT =
  'Use a valid 10-digit Indian mobile starting with 6–9. You may prefix +91 or 0.'

/**
 * Returns exactly 10 digits for a valid Indian mobile, or `null`.
 * Accepts optional country code 91 and a single leading 0.
 */
export function normalizeIndianMobile(
  input: string | null | undefined,
): string | null {
  if (input == null || typeof input !== 'string') return null
  const digits = input.replace(/\D/g, '')
  if (digits.length === 0) return null

  let d = digits
  if (d.length === 12 && d.startsWith('91')) {
    d = d.slice(2)
  } else if (d.length === 11 && d.startsWith('0')) {
    d = d.slice(1)
  }

  if (d.length !== 10) return null
  if (!/^[6-9]\d{9}$/.test(d)) return null
  return d
}

export function isValidIndianMobile(input: string | null | undefined): boolean {
  return normalizeIndianMobile(input) !== null
}
