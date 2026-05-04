import type { ComponentType, SVGProps } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { clinicBrand } from '../../constants/clinicBrand'
import { siteFooter } from '../../constants/siteFooter'

const footerInner =
  'mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12'

const sectionEyebrow =
  'flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-brand-primary sm:text-[11px]'

const linkClass =
  'group flex items-center gap-2.5 rounded-xl py-1.5 pr-1.5 text-left text-sm font-semibold text-brand-navy/90 outline-none transition hover:bg-brand-surface/90 hover:text-brand-primary focus-visible:ring-2 focus-visible:ring-brand-secondary/40 focus-visible:ring-offset-1 focus-visible:ring-offset-white sm:text-[15px]'

const iconBox =
  'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200/90 bg-gradient-to-b from-white to-slate-50/90 text-brand-primary shadow-sm ring-1 ring-white/80 transition group-hover:border-brand-primary/25 group-hover:from-brand-surface/80 group-hover:to-white'

const cardShell =
  'rounded-2xl border border-slate-200/80 bg-white/95 p-4 shadow-[0_8px_28px_-22px_rgba(15,23,42,0.12)] ring-1 ring-white/90 backdrop-blur-sm transition hover:border-slate-300/90 hover:shadow-[0_12px_32px_-22px_rgba(10,35,81,0.1)] sm:p-5'

const demoSpecialties = ['Cardiology', 'Orthopedics', 'ENT & eye', 'General surgery'] as const

const socialItems = [
  { key: 'f', label: 'Facebook', Icon: IconSocialFacebook },
  { key: 'in', label: 'LinkedIn', Icon: IconSocialLinkedIn },
  { key: 'x', label: 'X', Icon: IconSocialX },
  { key: 'yt', label: 'YouTube', Icon: IconSocialYouTube },
] as const

type IconProps = SVGProps<SVGSVGElement>

function IconSpark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 3v2.5M12 18.5V21M4.22 4.22l1.77 1.77M17.99 17.99l1.79 1.79M3 12h2.5M18.5 12H21M4.22 19.78l1.77-1.77M17.99 6.01l1.79-1.79"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M12 8.5 13.5 12 12 15.5 10.5 12 12 8.5Z"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconHome({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
      <path
        d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconCalendar({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
      <rect x="3.5" y="4.5" width="17" height="17" rx="2.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M3.5 9.5h17M8 2.5v4M16 2.5v4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconStethoscope({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
      <path
        d="M6.5 6.5v3a5.5 5.5 0 0 0 11 0v-3M9 6.5V5a3 3 0 0 1 6 0v1.5M12 14.5v3M12 20.5h.01"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M4 10.5c0 3.5 2.5 6.5 8 6.5s8-3 8-6.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconClipboard({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
      <path
        d="M9 4.5h6l1 2h3.5v13a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-13H8l1-2Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path d="M9 12.5h6M9 16h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconShield({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
      <path
        d="M12 4.5 5 7v5c0 4.5 3.5 7.5 7 8 3.5-.5 7-3.5 7-8V7l-7-2.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconGrid({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
      <path
        d="M4.5 4.5h6v6h-6v-6ZM13.5 4.5h6v6h-6v-6ZM4.5 13.5h6v6h-6v-6ZM13.5 13.5h6v6h-6v-6Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconMapPin({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
      <path
        d="M12 21s7-4.35 7-10a7 7 0 1 0-14 0c0 5.65 7 10 7 10Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="2.25" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  )
}

function IconLifebuoy({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.75" />
      <path d="M12 4v4M12 16v4M4 12h4M16 12h4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      <circle cx="12" cy="12" r="3.25" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  )
}

function IconArrowUpRight({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
      <path d="M7 17 17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconSocialFacebook({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M13.5 22v-8.3h2.8l.4-3.3h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.5v3.3H10V22h3.5Z" />
    </svg>
  )
}

function IconSocialLinkedIn({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M6.5 6.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4ZM4.5 22h4V9h-4v13ZM14.5 9h-3.5v13H15v-6.7c0-1.8.6-3.4 2.6-3.4 2.2 0 2.4 1.9 2.4 3.4V22H22v-7.6c0-3.5-.9-6.4-5.5-6.4-2.2 0-3.7 1.2-4.3 2.4h-.1V9Z" />
    </svg>
  )
}

function IconSocialX({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="m4.5 4.5 6.3 8.4L4.5 19.5h2.1l5-5.6 4 5.6H19l-6.6-8.8L18.2 4.5h-2.1l-4.5 5-3.7-5H4.5Z" />
    </svg>
  )
}

function IconSocialYouTube({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
      <path d="M21.6 7.2c-.2-1-1-1.8-2-2C17.8 4.5 12 4.5 12 4.5s-5.8 0-7.6.7c-1 .2-1.8 1-2 2-.5 2-.5 6.3-.5 6.3s0 4.3.5 6.3c.2 1 1 1.8 2 2 1.8.7 7.6.7 7.6.7s5.8 0 7.6-.7c1-.2 1.8-1 2-2 .5-2 .5-6.3.5-6.3s0-4.3-.5-6.3ZM10 15.5v-7l6 3.5-6 3.5Z" />
    </svg>
  )
}

function IconScale({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
      <path
        d="M12 3v18M5 8l7-5 7 5M5 16l7 5 7-5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconShare({ className, ...p }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden {...p}>
      <circle cx="18" cy="5" r="2.25" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="6" cy="12" r="2.25" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="18" cy="19" r="2.25" stroke="currentColor" strokeWidth="1.75" />
      <path d="M8.2 10.4 15.8 6.6M8.2 13.6l7.6 3.8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

const platformLinks: { to: string; label: string; Icon: ComponentType<IconProps> }[] = [
  { to: '/', label: 'Home', Icon: IconHome },
  { to: '/book', label: 'Book appointment', Icon: IconCalendar },
  { to: '/doctors', label: 'All doctors', Icon: IconStethoscope },
  { to: '/my-appointments', label: 'My appointments', Icon: IconClipboard },
  { to: '/admin', label: 'Provider portal', Icon: IconShield },
]

export function MarketingSiteFooter() {
  const year = new Date().getFullYear()

  return (
    <footer
      id="about"
      className="relative scroll-mt-24 overflow-hidden border-t border-slate-200/80 bg-gradient-to-b from-brand-surface/40 via-white to-slate-50/80 pb-8 pt-9 text-left sm:pb-9 sm:pt-10 lg:pb-10 lg:pt-11"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.42]"
        aria-hidden
        style={{
          backgroundImage:
            'radial-gradient(ellipse 48% 38% at 10% 15%, rgba(0, 191, 165, 0.07), transparent 52%), radial-gradient(ellipse 42% 36% at 90% 80%, rgba(45, 212, 191, 0.06), transparent 48%)',
        }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-primary/22 to-transparent"
        aria-hidden
      />

      <div className={`${footerInner} relative`}>
        <div className="flex flex-col gap-5 border-b border-slate-200/80 pb-6 sm:gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:pb-5">
          <div className="flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
            <div className="relative flex shrink-0 items-center gap-4">
              <div
                className="absolute -inset-2 rounded-2xl bg-gradient-to-br from-brand-primary/12 to-brand-secondary/8 opacity-90 blur-xl"
                aria-hidden
              />
              <img
                src="/my-doctor-logo.png"
                width={200}
                height={280}
                className="relative h-11 w-auto max-w-[min(9.5rem,70vw)] object-contain object-left drop-shadow sm:h-12 sm:max-w-[10.5rem]"
                alt="My Doctor"
                decoding="async"
              />
              <span className="hidden h-10 w-px shrink-0 bg-gradient-to-b from-transparent via-slate-200 to-transparent sm:block" aria-hidden />
            </div>
            <div className="min-w-0 max-w-xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-primary/20 bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-brand-primary shadow-sm ring-1 ring-white/90">
                <IconSpark className="h-3 w-3" />
                Demo
              </div>
              <h2 className="mt-2 text-balance text-lg font-bold tracking-tight text-brand-navy sm:text-xl lg:text-[1.35rem] lg:leading-snug">
                {clinicBrand.nameShort} — coordinated specialty care
              </h2>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm sm:leading-snug">
                {clinicBrand.subhead}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 sm:justify-end">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-white/95 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-slate-600 shadow-sm ring-1 ring-white/90">
              <IconGrid className="h-3.5 w-3.5 text-brand-primary" aria-hidden />
              App soon
            </span>
            <Link
              to="/book"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-brand-orange to-brand-orange-dark px-5 text-xs font-bold uppercase tracking-wide text-white shadow-md shadow-teal-900/18 transition hover:brightness-[1.03] hover:shadow-lg sm:h-11 sm:px-6 sm:text-[13px]"
            >
              Book
              <IconArrowUpRight className="h-3.5 w-3.5 opacity-95" />
            </Link>
          </div>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:mt-6 lg:grid-cols-12 lg:gap-4">
          <div className={`${cardShell} lg:col-span-3`}>
            <p className={sectionEyebrow}>
              <IconGrid className="h-3.5 w-3.5 text-brand-primary" aria-hidden />
              Platform
            </p>
            <nav className="mt-3 flex flex-col gap-0" aria-label="Platform">
              {platformLinks.map(({ to, label, Icon }) => (
                <NavLink key={to} to={to} className={linkClass}>
                  <span className={iconBox}>
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">{label}</span>
                  <IconArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-300 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 group-hover:text-brand-primary" />
                </NavLink>
              ))}
            </nav>
          </div>

          <div className={`${cardShell} lg:col-span-3`}>
            <p className={sectionEyebrow}>
              <IconStethoscope className="h-3.5 w-3.5 text-brand-primary" aria-hidden />
              Specialties
            </p>
            <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Demo specialties">
              {demoSpecialties.map((label) => (
                <li key={label}>
                  <span className="inline-flex items-center gap-1 rounded-full border border-brand-primary/15 bg-brand-surface/80 px-2.5 py-1 text-[11px] font-semibold text-brand-navy ring-1 ring-white/60 sm:text-xs">
                    <IconStethoscope className="h-3 w-3 shrink-0 text-brand-primary opacity-80" aria-hidden />
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`${cardShell} lg:col-span-3`}>
            <p className={sectionEyebrow}>
              <IconLifebuoy className="h-3.5 w-3.5 text-brand-primary" aria-hidden />
              Patients
            </p>
            <nav className="mt-3 flex flex-col gap-0" aria-label="Patients">
              <NavLink to="/book" className={linkClass}>
                <span className={iconBox}>
                  <IconCalendar className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">Schedule visit</span>
                <IconArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-300 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100 group-hover:text-brand-primary" />
              </NavLink>
            </nav>
            <div className="mt-3 space-y-1.5 rounded-xl border border-slate-100 bg-slate-50/80 p-2.5 text-[11px] leading-snug text-slate-600 sm:text-xs">
              <p className="flex items-start gap-1.5">
                <IconLifebuoy className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-primary/80" aria-hidden />
                Help — demo only
              </p>
              <p className="flex items-start gap-1.5 pl-5 text-slate-500">EMI not applicable here.</p>
            </div>
          </div>

          <div className={`${cardShell} lg:col-span-3`}>
            <p className={sectionEyebrow}>
              <IconMapPin className="h-3.5 w-3.5 text-brand-primary" aria-hidden />
              Contact
            </p>
            <p className="mt-2 text-base font-bold tracking-tight text-brand-navy">{siteFooter.developer.name}</p>
            <p className="text-xs font-medium text-slate-600 sm:text-sm">{siteFooter.developer.role}</p>
            <p className="mt-2 flex items-center gap-2 text-xs text-slate-600 sm:text-sm">
              <span className={iconBox}>
                <IconMapPin className="h-3.5 w-3.5" />
              </span>
              {siteFooter.developer.city}
            </p>
            <p className={`mt-4 ${sectionEyebrow}`}>
              <IconShare className="h-3.5 w-3.5 text-brand-primary" aria-hidden />
              Social
            </p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label="Social links (placeholders)">
              {socialItems.map(({ key, label, Icon }) => (
                <li key={key}>
                  <span
                    className="flex h-9 w-9 cursor-default items-center justify-center rounded-lg border border-slate-200/90 bg-white text-slate-500 shadow-sm ring-1 ring-white/90 transition hover:border-brand-primary/30 hover:bg-brand-surface/70 hover:text-brand-primary"
                    title={`${label} (placeholder)`}
                    aria-label={`${label} — placeholder`}
                  >
                    <Icon className="h-[15px] w-[15px]" />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-slate-200/80 pt-4 text-center sm:mt-6 sm:flex-row sm:gap-4 sm:pt-4 sm:text-left">
          <p className="flex items-start gap-2 text-[11px] leading-relaxed text-slate-500 sm:items-center sm:text-xs">
            <IconScale className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400 sm:mt-0" aria-hidden />
            <span>
              © {year}{' '}
              <span className="font-semibold text-brand-navy/85">{clinicBrand.nameShort}</span> — demo, not clinical
              care.
            </span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px] font-medium text-slate-500 sm:text-xs">
            <span className="inline-flex cursor-default items-center gap-1 rounded-lg px-2 py-1 transition hover:bg-slate-100 hover:text-brand-navy">
              <IconScale className="h-3 w-3 text-slate-400" aria-hidden />
              Terms
            </span>
            <span className="h-1 w-1 shrink-0 rounded-full bg-slate-300" aria-hidden />
            <span className="inline-flex cursor-default items-center gap-1 rounded-lg px-2 py-1 transition hover:bg-slate-100 hover:text-brand-navy">
              <IconShield className="h-3 w-3 text-slate-400" aria-hidden />
              Privacy
            </span>
            <span className="h-1 w-1 shrink-0 rounded-full bg-slate-300" aria-hidden />
            <span className="cursor-default rounded-lg px-2 py-1 transition hover:bg-slate-100 hover:text-brand-navy">
              Refund N/A
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
