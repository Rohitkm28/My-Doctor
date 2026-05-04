/** Page canvas — mint wash, subtle top glow (booking + my appointments) */
export const bookingPageShell =
  'relative mx-auto min-h-full w-full max-w-screen-2xl bg-gradient-to-b from-emerald-50/90 via-white to-cyan-50/35 px-4 pb-16 pt-6 text-brand-ink antialiased before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-32 before:bg-gradient-to-b before:from-brand-secondary/12 before:to-transparent sm:px-6 sm:pb-20 sm:pt-8 lg:px-10 lg:pb-24'

/**
 * Single card chrome for the booking page (and embedded booking form)
 * so every panel matches: radius, border, shadow, ring, padding.
 */
export const bookingPageCard =
  'rounded-3xl border border-brand-primary/20 bg-white/95 p-5 shadow-lg shadow-brand-primary/[0.08] ring-1 ring-brand-secondary/15 sm:p-6 lg:p-8'

/** Progress step tiles — same chrome, slightly tighter padding for the grid */
export const bookingPageCardCompact =
  'rounded-3xl border border-brand-primary/20 bg-white/95 p-4 shadow-lg shadow-brand-primary/[0.08] ring-1 ring-brand-secondary/15 sm:p-5'

/** Card shell without padding (tables, flush headers) */
export const bookingPageCardFlush =
  'overflow-hidden rounded-3xl border border-brand-primary/20 bg-white/95 shadow-lg shadow-brand-primary/[0.08] ring-1 ring-brand-secondary/15'

export const bookingPageCardActive =
  'border-brand-primary/40 bg-gradient-to-br from-brand-surface/70 via-white to-emerald-50/25 shadow-lg shadow-brand-primary/12 ring-2 ring-brand-secondary/30'

/** Split gradient title halves (Book / Appointment, Current / step, etc.) */
export const bookingTitleWord1 =
  'bg-gradient-to-r from-brand-secondary via-brand-primary to-brand-primary-dark bg-clip-text text-transparent'

export const bookingTitleWord2 =
  'bg-gradient-to-r from-brand-primary via-brand-primary-dark to-brand-ink bg-clip-text text-transparent'

/** Mint icon tile — pairs with `bookingSectionTitleRow` */
export const bookingSectionIconTile =
  'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-surface ring-2 ring-brand-primary/20 sm:h-12 sm:w-12'

/** Bold title row next to the icon tile */
export const bookingSectionTitleRow =
  'flex flex-wrap items-center gap-3 text-lg font-extrabold sm:text-xl'

/** Secondary paragraph under section titles */
export const bookingMuted =
  'text-base font-semibold leading-relaxed text-brand-ink/85 sm:text-lg sm:leading-relaxed'
