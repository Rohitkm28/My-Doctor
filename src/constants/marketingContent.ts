/** Reference-style marketing copy for MyDoctor (demo; not affiliated with any brand in screenshots). */

export const marketingHero = {
  headline: 'Specialty care that fits your life',
  subline:
    'Book consultations with verified demo providers across cities — clear steps from search to follow-up.',
  stats: [
    { value: '50+', label: 'Demo doctors' },
    { value: '20+', label: 'Specialties' },
    { value: '20', label: 'Cities' },
  ],
  bullets: [
    'Consultation lanes for many specialties in one search experience.',
    'In-person style scheduling with online-first booking (demo).',
    'Guided flow: city → doctor → date → time → confirm.',
  ],
  callLabel: 'Talk to care desk (demo)',
  callDisplay: '080-0000-0000',
  callTel: 'tel:08000000000',
} as const

export const marketingSpecialities: readonly {
  title: string
  blurb: string
  accent: 'teal' | 'blue' | 'violet' | 'amber' | 'rose' | 'cyan'
}[] = [
  {
    title: 'General & family',
    blurb: 'Preventive visits, chronic follow-up, and coordinated referrals.',
    accent: 'teal',
  },
  {
    title: 'Cardiology',
    blurb: 'Chest discomfort, blood pressure, and post-care planning.',
    accent: 'rose',
  },
  {
    title: 'Orthopedics',
    blurb: 'Joint pain, sports injury, and mobility-focused consults.',
    accent: 'blue',
  },
  {
    title: 'Gynecology',
    blurb: 'Women’s health, prenatal lanes, and menstrual disorder consults.',
    accent: 'violet',
  },
  {
    title: 'ENT',
    blurb: 'Sinus, hearing, throat, and tonsil-related consult pathways.',
    accent: 'cyan',
  },
  {
    title: 'Urology',
    blurb: 'Kidney stone consults and minimally invasive options (demo).',
    accent: 'amber',
  },
  {
    title: 'Eye care',
    blurb: 'Vision checks, dry eye, and cataract-style screening language.',
    accent: 'blue',
  },
  {
    title: 'Dermatology',
    blurb: 'Skin checks, acne, eczema, and cosmetic consult wording.',
    accent: 'teal',
  },
  {
    title: 'Neurology',
    blurb: 'Headache, neuropathy, and stroke follow-up phrasing.',
    accent: 'violet',
  },
  {
    title: 'Mental health',
    blurb: 'Anxiety, depression, and medication management consults.',
    accent: 'rose',
  },
  {
    title: 'Digestive health',
    blurb: 'Reflux, IBS, and liver health consult planning.',
    accent: 'amber',
  },
  {
    title: 'General surgery',
    blurb: 'Hernia, gallbladder, and day-care style surgery consults.',
    accent: 'cyan',
  },
] as const

export const marketingWhy = {
  title: 'Why MyDoctor?',
  subtitle: 'A smoother surgical & specialty journey — demo product only.',
  cta: 'Book free consultation',
  points: [
    {
      n: '01',
      title: 'Breadth of specialties',
      body: 'Search across cardiology, orthopedics, ENT, urology, and more — all in one guided demo.',
    },
    {
      n: '02',
      title: 'Modern scheduling',
      body: 'Pick city, distance, doctor, then lock a slot with transparent visit types.',
    },
    {
      n: '03',
      title: 'Continuity-minded',
      body: 'Reschedule, urgent-style demo slots, and admin-disabled times show how ops could work.',
    },
    {
      n: '04',
      title: 'After booking',
      body: 'My appointments view mirrors a patient timeline for cancel and reschedule (demo).',
    },
  ],
} as const

export const marketingStatsNumbers: readonly { value: string; label: string; tone: string }[] = [
  { value: '3M+', label: 'Happy patients (illustrative)', tone: 'from-violet-500 to-purple-600' },
  { value: '150+', label: 'Care centres (illustrative)', tone: 'from-rose-500 to-red-600' },
  { value: '30+', label: 'Cities in demo data', tone: 'from-brand-primary to-brand-secondary' },
  { value: '250K+', label: 'Procedures (illustrative)', tone: 'from-violet-500 to-indigo-600' },
  { value: '400+', label: 'Doctors (illustrative)', tone: 'from-brand-primary to-brand-secondary' },
  { value: '200+', label: 'Hospitals (illustrative)', tone: 'from-emerald-500 to-green-600' },
] as const

export const marketingTestimonials: readonly {
  initials: string
  name: string
  city: string
  quote: string
}[] = [
  { initials: 'A', name: 'Ananya', city: 'Noida', quote: 'Booking was quick and the steps felt clear end to end.' },
  { initials: 'R', name: 'Rahul', city: 'Bengaluru', quote: 'Liked seeing distance and specialty filters together.' },
  { initials: 'S', name: 'Sara', city: 'Mumbai', quote: 'Good demo for how a coordinated platform could feel.' },
  { initials: 'K', name: 'Kabir', city: 'Hyderabad', quote: 'Simple UI — my parents could follow this flow.' },
] as const

export const marketingFaq: readonly { q: string; a: string }[] = [
  {
    q: 'What does MyDoctor do?',
    a: 'MyDoctor is a demo patient app for finding providers by city and specialty, then booking a visit through a guided flow. It is not a real hospital or telemedicine service.',
  },
  {
    q: 'What services are shown?',
    a: 'The catalog lists demo doctors across specialties. Visit types are examples only; nothing here provides medical advice or real care.',
  },
  {
    q: 'How do I book an appointment?',
    a: 'Use the form on the home page or go to Schedule, pick a doctor, date, and slot, enter your Indian mobile number, and confirm.',
  },
  {
    q: 'Where are providers located?',
    a: 'Demo data includes many Indian cities with approximate coordinates for distance sorting. There is no real clinic network behind the labels.',
  },
  {
    q: 'Is insurance supported?',
    a: 'No. This demo does not process insurance, payments, or ABHA — production would integrate those separately.',
  },
  {
    q: 'Are doctors verified?',
    a: 'All profiles are fictional for UI demonstration. A real product would verify credentials and hospitals.',
  },
  {
    q: 'Is post-visit care included?',
    a: 'You can reschedule or cancel in My appointments as a demo of follow-up actions — not clinical advice.',
  },
  {
    q: 'Can I get a second opinion?',
    a: 'You can browse another specialty or doctor in the demo and book a separate slot. This does not replace medical consultation.',
  },
  {
    q: 'What makes this demo different?',
    a: 'It combines marketing-style landing sections with a working booking memory API and admin slot controls for learning and portfolios.',
  },
] as const
