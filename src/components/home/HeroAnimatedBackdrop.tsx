/** Soft drifting shapes behind the hero (decorative). */
export function HeroAnimatedBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden
    >
      <div className="hero-motion absolute -left-[18%] top-[8%] h-[min(48vw,26rem)] w-[min(48vw,26rem)] rounded-full bg-gradient-to-br from-brand-primary/28 to-brand-secondary/18 blur-3xl animate-hero-blob-slow" />
      <div className="hero-motion absolute -right-[12%] top-[22%] h-[min(40vw,20rem)] w-[min(40vw,20rem)] rounded-full bg-gradient-to-bl from-brand-secondary/22 to-sky-200/18 blur-3xl animate-hero-blob-mid" />
      <div className="hero-motion absolute bottom-[5%] left-[20%] h-[min(36vw,18rem)] w-[min(36vw,18rem)] rounded-full bg-brand-primary/18 blur-3xl animate-hero-blob-fast" />
    </div>
  )
}
