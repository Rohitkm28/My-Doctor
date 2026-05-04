import { distanceKm } from '../lib/geo'

export const DOCTOR_CATEGORIES = [
  { id: 'general', label: 'General / family' },
  { id: 'pediatrics', label: 'Pediatrics' },
  { id: 'cardiology', label: 'Cardiology' },
  { id: 'dermatology', label: 'Dermatology' },
  { id: 'orthopedics', label: 'Orthopedics' },
  { id: 'neurology', label: 'Neurology' },
  { id: 'ent', label: 'ENT' },
  { id: 'ophthalmology', label: 'Eye care' },
  { id: 'gynecology', label: 'Gynecology' },
  { id: 'psychiatry', label: 'Mental health' },
  { id: 'urology', label: 'Urology' },
  { id: 'endocrinology', label: 'Diabetes & hormones' },
  { id: 'gastroenterology', label: 'Digestive health' },
  { id: 'pulmonology', label: 'Lungs & chest' },
  { id: 'oncology', label: 'Cancer care' },
  { id: 'nephrology', label: 'Kidney (nephrology)' },
  { id: 'rheumatology', label: 'Rheumatology & joints' },
  { id: 'dentistry', label: 'Dental' },
  { id: 'physiotherapy', label: 'Physiotherapy' },
  { id: 'general_surgery', label: 'General surgery' },
] as const

export type DoctorCategoryId = (typeof DOCTOR_CATEGORIES)[number]['id']

export interface DemoDoctor {
  id: string
  name: string
  title: string
  categoryId: DoctorCategoryId
  city: string
  lat: number
  lng: number
  blurb: string
}

export const DEMO_DOCTORS: readonly DemoDoctor[] = [
  {
    id: 'dr-rao',
    name: 'Dr. Ananya Rao',
    title: 'MD, Family medicine',
    categoryId: 'general',
    city: 'Noida',
    lat: 28.54,
    lng: 77.39,
    blurb: 'Preventive care, chronic disease follow-up, and same-week visits.',
  },
  {
    id: 'dr-khan',
    name: 'Dr. Imran Khan',
    title: 'MD, Pediatrics',
    categoryId: 'pediatrics',
    city: 'Noida',
    lat: 28.52,
    lng: 77.42,
    blurb: 'Vaccinations, growth checks, and childhood illness.',
  },
  {
    id: 'dr-menon',
    name: 'Dr. Priya Menon',
    title: 'DM, Cardiology',
    categoryId: 'cardiology',
    city: 'New Delhi',
    lat: 28.62,
    lng: 77.21,
    blurb: 'Hypertension, palpitations, and post-hospital follow-up.',
  },
  {
    id: 'dr-singh',
    name: 'Dr. Harpreet Singh',
    title: 'MS, Orthopedics',
    categoryId: 'orthopedics',
    city: 'Ghaziabad, UP',
    lat: 28.67,
    lng: 77.45,
    blurb: 'Sports injuries, joint pain, and fracture recovery.',
  },
  {
    id: 'dr-patel',
    name: 'Dr. Meera Patel',
    title: 'MD, Dermatology',
    categoryId: 'dermatology',
    city: 'Gurugram, HR',
    lat: 28.46,
    lng: 77.03,
    blurb: 'Skin checks, acne, eczema, and procedural consults.',
  },
  {
    id: 'dr-verma',
    name: 'Dr. Ravi Verma',
    title: 'MD, Family medicine',
    categoryId: 'general',
    city: 'Faridabad, HR',
    lat: 28.41,
    lng: 77.32,
    blurb: 'Evening slots, travel medicine, and senior care planning.',
  },
  {
    id: 'dr-iyer',
    name: 'Dr. Lakshmi Iyer',
    title: 'DM, Neurology',
    categoryId: 'neurology',
    city: 'Bengaluru, KA',
    lat: 12.98,
    lng: 77.59,
    blurb: 'Headaches, seizures, neuropathy, and stroke follow-up.',
  },
  {
    id: 'dr-nair',
    name: 'Dr. Suresh Nair',
    title: 'MS, ENT',
    categoryId: 'ent',
    city: 'Bengaluru, KA',
    lat: 12.95,
    lng: 77.62,
    blurb: 'Sinus issues, hearing loss, and tonsil or throat concerns.',
  },
  {
    id: 'dr-reddy',
    name: 'Dr. Kavya Reddy',
    title: 'MD, Ophthalmology',
    categoryId: 'ophthalmology',
    city: 'Hyderabad, TS',
    lat: 17.39,
    lng: 78.49,
    blurb: 'Vision checks, dry eye, glaucoma screening, and referrals.',
  },
  {
    id: 'dr-joshi',
    name: 'Dr. Neha Joshi',
    title: 'MD, Gynecology',
    categoryId: 'gynecology',
    city: 'Pune, MH',
    lat: 18.53,
    lng: 73.86,
    blurb: 'Women’s health, prenatal visits, and menstrual disorders.',
  },
  {
    id: 'dr-bose',
    name: 'Dr. Arindam Bose',
    title: 'MD, Psychiatry',
    categoryId: 'psychiatry',
    city: 'Kolkata, WB',
    lat: 22.57,
    lng: 88.36,
    blurb: 'Anxiety, depression, sleep, and medication management.',
  },
  {
    id: 'dr-kapoor',
    name: 'Dr. Vikram Kapoor',
    title: 'MCh, Urology',
    categoryId: 'urology',
    city: 'New Delhi',
    lat: 28.6,
    lng: 77.25,
    blurb: 'Kidney stones, prostate concerns, and minimally invasive options.',
  },
  {
    id: 'dr-sharma',
    name: 'Dr. Divya Sharma',
    title: 'DM, Endocrinology',
    categoryId: 'endocrinology',
    city: 'Jaipur, RJ',
    lat: 26.92,
    lng: 75.79,
    blurb: 'Diabetes, thyroid disorders, and metabolic health.',
  },
  {
    id: 'dr-agarwal',
    name: 'Dr. Rohit Agarwal',
    title: 'DM, Gastroenterology',
    categoryId: 'gastroenterology',
    city: 'Mumbai, MH',
    lat: 19.08,
    lng: 72.88,
    blurb: 'Acid reflux, IBS, liver health, and endoscopy planning.',
  },
  {
    id: 'dr-mishra',
    name: 'Dr. Pooja Mishra',
    title: 'DM, Pulmonology',
    categoryId: 'pulmonology',
    city: 'Lucknow, UP',
    lat: 26.85,
    lng: 80.95,
    blurb: 'Asthma, COPD, cough, and sleep-related breathing issues.',
  },
  {
    id: 'dr-desai',
    name: 'Dr. Karan Desai',
    title: 'DM, Medical oncology',
    categoryId: 'oncology',
    city: 'Ahmedabad, GJ',
    lat: 23.03,
    lng: 72.58,
    blurb: 'Treatment planning, second opinions, and supportive care.',
  },
  {
    id: 'dr-thomas',
    name: 'Dr. Elsy Thomas',
    title: 'MD, Pediatrics',
    categoryId: 'pediatrics',
    city: 'Kochi, KL',
    lat: 9.94,
    lng: 76.27,
    blurb: 'Newborn follow-up, feeding issues, and adolescent health.',
  },
  {
    id: 'dr-gupta',
    name: 'Dr. Manish Gupta',
    title: 'MD, Cardiology',
    categoryId: 'cardiology',
    city: 'Chandigarh',
    lat: 30.74,
    lng: 76.78,
    blurb: 'Chest pain evaluation, cholesterol, and cardiac rehab planning.',
  },
  {
    id: 'dr-fernandes',
    name: 'Dr. Clara Fernandes',
    title: 'MD, Dermatology',
    categoryId: 'dermatology',
    city: 'Mumbai, MH',
    lat: 19.05,
    lng: 72.85,
    blurb: 'Hair loss, psoriasis, and cosmetic dermatology consults.',
  },
  {
    id: 'dr-yadav',
    name: 'Dr. Sanjay Yadav',
    title: 'MS, Orthopedics',
    categoryId: 'orthopedics',
    city: 'Indore, MP',
    lat: 22.72,
    lng: 75.86,
    blurb: 'Back pain, arthritis, and post-injury mobility recovery.',
  },
  {
    id: 'dr-sen',
    name: 'Dr. Amit Sen',
    title: 'DM, Nephrology',
    categoryId: 'nephrology',
    city: 'Chennai, TN',
    lat: 13.09,
    lng: 80.27,
    blurb: 'Chronic kidney disease, dialysis planning, and transplant work-up.',
  },
  {
    id: 'dr-bhatt',
    name: 'Dr. Kavita Bhatt',
    title: 'DM, Rheumatology',
    categoryId: 'rheumatology',
    city: 'New Delhi',
    lat: 28.61,
    lng: 77.23,
    blurb: 'Arthritis, lupus, autoimmune disease, and joint pain clinics.',
  },
  {
    id: 'dr-philip',
    name: 'Dr. Renju Philip',
    title: 'BDS, MDS, Prosthodontics',
    categoryId: 'dentistry',
    city: 'Bengaluru, KA',
    lat: 12.99,
    lng: 77.57,
    blurb: 'Restorative dentistry, implants, and bite-related jaw pain.',
  },
  {
    id: 'dr-ahmed',
    name: 'Dr. Zara Ahmed',
    title: 'MPTh, Sports physiotherapy',
    categoryId: 'physiotherapy',
    city: 'Hyderabad, TS',
    lat: 17.4,
    lng: 78.47,
    blurb: 'Post-surgery rehab, sports injuries, and ergonomic strain.',
  },
  {
    id: 'dr-kulkarni',
    name: 'Dr. Sameer Kulkarni',
    title: 'MS, General surgery',
    categoryId: 'general_surgery',
    city: 'Pune, MH',
    lat: 18.51,
    lng: 73.85,
    blurb: 'Hernia, gallbladder, and minimally invasive abdominal surgery consults.',
  },
  {
    id: 'dr-hussain',
    name: 'Dr. Farah Hussain',
    title: 'MD, Family medicine',
    categoryId: 'general',
    city: 'Patna, BR',
    lat: 25.59,
    lng: 85.14,
    blurb: 'Travel vaccines, diabetes screening, and coordinated referrals.',
  },
  {
    id: 'dr-das',
    name: 'Dr. Indrani Das',
    title: 'MD, Pulmonology',
    categoryId: 'pulmonology',
    city: 'Guwahati, AS',
    lat: 26.14,
    lng: 91.74,
    blurb: 'Allergic rhinitis overlap, TB follow-up, and spirometry interpretation.',
  },
  {
    id: 'dr-malik',
    name: 'Dr. Omar Malik',
    title: 'MS, ENT',
    categoryId: 'ent',
    city: 'Noida, UP',
    lat: 28.53,
    lng: 77.38,
    blurb: 'Voice disorders, allergy-related sinus pressure, and pediatric ENT.',
  },
] as const

export interface DoctorRankOptions {
  referenceLat: number | null
  referenceLng: number | null
  categoryId: DoctorCategoryId | 'all'
  nearMeOnly: boolean
  nearMeRadiusKm: number
}

export function rankDoctors(opts: DoctorRankOptions): DemoDoctor[] {
  let list = [...DEMO_DOCTORS]

  if (opts.categoryId !== 'all') {
    list = list.filter((d) => d.categoryId === opts.categoryId)
  }

  const hasRef =
    opts.referenceLat != null &&
    opts.referenceLng != null &&
    !Number.isNaN(opts.referenceLat) &&
    !Number.isNaN(opts.referenceLng)

  const withDistance = list.map((d) => ({
    doctor: d,
    km: hasRef
      ? distanceKm(opts.referenceLat!, opts.referenceLng!, d.lat, d.lng)
      : (null as number | null),
  }))

  if (opts.nearMeOnly && hasRef) {
    return withDistance
      .filter((x) => x.km != null && x.km <= opts.nearMeRadiusKm)
      .sort((a, b) => (a.km ?? 0) - (b.km ?? 0))
      .map((x) => x.doctor)
  }

  return withDistance
    .sort((a, b) => {
      if (a.km != null && b.km != null) return a.km - b.km
      if (a.km != null) return -1
      if (b.km != null) return 1
      return a.doctor.name.localeCompare(b.doctor.name)
    })
    .map((x) => x.doctor)
}

export function getDoctorById(id: string): DemoDoctor | undefined {
  return DEMO_DOCTORS.find((d) => d.id === id)
}
