/**
 * Marketing navbar dropdown items (demo destinations — align with product when live).
 */
export interface MarketingNavMenuItem {
  label: string;
  /** In-app route (React Router) */
  to?: string;
  /** URL hash only, with pathname `/` */
  hash?: string;
  /** Opens in new tab */
  externalHref?: string;
}

/** “For patients” menu — matches reference layout. */
export const NAV_FOR_PATIENT_ITEMS: readonly MarketingNavMenuItem[] = [
  { label: "CoWIN", externalHref: "https://www.cowin.gov.in/" },
  { label: "No Cost Emi", hash: "about" },
  { label: "Ask a Question", hash: "faq" },
];

/** “Our company” menu. */
export const NAV_OUR_COMPANY_ITEMS: readonly MarketingNavMenuItem[] = [
  { label: "Partner With Us", hash: "about" },
  { label: "Doctor Onboarding", to: "/admin" },
  { label: "Media Coverage", hash: "about" },
  { label: "Careers", hash: "about" },
];
