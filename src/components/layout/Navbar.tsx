import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import type { DoctorCategoryId } from '../../constants/doctors'
import {
  NAV_FOR_PATIENT_ITEMS,
  NAV_OUR_COMPANY_ITEMS,
  type MarketingNavMenuItem,
} from '../../constants/marketingNavMenus'
import { useLocale } from '../../contexts/LocaleContext'
import { marketingNavSearch, type NavSearchHit } from '../../lib/marketingNavSearch'
import { CitySelectModal } from './CitySelectModal'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import {
  setDoctorContext,
  setSelectedDoctorId,
  setStep,
} from '../../store/slices/bookingFlowSlice'

/**
 * Marketing navbar — frosted bar, soft depth, aligns with home marketing surfaces.
 */
/** `z` raised while mobile menu is open so the bar stays above the layout scrim / sheet. */
const NAVBAR_OUTER_CLASS =
  'sticky top-0 w-full shrink-0 border-b border-slate-200/80 bg-white/90 shadow-[0_8px_30px_-10px_rgba(15,23,42,0.1)] backdrop-blur-md backdrop-saturate-150 isolate scheme-light supports-[backdrop-filter]:bg-white/78 after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:h-px after:bg-gradient-to-r after:from-transparent after:via-emerald-100/70 after:to-transparent'

/** Wider than `ui-container` (`max-w-7xl`) so brand + search + utilities fit without crowding. */
const NAVBAR_INNER_CLASS =
  'mx-auto w-full max-w-screen-2xl px-4 sm:px-6 lg:px-8 xl:px-10 2xl:px-12'

function IconChevron({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="m6 9 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function IconPin({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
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

function IconSearch({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M16 16l4.5 4.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  )
}

function IconClipboard({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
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

function IconShield({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 4.5 5 7v5c0 4.5 3.5 7.5 7 8 3.5-.5 7-3.5 7-8V7l-7-2.5Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 12.5 11 14l3.5-3.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Matches trigger width: parent uses `relative w-fit`; panel uses `left-0 right-0` stretch */
const menuPanelClass =
  'absolute left-0 right-0 top-full z-[70] mt-2.5 max-h-[min(70vh,26rem)] origin-top overflow-y-auto rounded-2xl border border-slate-200/90 bg-white py-1 shadow-[0_16px_48px_-12px_rgba(15,23,42,0.18)] ring-1 ring-brand-primary/10 motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 motion-safe:duration-150'

const menuItemBase =
  'block w-full px-4 py-2.5 text-left text-sm font-medium text-brand-navy transition-colors duration-200 first:rounded-t-xl last:rounded-b-xl hover:bg-brand-surface/80'

const menuItemActive = 'bg-brand-surface/95 font-semibold text-brand-primary'

function navMenuItemClass(isActive: boolean) {
  return [menuItemBase, isActive ? menuItemActive : ''].filter(Boolean).join(' ')
}

function NavDropdownLink({ item, onPick }: { item: MarketingNavMenuItem; onPick: () => void }) {
  if (item.externalHref) {
    return (
      <a
        href={item.externalHref}
        className={menuItemBase}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onPick}
      >
        {item.label}
      </a>
    )
  }
  if (item.to) {
    return (
      <NavLink to={item.to} className={({ isActive }) => navMenuItemClass(isActive)} onClick={onPick}>
        {item.label}
      </NavLink>
    )
  }
  const hash = item.hash ?? 'faq'
  return (
    <Link to={{ pathname: '/', hash }} className={menuItemBase} onClick={onPick}>
      {item.label}
    </Link>
  )
}

const dropWrap = 'relative w-fit max-w-full'
const dropSummary =
  'flex cursor-pointer list-none items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold tracking-wide text-slate-700 outline-none transition-all duration-200 hover:bg-slate-100/90 hover:text-brand-navy focus-visible:ring-2 focus-visible:ring-brand-primary/30 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-[0.98] sm:text-sm [&::-webkit-details-marker]:hidden'

const dropSummaryOpen =
  'bg-slate-100/95 text-brand-navy shadow-inner ring-1 ring-slate-200/90'

const desktopToolsClass =
  'hidden min-w-0 max-w-full items-center gap-1 rounded-2xl border border-slate-200/80 bg-gradient-to-b from-white to-slate-50/90 p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_1px_2px_rgba(15,23,42,0.04)] ring-1 ring-brand-primary/10 lg:flex'

const toolsDividerClass = 'h-7 w-px shrink-0 bg-slate-200/90'

/** City strip: secondary actions (appointments + admin) */
const navDockPill =
  'inline-flex min-h-[2.75rem] max-w-[11rem] items-center justify-center gap-2 rounded-xl border border-slate-200/90 bg-white px-3 py-2 text-center text-[11px] font-bold uppercase leading-tight tracking-wide text-brand-navy shadow-sm transition-all duration-200 hover:border-brand-primary/35 hover:bg-brand-surface/55 hover:shadow-md sm:max-w-none sm:text-xs'

const navDockPillActive =
  'border-brand-primary/45 bg-gradient-to-b from-brand-surface/90 to-brand-surface/50 text-brand-navy shadow-md ring-2 ring-brand-primary/15'

interface NavbarProps {
  menuOpen: boolean
  setMenuOpen: (open: boolean | ((o: boolean) => boolean)) => void
}

export function Navbar({ menuOpen, setMenuOpen }: NavbarProps) {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { nav } = useLocale()
  const searchCity = useAppSelector((s) => s.bookingFlow.searchCity)
  const cityLabel = searchCity.split(',')[0]?.trim() || 'City'

  const [searchQuery, setSearchQuery] = useState('')
  const [cityModalOpen, setCityModalOpen] = useState(false)
  const [patientMenuOpen, setPatientMenuOpen] = useState(false)
  const [companyMenuOpen, setCompanyMenuOpen] = useState(false)

  const searchShellRef = useRef<HTMLDivElement>(null)
  /** City picker + admin login (treated as one cluster for outside-click). */
  const locationStripRef = useRef<HTMLDivElement>(null)
  const patientMenuRef = useRef<HTMLDivElement>(null)
  const companyMenuRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const searchId = useId()

  const closeOverlays = useCallback(() => {
    setCityModalOpen(false)
    setPatientMenuOpen(false)
    setCompanyMenuOpen(false)
  }, [])

  useEffect(() => {
    function onDocMouseDown(e: MouseEvent) {
      const t = e.target as Node
      if (t instanceof Element && t.closest('[data-city-modal-root]')) {
        return
      }
      if (
        searchShellRef.current?.contains(t) ||
        locationStripRef.current?.contains(t) ||
        patientMenuRef.current?.contains(t) ||
        companyMenuRef.current?.contains(t)
      ) {
        return
      }
      closeOverlays()
    }
    document.addEventListener('mousedown', onDocMouseDown)
    return () => document.removeEventListener('mousedown', onDocMouseDown)
  }, [closeOverlays])

  useEffect(() => {
    if (!menuOpen) return
    closeOverlays()
  }, [menuOpen, closeOverlays])

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') closeOverlays()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [closeOverlays])

  function submitSearch() {
    const hits = marketingNavSearch(searchQuery, 12)
    const first = hits[0]
    if (!first) return
    applyHit(first)
  }

  function applyHit(hit: NavSearchHit) {
    closeOverlays()
    setSearchQuery('')
    switch (hit.kind) {
      case 'doctor':
        dispatch(setSelectedDoctorId(hit.id))
        dispatch(
          setDoctorContext({
            categoryFilter: 'all',
          }),
        )
        dispatch(setStep('date'))
        void navigate('/book')
        break
      case 'category':
        dispatch(
          setDoctorContext({
            categoryFilter: hit.id as DoctorCategoryId,
          }),
        )
        void navigate('/book')
        break
      case 'city':
        dispatch(
          setDoctorContext({
            searchCity: hit.title,
            patientLat: null,
            patientLng: null,
          }),
        )
        void navigate('/book')
        break
      case 'link':
        if (hit.hash) {
          void navigate({ pathname: hit.to, hash: hit.hash })
        } else {
          void navigate(hit.to)
        }
        break
      default:
        break
    }
  }

  function handleCityChosen(label: string) {
    dispatch(
      setDoctorContext({
        searchCity: label,
        patientLat: null,
        patientLng: null,
      }),
    )
  }

  return (
    <header className={`${NAVBAR_OUTER_CLASS} ${menuOpen ? 'z-[125]' : 'z-[110]'}`}>
      <div className={`${NAVBAR_INNER_CLASS} grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-3 gap-y-3 py-3.5 sm:gap-y-4 sm:py-4 lg:grid-cols-[auto_minmax(14rem,1fr)_auto] lg:items-center lg:gap-x-8`}>
        <div className="flex shrink-0 items-center gap-3">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `group shrink-0 rounded-xl px-0.5 py-1 outline-none transition-all duration-200 focus-visible:ring-2 focus-visible:ring-brand-secondary/40 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-[0.99] ${isActive ? 'bg-brand-surface/40 ring-1 ring-brand-primary/15' : 'bg-transparent'
              }`
            }
            onClick={() => setMenuOpen(false)}
          >
            <span className="inline-flex items-center gap-1 whitespace-nowrap group cursor-pointer 
text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight">

              {/* My */}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-green-400">
                My
              </span>

              {/* Doctor */}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-green-400 relative">
                Doctor

                {/* Gradient underline */}
                <span className="absolute left-0 -bottom-1 h-[2px] w-full bg-gradient-to-r from-cyan-400 via-blue-500 to-green-400 scale-x-0 origin-left transition-transform duration-300 group-hover:scale-x-100"></span>
              </span>

            </span>
          </NavLink>

          <button
            type="button"
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border text-slate-700 shadow-sm transition-all lg:hidden ${menuOpen
                ? 'border-brand-primary/45 bg-brand-surface text-brand-navy ring-2 ring-brand-primary/20'
                : 'border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50'
              }`}
            aria-expanded={menuOpen}
            aria-controls="site-nav-mobile"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M5 7h14M5 12h14M5 17h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop menus + book, then location (rightmost) — right column */}
        <div className="col-start-2 row-start-1 flex min-w-0 items-center justify-end gap-2 lg:col-start-3">
          {/* Desktop utilities (menus + book) */}
          <div className={desktopToolsClass}>
            <div ref={patientMenuRef} className={dropWrap}>
              <button
                type="button"
                className={`${dropSummary} ${patientMenuOpen ? dropSummaryOpen : ''}`}
                aria-expanded={patientMenuOpen}
                aria-haspopup="true"
                onClick={() => {
                  setPatientMenuOpen((o) => !o)
                  setCompanyMenuOpen(false)
                  setCityModalOpen(false)
                }}
              >
                {nav.forPatients}{' '}
                <IconChevron
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${patientMenuOpen ? 'rotate-180 text-brand-primary' : 'text-slate-400'}`}
                />
              </button>
              {patientMenuOpen ? (
                <div className={menuPanelClass} role="menu">
                  <NavLink
                    to="/book"
                    className={({ isActive }) => navMenuItemClass(isActive)}
                    onClick={() => {
                      setPatientMenuOpen(false)
                      setMenuOpen(false)
                    }}
                  >
                    {nav.bookAppointment}
                  </NavLink>
                  <NavLink
                    to="/doctors"
                    className={({ isActive }) => navMenuItemClass(isActive)}
                    onClick={() => {
                      setPatientMenuOpen(false)
                      setMenuOpen(false)
                    }}
                  >
                    {nav.ourDoctorsDirectory}
                  </NavLink>
                  {NAV_FOR_PATIENT_ITEMS.map((item) => (
                    <NavDropdownLink
                      key={item.label}
                      item={item}
                      onPick={() => {
                        setPatientMenuOpen(false)
                        setMenuOpen(false)
                      }}
                    />
                  ))}
                </div>
              ) : null}
            </div>

            <div ref={companyMenuRef} className={dropWrap}>
              <button
                type="button"
                className={`${dropSummary} ${companyMenuOpen ? dropSummaryOpen : ''}`}
                aria-expanded={companyMenuOpen}
                aria-haspopup="true"
                onClick={() => {
                  setCompanyMenuOpen((o) => !o)
                  setPatientMenuOpen(false)
                  setCityModalOpen(false)
                }}
              >
                {nav.ourCompany}{' '}
                <IconChevron
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${companyMenuOpen ? 'rotate-180 text-brand-primary' : 'text-slate-400'}`}
                />
              </button>
              {companyMenuOpen ? (
                <div className={menuPanelClass} role="menu">
                  {NAV_OUR_COMPANY_ITEMS.map((item) => (
                    <NavDropdownLink
                      key={item.label}
                      item={item}
                      onPick={() => {
                        setCompanyMenuOpen(false)
                        setMenuOpen(false)
                      }}
                    />
                  ))}
                </div>
              ) : null}
            </div>

            <span className={toolsDividerClass} aria-hidden />

            <NavLink
              to="/book"
              className={({ isActive }) =>
                [
                  'whitespace-nowrap rounded-full bg-gradient-to-r from-brand-primary to-brand-navy px-4 py-2 text-center text-[11px] font-bold uppercase tracking-wide text-white shadow-md shadow-brand-navy/20 ring-1 ring-white/25 transition-all duration-200 hover:brightness-[1.05] hover:shadow-lg hover:shadow-brand-navy/25 active:scale-[0.98] xl:px-5 xl:text-xs',
                  isActive && 'ring-2 ring-brand-primary/50 ring-offset-2 ring-offset-[#f5faf9]',
                ]
                  .filter(Boolean)
                  .join(' ')
              }
              onClick={() => setMenuOpen(false)}
            >
              {nav.bookFree}
            </NavLink>
          </div>

          <div
            ref={locationStripRef}
            className="flex min-w-0 shrink items-center gap-1 rounded-2xl border border-slate-200/70 bg-gradient-to-b from-slate-50/95 via-white/90 to-slate-50/40 p-1 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.06)] ring-1 ring-brand-primary/8"
          >
            <div className="min-w-0 shrink">
              <button
                type="button"
                className={`grid min-h-[2.75rem] min-w-[8.25rem] max-w-[14rem] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 rounded-xl border-0 bg-white/80 px-3 py-2 text-left shadow-none ring-1 ring-brand-primary/10 transition sm:min-w-[10.5rem] sm:py-2.5 ${cityModalOpen
                    ? 'bg-brand-surface/90 ring-2 ring-brand-primary/25'
                    : 'hover:bg-white hover:ring-slate-300/80'
                  }`}
                aria-expanded={cityModalOpen}
                aria-haspopup="dialog"
                aria-label={`${nav.citySelect}: ${cityLabel}`}
                onClick={() => {
                  setCityModalOpen(true)
                  setPatientMenuOpen(false)
                  setCompanyMenuOpen(false)
                }}
              >
                <IconPin className="h-4 w-4 shrink-0 text-brand-primary" />
                <span className="min-w-0 truncate text-xs font-semibold text-brand-navy sm:text-sm">
                  {cityLabel}
                </span>
                <IconChevron className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              </button>
            </div>
            <span className="mx-0.5 hidden h-8 w-px shrink-0 bg-slate-200/90 sm:block" aria-hidden />
            <NavLink
              to="/my-appointments"
              className={({ isActive }) => [navDockPill, isActive && navDockPillActive].filter(Boolean).join(' ')}
              onClick={() => {
                setMenuOpen(false)
                closeOverlays()
              }}
            >
              <IconClipboard className="h-4 w-4 shrink-0 text-brand-primary opacity-90" aria-hidden />
              <span className="min-w-0 sm:whitespace-nowrap">{nav.myAppointments}</span>
            </NavLink>
            <NavLink
              to="/admin"
              className={({ isActive }) => [navDockPill, isActive && navDockPillActive].filter(Boolean).join(' ')}
              onClick={() => {
                setMenuOpen(false)
                closeOverlays()
              }}
            >
              <IconShield className="h-4 w-4 shrink-0 text-brand-primary opacity-90" aria-hidden />
              <span className="min-w-0 sm:whitespace-nowrap">{nav.adminLogin}</span>
            </NavLink>
          </div>
        </div>

        {/* Search — no suggestion dropdown; Enter / search icon runs same ranking as former list (first hit). */}
        <div className="col-span-2 row-start-2 flex min-w-0 justify-center lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:max-w-none lg:px-4">
          <div
            ref={searchShellRef}
            className="relative w-full min-w-0 max-w-full sm:max-w-xl lg:max-w-2xl xl:max-w-3xl 2xl:max-w-4xl"
          >
            <form
              className="min-w-0"
              role="search"
              onSubmit={(e) => {
                e.preventDefault()
                submitSearch()
              }}
            >
              <div className="group flex h-11 w-full items-center gap-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white pl-1.5 shadow-[inset_0_1px_2px_rgba(255,255,255,0.85)] ring-1 ring-brand-primary/10 transition-all duration-200 focus-within:border-brand-primary/45 focus-within:shadow-md focus-within:ring-2 focus-within:ring-brand-primary/20 sm:h-12 sm:pl-2">
                <span
                  className="pointer-events-none flex shrink-0 items-center pl-1 text-slate-400 transition-colors duration-200 group-focus-within:text-brand-primary"
                  aria-hidden
                >
                  <IconSearch className="h-[1.05rem] w-[1.05rem] sm:h-5 sm:w-5" />
                </span>
                <label htmlFor={searchId} className="sr-only">
                  {nav.searchAria}
                </label>
                <input
                  ref={searchInputRef}
                  id={searchId}
                  name="q"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setCityModalOpen(false)
                    setPatientMenuOpen(false)
                    setCompanyMenuOpen(false)
                  }}
                  onFocus={() => {
                    setCityModalOpen(false)
                    setPatientMenuOpen(false)
                    setCompanyMenuOpen(false)
                  }}
                  className="min-w-0 flex-1 bg-transparent py-0 pl-2 pr-1 text-sm leading-normal text-brand-navy outline-none placeholder:text-slate-400 placeholder:transition-colors focus:placeholder:text-slate-300 sm:pl-2.5 sm:text-[15px]"
                  placeholder={nav.searchPlaceholder}
                  autoComplete="off"
                  enterKeyHint="search"
                />
                <button
                  type="submit"
                  className="mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-brand-primary/12 to-brand-surface/90 text-brand-primary shadow-sm ring-1 ring-brand-primary/20 transition-all duration-200 hover:from-brand-primary/20 hover:to-brand-surface hover:ring-brand-primary/35 active:scale-95 sm:h-10 sm:w-10"
                  aria-label={nav.searchAria}
                >
                  <IconSearch className="h-5 w-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Mobile row */}
      <div className={`${NAVBAR_INNER_CLASS} border-t border-slate-200/70 bg-gradient-to-b from-brand-surface/95 via-brand-surface/85 to-brand-surface/70 py-3.5 lg:hidden`}>
        <div className="mx-auto grid w-full max-w-lg grid-cols-3 gap-2.5 sm:max-w-none sm:gap-3">
          <NavLink
            to="/book"
            className={({ isActive }) =>
              [
                'flex min-h-[2.75rem] items-center justify-center rounded-2xl bg-gradient-to-r from-brand-primary to-brand-navy px-3 text-center text-[11px] font-bold uppercase tracking-wide text-white shadow-md shadow-brand-navy/15 ring-1 ring-white/20 transition-all duration-200 hover:brightness-[1.03] active:scale-[0.98] sm:rounded-full',
                isActive && 'ring-2 ring-brand-primary/45 ring-offset-2 ring-offset-brand-surface',
              ]
                .filter(Boolean)
                .join(' ')
            }
            onClick={() => setMenuOpen(false)}
          >
            {nav.bookFree}
          </NavLink>
          <NavLink
            to="/doctors"
            className={({ isActive }) =>
              [
                'flex min-h-[2.75rem] items-center justify-center rounded-2xl border border-white/70 bg-white/95 px-3 text-center text-[11px] font-bold uppercase tracking-wide text-brand-navy shadow-sm ring-1 ring-brand-primary/10 transition-all duration-200 hover:border-brand-primary/30 hover:bg-white hover:shadow active:scale-[0.98] sm:rounded-full',
                isActive && 'border-brand-primary/40 bg-brand-surface/90 ring-2 ring-brand-primary/20',
              ]
                .filter(Boolean)
                .join(' ')
            }
            onClick={() => setMenuOpen(false)}
          >
            {nav.ourDoctorsDirectory}
          </NavLink>
          <NavLink
            to="/my-appointments"
            className={({ isActive }) =>
              [
                'flex min-h-[2.75rem] items-center justify-center rounded-2xl border border-white/70 bg-white/95 px-3 text-center text-[11px] font-bold uppercase tracking-wide text-brand-navy shadow-sm ring-1 ring-brand-primary/10 transition-all duration-200 hover:border-brand-primary/30 hover:bg-white hover:shadow active:scale-[0.98] sm:rounded-full',
                isActive && 'border-brand-primary/40 bg-brand-surface/90 ring-2 ring-brand-primary/20',
              ]
                .filter(Boolean)
                .join(' ')
            }
            onClick={() => setMenuOpen(false)}
          >
            {nav.myAppointments}
          </NavLink>
        </div>
      </div>

      <CitySelectModal
        open={cityModalOpen}
        onClose={() => setCityModalOpen(false)}
        onSelectCity={handleCityChosen}
        selectedCity={searchCity}
        copy={{
          title: nav.selectYourCity,
          searchPlaceholder: nav.searchByCity,
          popularHeading: nav.popularCitiesTitle,
          otherHeading: nav.otherCitiesTitle,
          matchingHeading: nav.matchingCitiesTitle,
          noCityMatches: nav.noCityMatches,
        }}
      />
    </header>
  )
}
