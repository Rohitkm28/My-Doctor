import { clinicBrand } from '../../constants/clinicBrand'
import { clinicImages } from '../../constants/clinicImages'

/** Single full-bleed hero image with brand overlay. */
export function ClinicHeroBanner() {
  return (
    <figure className="ui-hero min-h-[min(17rem,48vw)] sm:min-h-[19rem] lg:min-h-[22rem]">
      <img
        src={clinicImages.hospital}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-center"
        loading="eager"
        decoding="async"
        fetchPriority="high"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand-primary/55 via-brand-primary/35 to-brand-secondary/40" />
      <figcaption className="relative flex h-full min-h-[inherit] flex-col justify-end p-7 sm:p-9 lg:max-w-lg lg:justify-center">
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-secondary/95">
          {clinicBrand.heroEyebrow}
        </p>
        <h2 className="mt-3 text-2xl font-bold leading-[1.15] tracking-tight text-white sm:text-3xl">
          {clinicBrand.heroTitle}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-[15px]">
          {clinicBrand.heroSubtitle}
        </p>
      </figcaption>
    </figure>
  )
}

/** Compact row of three images for secondary pages. */
export function ClinicImageRow() {
  return (
    <div className="grid grid-cols-3 gap-3 sm:gap-4">
      {[
        {
          src: clinicImages.hospital,
          label: 'Hospital',
          alt: 'Cartoon-style medical center building (demo illustration)',
        },
        {
          src: clinicImages.doctor,
          label: 'Doctors',
          alt: 'Friendly cartoon doctor character (demo illustration)',
        },
        {
          src: clinicImages.clinic,
          label: 'Visit',
          alt: 'Cartoon-style care setting (demo illustration)',
        },
      ].map((item) => (
        <figure
          key={item.label}
          className="ui-thumb group"
        >
          <img
            src={item.src}
            alt={item.alt}
            className="aspect-[4/3] w-full object-cover transition duration-500 ease-out group-hover:scale-[1.03]"
            loading="lazy"
            decoding="async"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-primary/65 via-brand-primary/25 to-transparent px-2 py-3 pt-10 text-center text-[10px] font-bold uppercase tracking-wider text-white sm:text-[11px]">
            {item.label}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}
