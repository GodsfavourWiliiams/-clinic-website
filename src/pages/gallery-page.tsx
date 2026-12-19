import { AnimatePresence, motion } from 'framer-motion';
import FilterTabs from '../components/filter-tabs';
import { useMotionAllowed } from '../motion/preferences';
import { collectionMotion, dialogMotion, overlayMotion } from '../motion/transitions';
import { siteName } from '../data/site';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CTA_DOCTOR_IMAGE, DOCTORS, HERO_IMAGE, SERVICES } from '../data/clinic-data';

type GalleryCategory = 'all' | 'patient-care' | 'departments' | 'specialists';

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  spanClass: string;
  portraitMode?: boolean;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-hero',
    src: HERO_IMAGE,
    alt: 'Physician reviewing a care plan with a smiling mother and young daughter',
    title: 'Family Consultation Wing',
    category: 'patient-care',
    categoryLabel: 'Patient Care',
    spanClass: 'md:col-span-2 md:row-span-2 aspect-[16/10] md:aspect-auto md:min-h-[420px]',
  },
  {
    id: 'gal-primary',
    src: SERVICES[0].image,
    alt: SERVICES[0].imageAlt,
    title: 'Primary Care Suite',
    category: 'departments',
    categoryLabel: 'Departments',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-cardiology',
    src: SERVICES[1].image,
    alt: SERVICES[1].imageAlt,
    title: 'Cardiology Consultation',
    category: 'departments',
    categoryLabel: 'Departments',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-pediatrics',
    src: SERVICES[2].image,
    alt: SERVICES[2].imageAlt,
    title: 'Pediatric Care Room',
    category: 'patient-care',
    categoryLabel: 'Patient Care',
    spanClass: 'md:col-span-2 aspect-[16/10]',
  },
  {
    id: 'gal-womens',
    src: SERVICES[3].image,
    alt: SERVICES[3].imageAlt,
    title: "Women's Health Clinic",
    category: 'departments',
    categoryLabel: 'Departments',
    spanClass: 'aspect-[4/3]',
  },
  {
    id: 'gal-corridor',
    src: CTA_DOCTOR_IMAGE,
    alt: `Smiling physician standing in the sunlit glass corridor of ${siteName}`,
    title: 'Main Clinic Atrium',
    category: 'patient-care',
    categoryLabel: 'Patient Care',
    spanClass: 'md:col-span-2 aspect-[16/9]',
  },
  ...DOCTORS.map((doc) => ({
    id: `gal-${doc.id}`,
    src: doc.image,
    alt: doc.imageAlt,
    title: `${doc.name} · ${doc.role}`,
    category: 'specialists' as const,
    categoryLabel: 'Specialists',
    spanClass: 'aspect-[4/4.3]',
    portraitMode: true,
  })),
];

const FILTERS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Photos' },
  { id: 'patient-care', label: 'Patient Care' },
  { id: 'departments', label: 'Departments' },
  { id: 'specialists', label: 'Specialists' },
];

export default function GalleryPage() {
  const enabled = useMotionAllowed();
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'all' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div className="w-full bg-canvas">
      <section data-hero className="relative w-full bg-canvas">
        <div
          className="absolute inset-x-0 top-0 h-[150px] bg-gradient-to-b from-[#c2d3d7] via-[#c2d3d7]/65 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 w-[90%] max-w-350 mx-auto pb-10">
          <div className="rounded-[34px] sm:rounded-[42px] bg-gradient-to-br from-[#dce9ee] via-[#e7f1f4] to-[#cfe1ea] px-7 sm:px-12 lg:px-16 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-[600px]">
              <span className="inline-flex items-center rounded-full border border-[#225056]/55 px-4 py-1 text-[11px] font-medium tracking-[0.04em] text-[#1d4a50] mb-5">
                GALLERY
              </span>
              <h1 className="hero-line font-display text-[38px] sm:text-[50px] lg:text-[58px] font-medium tracking-[-0.03em] leading-[1.05] text-[#173f46]">
                Inside {siteName}
              </h1>
              <p className="hero-copy mt-4 text-[16px] sm:text-[17.5px] leading-[1.6] text-[#3a5459] max-w-[500px]">
                A glimpse into our calm consultation rooms, diagnostic suites, and the specialists
                caring for families every day.
              </p>
            </div>

            <FilterTabs options={FILTERS} selected={filter} onChange={setFilter} />
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 lg:px-14 py-8 sm:py-14">
        <div className="max-w-[1260px] mx-auto relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {visibleItems.map((item, idx) => (
              <motion.button
                {...collectionMotion(enabled, idx)}
                whileTap={enabled ? { scale: 0.975 } : undefined}
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className={[
                  'group relative overflow-hidden rounded-[26px] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2',
                  item.portraitMode
                    ? 'bg-gradient-to-b from-[#eef5f6] to-[#e2ecef] p-4 flex flex-col justify-between'
                    : 'bg-[#d4e3e7]',
                  filter === 'all' ? item.spanClass : 'aspect-[4/3]',
                ].join(' ')}
              >
                {item.portraitMode ? (
                  <>
                    <div className="flex-1 flex items-end justify-center overflow-hidden">
                      <img
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        src={item.src}
                        alt={item.alt}
                        className="w-full h-full object-contain object-bottom mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="pt-3 flex items-center justify-between gap-2">
                      <p className="font-display text-[15px] font-medium text-[#182e32] truncate">
                        {item.title}
                      </p>
                      <span className="text-[12px] text-[#556f74] shrink-0">
                        {item.categoryLabel}
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <img
                      loading={idx < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      src={item.src}
                      alt={item.alt}
                      className="w-full h-full object-cover object-[center_20%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#122e33]/72 via-[#122e33]/10 to-transparent opacity-85 group-hover:opacity-100 transition-opacity" />
                    <div className="absolute bottom-4 left-5 right-5 text-white">
                      <p className="text-[12px] text-white/80">{item.categoryLabel}</p>
                      <p className="font-display text-[17px] sm:text-[18.5px] font-medium leading-snug mt-0.5">
                        {item.title}
                      </p>
                    </div>
                  </>
                )}
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </section>

      <AnimatePresence>
        {activePhoto && (
          <motion.div
            data-lenis-prevent
            {...overlayMotion(enabled)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-[#0b1f23]/82 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.title}
            onClick={() => setLightboxIndex(null)}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close photo viewer"
              className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/90 text-[#16363c] hover:bg-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {visibleItems.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
                    );
                  }}
                  className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-[#16363c] hover:bg-white items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev + 1) % visibleItems.length
                    );
                  }}
                  className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/90 text-[#16363c] hover:bg-white items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <motion.div
              {...dialogMotion(enabled)}
              className="relative max-w-[920px] w-full rounded-[26px] overflow-hidden bg-canvas shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className={[
                  'relative w-full max-h-[72vh] overflow-hidden flex items-center justify-center',
                  activePhoto.portraitMode ? 'bg-[#eef5f6] pt-6' : 'bg-[#122e33]',
                ].join(' ')}
              >
                <AnimatePresence initial={false} mode="popLayout">
                  <motion.img
                    key={activePhoto.id}
                    initial={enabled ? { x: 36, opacity: 0, scale: 1.05 } : false}
                    animate={{ x: 0, opacity: 1, scale: 1 }}
                    exit={enabled ? { x: -40, opacity: 0 } : undefined}
                    transition={{ duration: enabled ? 0.32 : 0 }}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    className={
                      activePhoto.portraitMode
                        ? 'max-h-[65vh] object-contain mix-blend-multiply'
                        : 'w-full max-h-[72vh] object-cover'
                    }
                  />
                </AnimatePresence>
              </div>
              <div className="px-6 py-4 flex items-center justify-between gap-4">
                <div>
                  <p className="font-display text-[17px] font-medium text-slate-ink">
                    {activePhoto.title}
                  </p>
                  <p className="text-[12.5px] text-[#5c7377]">{activePhoto.categoryLabel}</p>
                </div>
                <span className="text-[12.5px] text-[#6b8084] tabular-nums">
                  {(lightboxIndex ?? 0) + 1} / {visibleItems.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
