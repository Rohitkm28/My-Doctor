import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'

export type AppLocale = 'en' | 'hi'

const STORAGE_KEY = 'mydoctor-locale'

const NAV_LABELS: Record<
  AppLocale,
  {
    searchPlaceholder: string
    searchAria: string
    citySelect: string
    cityPanelTitle: string
    cityFilterPlaceholder: string
    bookFree: string
    forPatients: string
    ourCompany: string
    language: string
    langEnglish: string
    langHindi: string
    bookAppointment: string
    myAppointments: string
    /** “For patients” — link to full doctor directory */
    ourDoctorsDirectory: string
    /** Navbar — provider / admin entry */
    adminLogin: string
    faqs: string
    home: string
    providerPortal: string
    popularHeading: string
    doctorsHeading: string
    specialtiesHeading: string
    citiesHeading: string
    quickHeading: string
    noResults: string
    selectYourCity: string
    searchByCity: string
    popularCitiesTitle: string
    otherCitiesTitle: string
    matchingCitiesTitle: string
    noCityMatches: string
  }
> = {
  en: {
    searchPlaceholder: 'Search disease, doctors, treatment…',
    searchAria: 'Search doctors, specialties, and cities',
    citySelect: 'Select city',
    cityPanelTitle: 'Your city',
    cityFilterPlaceholder: 'Filter cities…',
    bookFree: 'Book appointment',
    forPatients: 'For patients',
    ourCompany: 'Our company',
    language: 'Language',
    langEnglish: 'English',
    langHindi: 'हिन्दी',
    bookAppointment: 'Book appointment',
    myAppointments: 'My appointments',
    ourDoctorsDirectory: 'Our doctors',
    adminLogin: 'Admin login',
    faqs: 'FAQs',
    home: 'Home',
    providerPortal: 'Provider portal',
    popularHeading: 'Popular',
    doctorsHeading: 'Doctors',
    specialtiesHeading: 'Specialties',
    citiesHeading: 'Cities',
    quickHeading: 'Quick links',
    noResults: 'No matches — try another name or specialty.',
    selectYourCity: 'Select your city',
    searchByCity: 'Search by city',
    popularCitiesTitle: 'Popular cities',
    otherCitiesTitle: 'Other cities',
    matchingCitiesTitle: 'Matching cities',
    noCityMatches: 'No cities match your search.',
  },
  hi: {
    searchPlaceholder: 'बीमारी, डॉक्टर, इलाज खोजें…',
    searchAria: 'डॉक्टर, विशेषज्ञता और शहर खोजें',
    citySelect: 'शहर चुनें',
    cityPanelTitle: 'आपका शहर',
    cityFilterPlaceholder: 'शहर फ़िल्टर करें…',
    bookFree: 'मुफ़्त अपॉइंटमेंट',
    forPatients: 'मरीज़ों के लिए',
    ourCompany: 'हमारी कंपनी',
    language: 'भाषा',
    langEnglish: 'English',
    langHindi: 'हिन्दी',
    bookAppointment: 'अपॉइंटमेंट बुक करें',
    myAppointments: 'मेरी अपॉइंटमेंट',
    ourDoctorsDirectory: 'हमारे डॉक्टर',
    adminLogin: 'एडमिन लॉगिन',
    faqs: 'सामान्य प्रश्न',
    home: 'होम',
    providerPortal: 'प्रदाता पोर्टल',
    popularHeading: 'लोकप्रिय',
    doctorsHeading: 'डॉक्टर',
    specialtiesHeading: 'विशेषताएँ',
    citiesHeading: 'शहर',
    quickHeading: 'त्वरित लिंक',
    noResults: 'कोई परिणाम नहीं — दूसरा शब्द आज़माएँ।',
    selectYourCity: 'अपना शहर चुनें',
    searchByCity: 'शहर से खोजें',
    popularCitiesTitle: 'लोकप्रिय शहर',
    otherCitiesTitle: 'अन्य शहर',
    matchingCitiesTitle: 'मिलते शहर',
    noCityMatches: 'कोई शहर नहीं मिला।',
  },
}

interface LocaleContextValue {
  locale: AppLocale
  setLocale: (next: AppLocale) => void
  nav: (typeof NAV_LABELS)['en']
}

const LocaleContext = createContext<LocaleContextValue | null>(null)

function readStoredLocale(): AppLocale {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (v === 'hi' || v === 'en') return v
  } catch {
    /* ignore */
  }
  return 'en'
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<AppLocale>(() =>
    typeof window !== 'undefined' ? readStoredLocale() : 'en',
  )

  const setLocale = useCallback((next: AppLocale) => {
    setLocaleState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next === 'hi' ? 'hi' : 'en'
    }
  }, [])

  useEffect(() => {
    const initial = readStoredLocale()
    document.documentElement.lang = initial === 'hi' ? 'hi' : 'en'
  }, [])

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      nav: NAV_LABELS[locale],
    }),
    [locale, setLocale],
  )

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
}

export function useLocale() {
  const ctx = useContext(LocaleContext)
  if (!ctx) {
    throw new Error('useLocale must be used within LocaleProvider')
  }
  return ctx
}

/** Safe for components outside provider (falls back to English). */
export function useLocaleOptional(): LocaleContextValue {
  const ctx = useContext(LocaleContext)
  return (
    ctx ?? {
      locale: 'en' as const,
      setLocale: () => {},
      nav: NAV_LABELS.en,
    }
  )
}
