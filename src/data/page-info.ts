import type { PageKey } from './navigation';
import { siteName } from './site';

interface PageInfo {
  title: string;
  description: string;
  type: string;
  photo: string;
  headline: string[];
  alt: string;
}

export const pageInfo: Record<PageKey, PageInfo> = {
  home: {
    title: `${siteName} | Primary & Specialist Care for Families`,
    description: `Explore primary care, cardiology, pediatrics and women's health at ${siteName}. Meet our specialists and learn what to expect at your visit.`,
    type: 'WebPage',
    photo: 'family-consultation.jpg',
    headline: ['Healthcare', 'redefined', 'by trust.'],
    alt: 'A doctor talking with a mother and daughter during a family consultation.',
  },
  about: {
    title: `About ${siteName} | Our Clinic & Medical Team`,
    description: `Meet the medical team at ${siteName} and see how our physicians work together to provide preventive care, consultations and follow-up visits.`,
    type: 'AboutPage',
    photo: 'appointment-doctor.jpg',
    headline: ['Meet the', 'people behind', 'your care.'],
    alt: 'A smiling member of the clinic team in a white coat.',
  },
  services: {
    title: `Medical Services & Departments | ${siteName}`,
    description: `Compare primary care, cardiology, pediatrics and women's health services at ${siteName}, including visit lengths, specialists and appointment steps.`,
    type: 'CollectionPage',
    photo: 'services/cardiology.jpg',
    headline: ['Complete care', 'under one', 'roof.'],
    alt: 'A cardiologist explaining heart health with an anatomical model.',
  },
  gallery: {
    title: `Clinic Photo Gallery | Inside ${siteName}`,
    description: `Take a photo tour of ${siteName}. Browse our consultation rooms, specialist departments and portraits of the physicians who care for families.`,
    type: 'ImageGallery',
    photo: 'services/pediatrics.jpg',
    headline: ['A closer look', 'inside our', 'clinic.'],
    alt: 'A pediatrician greeting a child during a clinic visit.',
  },
};
