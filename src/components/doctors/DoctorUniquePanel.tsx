import { useMemo, type FC } from 'react'
import { DEMO_DOCTORS, type DemoDoctor } from '../../constants/doctors'
import { getDoctorListing, type DoctorListing } from '../../lib/doctorListing'

export type DoctorPanelProps = {
  doctor: DemoDoctor
  listing: DoctorListing
}

const ACCENTS = [
  {
    shell: 'border-l-4 border-emerald-500 bg-gradient-to-br from-emerald-50/95 via-white to-white',
    chip: 'rounded-full bg-emerald-100/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-emerald-950 ring-1 ring-emerald-300/50',
    mark: 'bg-emerald-500',
  },
  {
    shell: 'border-l-4 border-violet-500 bg-gradient-to-br from-violet-50/95 via-white to-white',
    chip: 'rounded-full bg-violet-100/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-violet-950 ring-1 ring-violet-300/50',
    mark: 'bg-violet-500',
  },
  {
    shell: 'border-l-4 border-sky-500 bg-gradient-to-br from-sky-50/95 via-white to-white',
    chip: 'rounded-full bg-sky-100/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-sky-950 ring-1 ring-sky-300/50',
    mark: 'bg-sky-500',
  },
  {
    shell: 'border-l-4 border-amber-500 bg-gradient-to-br from-amber-50/95 via-white to-white',
    chip: 'rounded-full bg-amber-100/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-amber-950 ring-1 ring-amber-300/50',
    mark: 'bg-amber-500',
  },
  {
    shell: 'border-l-4 border-rose-500 bg-gradient-to-br from-rose-50/95 via-white to-white',
    chip: 'rounded-full bg-rose-100/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-rose-950 ring-1 ring-rose-300/50',
    mark: 'bg-rose-500',
  },
  {
    shell: 'border-l-4 border-cyan-500 bg-gradient-to-br from-cyan-50/95 via-white to-white',
    chip: 'rounded-full bg-cyan-100/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-cyan-950 ring-1 ring-cyan-300/50',
    mark: 'bg-cyan-500',
  },
  {
    shell: 'border-l-4 border-fuchsia-500 bg-gradient-to-br from-fuchsia-50/95 via-white to-white',
    chip: 'rounded-full bg-fuchsia-100/95 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-fuchsia-950 ring-1 ring-fuchsia-300/50',
    mark: 'bg-fuchsia-500',
  },
] as const

function FocusList({
  listing,
  accent,
}: {
  listing: DoctorListing
  accent: (typeof ACCENTS)[number]
}) {
  return (
    <ul className="space-y-2.5">
      {listing.focusAreas.map((line) => (
        <li key={line} className="flex gap-2.5 text-sm leading-snug text-zinc-700">
          <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${accent.mark}`} aria-hidden />
          <span>{line}</span>
        </li>
      ))}
    </ul>
  )
}

function FocusPills({ listing, accent }: { listing: DoctorListing; accent: (typeof ACCENTS)[number] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {listing.focusAreas.map((line) => (
        <span key={line} className={accent.chip}>
          {line.length > 56 ? `${line.slice(0, 54)}…` : line}
        </span>
      ))}
    </div>
  )
}

function CareRows({ listing }: { listing: DoctorListing }) {
  return (
    <div className="divide-y divide-zinc-200/80 rounded-2xl border border-zinc-200/80 bg-white/80">
      {listing.careNotes.map((note) => (
        <div key={note} className="px-3.5 py-2.5 text-sm text-zinc-700">
          {note}
        </div>
      ))}
    </div>
  )
}

/** Each demo doctor gets their own React component instance (unique identity + layout rotation). */
function createDoctorProfilePanel(layoutSeed: number): FC<DoctorPanelProps> {
  const accent = ACCENTS[layoutSeed % ACCENTS.length]
  const layoutKind = layoutSeed % 3

  return function DoctorProfilePanel({ doctor, listing }: DoctorPanelProps) {
    return (
      <div className={`rounded-2xl p-4 shadow-sm ring-1 ring-zinc-900/[0.04] sm:p-5 ${accent.shell}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className={`inline-flex items-center gap-2 ${accent.chip}`}>
            <span aria-hidden>Profile</span>
            <span className="font-mono text-[10px] opacity-80">{doctor.id}</span>
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-wide text-zinc-500">{doctor.city}</p>
        </div>
        <p className="mt-3 text-xs font-bold uppercase tracking-wider text-zinc-500">Clinical focus</p>
        <div className="mt-2 space-y-4">
          {layoutKind === 0 ? <FocusList listing={listing} accent={accent} /> : null}
          {layoutKind === 1 ? <FocusPills listing={listing} accent={accent} /> : null}
          {layoutKind === 2 ? (
            <>
              <FocusList listing={listing} accent={accent} />
              <CareRows listing={listing} />
            </>
          ) : null}
        </div>
        <p className="mt-5 text-xs font-bold uppercase tracking-wider text-zinc-500">Languages</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {listing.languages.map((lang) => (
            <span
              key={lang}
              className="rounded-full border border-zinc-200/90 bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-zinc-700 shadow-sm"
            >
              {lang}
            </span>
          ))}
        </div>
      </div>
    )
  }
}

const defaultPanel = createDoctorProfilePanel(0)

export const doctorProfilePanelById: Record<string, FC<DoctorPanelProps>> = {}

for (let i = 0; i < DEMO_DOCTORS.length; i += 1) {
  const d = DEMO_DOCTORS[i]!
  doctorProfilePanelById[d.id] = createDoctorProfilePanel(i)
}

export function DoctorUniquePanel({ doctor }: { doctor: DemoDoctor }) {
  const listing = useMemo(() => getDoctorListing(doctor), [doctor.id])
  const Panel = doctorProfilePanelById[doctor.id] ?? defaultPanel
  return <Panel doctor={doctor} listing={listing} />
}
