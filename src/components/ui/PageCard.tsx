import type { HTMLAttributes, ReactNode } from 'react'

export function PageCard({
  children,
  className = '',
  ...rest
}: { children: ReactNode; className?: string } & HTMLAttributes<HTMLDivElement>) {
  const pad = /\bp-0\b/.test(className) ? '' : 'p-6 sm:p-8'
  return (
    <div
      className={`ui-card ${pad} ${className}`.trim()}
      {...rest}
    >
      {children}
    </div>
  )
}
