import { siteName } from './site';
import danielFoster from '../assets/images/doctors/daniel-foster.jpg';
import ethanBrooks from '../assets/images/doctors/ethan-brooks.jpg';
import oliviaBennett from '../assets/images/doctors/olivia-bennett.jpg';
import sophiaReed from '../assets/images/doctors/sophia-reed.jpg';
import cardiology from '../assets/images/services/cardiology.jpg';
import pediatrics from '../assets/images/services/pediatrics.jpg';
import primaryCare from '../assets/images/services/primary-care.jpg';
import womensHealth from '../assets/images/services/womens-health.jpg';

export { default as CTA_DOCTOR_IMAGE } from '../assets/images/appointment-doctor.jpg';
export { default as HERO_IMAGE } from '../assets/images/family-consultation.jpg';

interface StatItem {
  position: 'top' | 'middle' | 'bottom';
  value: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  extendedDescription: string;
  highlights: string[];
  typicalVisit: string;
  leadDoctor: string;
  image: string;
  imageAlt: string;
  layout: 'image-left' | 'image-right';
  theme: 'dark' | 'light';
}

export interface StoryItem {
  id: string;
  quote: string;
  patientName: string;
  department: string;
  visitDate: string;
}

export interface DoctorItem {
  id: string;
  name: string;
  role: string;
  department: string;
  experience: string;
  education: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export interface AppointmentRecord {
  id: string;
  fullName: string;
  email: string;
  date: string;
  department?: string;
  createdAt: string;
}

export const CLINIC_STATS: StatItem[] = [
  {
    position: 'top',
    value: '15+',
    label: 'Years of Care',
  },
  {
    position: 'middle',
    value: '25K+',
    label: 'Patients Treated',
  },
  {
    position: 'bottom',
    value: '40+',
    label: 'Medical Experts',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'primary-care',
    title: 'Primary Care',
    description:
      'Routine checkups, preventive care, and personalized health plans for individuals and families.',
    extendedDescription:
      'Our primary care physicians serve as your long-term health partners—combining comprehensive annual physicals, early diagnostics, immunizations, and chronic condition management in one calm clinic.',
    highlights: [
      'Same-week preventive checkups & lab panels',
      'Personalized chronic care & medication review',
      'Vaccinations, screenings, and travel health guidance',
      'Direct follow-up messaging with your assigned physician',
    ],
    typicalVisit: '30–45 min consultation',
    leadDoctor: 'Dr. Daniel Foster',
    image: primaryCare,
    imageAlt:
      'Primary care physician speaking warmly with a smiling young patient during a checkup',
    layout: 'image-left',
    theme: 'dark',
  },
  {
    id: 'cardiology',
    title: 'Cardiology',
    description: 'Advanced heart screening, diagnostics, and long-term cardiovascular treatment.',
    extendedDescription:
      'From preventive lipid and blood pressure evaluations to echocardiography and tailored recovery plans, our cardiology team combines modern imaging with clear, reassuring guidance at every step.',
    highlights: [
      'Digital ECG, stress testing, and echocardiography',
      'Cholesterol, hypertension, and arrhythmia care',
      'Preventive cardiac risk assessments',
      'Coordinated recovery and lifestyle planning',
    ],
    typicalVisit: '45–60 min consultation',
    leadDoctor: 'Dr. Ethan Brooks',
    image: cardiology,
    imageAlt: 'Cardiologist explaining heart health with an anatomical heart model',
    layout: 'image-right',
    theme: 'light',
  },
  {
    id: 'pediatrics',
    title: 'Pediatrics',
    description: 'Gentle and specialized care designed for infants, children, and teenagers.',
    extendedDescription:
      'Every pediatric room is designed to put children and parents at ease. We provide attentive newborn care, developmental tracking, school physicals, and responsive sick-child visits.',
    highlights: [
      'Newborn wellness checks & milestone tracking',
      'Childhood immunization schedules & records',
      'Same-day sick visits & allergy support',
      'Sports physicals and adolescent wellness',
    ],
    typicalVisit: '30 min family visit',
    leadDoctor: 'Dr. Sophia Reed',
    image: pediatrics,
    imageAlt: 'Pediatrician giving a high-five to a smiling young girl with her mother',
    layout: 'image-left',
    theme: 'dark',
  },
  {
    id: 'womens-health',
    title: "Women's Health",
    description:
      'Comprehensive gynecology, maternity, and wellness services tailored to every stage of life.',
    extendedDescription:
      'Dedicated physicians offering respectful, evidence-based care covering preventive screenings, prenatal and postnatal guidance, hormonal balance, and long-term wellness consultations.',
    highlights: [
      'Annual gynecological exams & preventive screenings',
      'Prenatal, maternity, and postpartum support',
      'Hormonal, fertility, and menopause consultations',
      'Integrated bone density and nutritional counseling',
    ],
    typicalVisit: '40–50 min consultation',
    leadDoctor: 'Dr. Olivia Bennett',
    image: womensHealth,
    imageAlt: 'Female physician in blue scrubs consulting warmly with a smiling woman patient',
    layout: 'image-right',
    theme: 'light',
  },
];

export const PATIENT_STORIES: StoryItem[] = [
  {
    id: 'story-1',
    quote:
      'The doctors took time to explain everything clearly. From consultation to treatment, the experience felt professional and reassuring.',
    patientName: 'Claire Henderson',
    department: 'Primary Care Patient',
    visitDate: 'November 2026',
  },
  {
    id: 'story-2',
    quote:
      'Dr. Brooks reviewed every heart scan with patience and built a clear plan that helped me get back to daily walks with total confidence.',
    patientName: 'Robert Callahan',
    department: 'Cardiology Patient',
    visitDate: 'October 2026',
  },
  {
    id: 'story-3',
    quote:
      'Our daughter actually looks forward to her pediatric checkups now. Every visit feels warm, unhurried, and genuinely thoughtful.',
    patientName: 'Hannah & David Morales',
    department: 'Pediatrics Family',
    visitDate: 'September 2026',
  },
];

export const DOCTORS: DoctorItem[] = [
  {
    id: 'ethan-brooks',
    name: 'Dr. Ethan Brooks',
    role: 'Cardiologist',
    department: 'Cardiology',
    experience: '12 years experience',
    education: 'MD, Johns Hopkins School of Medicine',
    bio: 'Specializes in preventive cardiology, diagnostic imaging, and long-term cardiovascular wellness plans focused on active recovery.',
    image: ethanBrooks,
    imageAlt: 'Portrait of Dr. Ethan Brooks, Cardiologist',
  },
  {
    id: 'sophia-reed',
    name: 'Dr. Sophia Reed',
    role: 'Pediatric Specialist',
    department: 'Pediatrics',
    experience: '9 years experience',
    education: 'MD, Stanford University School of Medicine',
    bio: 'Dedicated to gentle, family-centered care for infants, children, and teens, emphasizing calm communication and early prevention.',
    image: sophiaReed,
    imageAlt: 'Portrait of Dr. Sophia Reed, Pediatric Specialist',
  },
  {
    id: 'daniel-foster',
    name: 'Dr. Daniel Foster',
    role: 'General Physician',
    department: 'Primary Care',
    experience: '18 years experience',
    education: 'MD, Harvard Medical School',
    bio: 'Guides families through comprehensive primary care, annual screenings, and coordinated specialist referrals with clarity and empathy.',
    image: danielFoster,
    imageAlt: 'Portrait of Dr. Daniel Foster, General Physician',
  },
  {
    id: 'olivia-bennett',
    name: 'Dr. Olivia Bennett',
    role: 'Chief Medical Officer',
    department: "Women's Health",
    experience: '14 years experience',
    education: 'MD, Columbia University Vagelos College',
    bio: `Leads clinical quality across ${siteName} while specializing in comprehensive women’s health, preventive screening, and maternity care.`,
    image: oliviaBennett,
    imageAlt: 'Portrait of Dr. Olivia Bennett, Chief Medical Officer',
  },
];
