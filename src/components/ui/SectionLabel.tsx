import type { ReactNode } from 'react'

interface SectionLabelProps {
  children: ReactNode
  className?: string
}

export function SectionLabel({ children, className = '' }: SectionLabelProps) {
  return (
    <h3
      className={`mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-ink/70 ${className}`}
    >
      <span
        className="h-px w-8 shrink-0 bg-gradient-to-r from-brand-primary to-brand-secondary/30"
        aria-hidden
      />
      {children}
    </h3>
  )
}
