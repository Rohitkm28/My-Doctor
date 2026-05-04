import { useEffect, useId, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  cityLabelsLooselyMatch,
  filterCitiesByQuery,
  getOtherCitiesExcludingPopular,
  getPopularCities,
} from '../../constants/cities'

export interface CitySelectModalCopy {
  title: string
  searchPlaceholder: string
  popularHeading: string
  otherHeading: string
  matchingHeading: string
  noCityMatches: string
}

interface CitySelectModalProps {
  open: boolean
  onClose: () => void
  onSelectCity: (label: string) => void
  copy: CitySelectModalCopy
  /** Current booking/search city — shown at top and used to highlight list items */
  selectedCity?: string
}

function CityGlyph({ label }: { label: string }) {
  const letter = label.replace(/^New\s+/i, '').trim().charAt(0).toUpperCase() || '?'
  return (
    <div
      className="flex h-12 w-12 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-lg font-bold text-brand-navy shadow-inner"
      aria-hidden
    >
      {letter}
    </div>
  )
}

export function CitySelectModal({
  open,
  onClose,
  onSelectCity,
  copy,
  selectedCity = '',
}: CitySelectModalProps) {
  const titleId = useId()
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!open) {
      setQuery('')
      return
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const filtered = useMemo(() => {
    const q = query.trim()
    if (!q) return null
    return filterCitiesByQuery(q, 80)
  }, [query])

  const popular = getPopularCities()
  const otherBase = getOtherCitiesExcludingPopular()
  const searching = Boolean(query.trim())
  const selectedTrim = selectedCity.trim()
  const selectedDisplay =
    selectedTrim.length > 0 ? (selectedTrim.split(',')[0]?.trim() || selectedTrim) : ''

  if (!open) return null

  const modal = (
    <div
      data-city-modal-root
      className="fixed inset-0 z-[200] flex items-end justify-center bg-brand-primary/10 p-0 backdrop-blur-md sm:items-center sm:bg-white/70 sm:p-4"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex max-h-[min(92dvh,40rem)] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-slate-200/95 bg-white shadow-2xl sm:max-h-[85vh] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3.5 sm:px-5">
          <h2 id={titleId} className="text-lg font-bold tracking-tight text-brand-navy">
            {copy.title}
          </h2>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-brand-navy"
            aria-label="Close"
            onClick={onClose}
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {selectedDisplay ? (
          <div className="border-b border-brand-primary/15 bg-brand-surface/60 px-4 py-2.5 sm:px-5">
            <p className="text-[11px] font-bold uppercase tracking-wide text-brand-primary">
              Selected area
            </p>
            <p className="mt-0.5 text-sm font-semibold text-brand-navy">{selectedDisplay}</p>
          </div>
        ) : null}

        <div className="border-b border-slate-100 px-4 py-3 sm:px-5">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={copy.searchPlaceholder}
            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-brand-navy outline-none ring-brand-secondary/25 placeholder:text-slate-400 focus:border-brand-primary focus:ring-2"
            autoComplete="off"
          />
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-4 sm:px-5">
          {!searching ? (
            <>
              <p className="text-sm font-bold text-brand-navy">{copy.popularHeading}</p>
              <div className="mt-3 grid grid-cols-3 gap-2 sm:gap-3">
                {popular.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    className={`flex flex-col items-center gap-2 rounded-2xl border px-2 py-3 text-center shadow-sm transition hover:border-brand-primary/40 hover:shadow-md ${
                      cityLabelsLooselyMatch(selectedTrim, c.label)
                        ? 'border-brand-primary bg-brand-surface/80 ring-2 ring-brand-primary/30'
                        : 'border-slate-200/90 bg-white'
                    }`}
                    onClick={() => {
                      onSelectCity(c.label)
                      onClose()
                    }}
                  >
                    <CityGlyph label={c.label} />
                    <span className="text-[11px] font-semibold leading-tight text-brand-navy">
                      {c.label.split(',')[0]}
                    </span>
                  </button>
                ))}
              </div>
            </>
          ) : null}

          <p className={`text-sm font-bold text-brand-navy ${!searching ? 'mt-8' : ''}`}>
            {searching ? copy.matchingHeading : copy.otherHeading}
          </p>
          {searching && filtered && filtered.length === 0 ? (
            <p className="mt-3 text-sm text-slate-500">{copy.noCityMatches}</p>
          ) : (
            <ul className="mt-2 divide-y divide-slate-100 rounded-xl border border-slate-100">
              {(searching ? filtered ?? [] : otherBase).map((c) => (
                <li key={c.slug}>
                  <button
                    type="button"
                    className={`flex w-full px-3 py-3 text-left text-sm font-medium transition hover:bg-brand-surface hover:text-brand-ink ${
                      cityLabelsLooselyMatch(selectedTrim, c.label)
                        ? 'bg-brand-surface/90 font-semibold text-brand-ink'
                        : 'text-slate-700'
                    }`}
                    onClick={() => {
                      onSelectCity(c.label)
                      onClose()
                    }}
                  >
                    {c.label}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )

  return createPortal(modal, document.body)
}
