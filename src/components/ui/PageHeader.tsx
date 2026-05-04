interface PageHeaderProps {
  eyebrow?: string
  title: string
  description?: string
  /** Use `h1` on standalone routes (e.g. booking) for a single main page title. */
  titleAs?: 'h1' | 'h2'
}

/** Consistent page title block for a polished, product-style layout. */
export function PageHeader({ eyebrow, title, description, titleAs = 'h2' }: PageHeaderProps) {
  const TitleTag = titleAs
  return (
    <header className="max-w-3xl">
      {eyebrow ? (
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-primary">
          {eyebrow}
        </p>
      ) : null}
      <TitleTag
        className={`font-bold tracking-tight text-brand-ink ${eyebrow ? 'mt-2' : ''} text-3xl sm:text-[2rem] sm:leading-tight`}
      >
        {title}
      </TitleTag>
      {description ? (
        <p className="mt-3 text-[15px] leading-relaxed text-zinc-600 sm:text-base">
          {description}
        </p>
      ) : null}
    </header>
  )
}
