import { AnimatePresence, motion } from 'framer-motion';
import { dialogMotion, overlayMotion } from '../motion/transitions';
import { useMotionAllowed } from '../motion/preferences';
import { siteName } from '../data/site';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DOCTORS, HERO_IMAGE } from '../data/clinic-data';
import ClinicStats from './clinic-stats';

interface WhoWeAreSectionProps {
  onBookClick: () => void;
}

const PEBBLE_VIDEO_CARD =
  'M 58,8 C 26,6 10,28 8,64 L 6,132 C 5,168 25,188 60,189 L 138,189 C 184,189 212,162 212,116 L 210,74 C 208,36 188,22 152,18 Z';

export default function WhoWeAreSection({ onBookClick }: WhoWeAreSectionProps) {
  const enabled = useMotionAllowed();
  const [showIntroModal, setShowIntroModal] = useState(false);

  useEffect(() => {
    if (!showIntroModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowIntroModal(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showIntroModal]);

  return (
    <section id="about" className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 lg:py-28 bg-canvas">
      <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-12 lg:gap-20 items-center">
        <ClinicStats />

        <div className="flex flex-col justify-between gap-12 sm:gap-16">
          <div className="flex items-start justify-between gap-4">
            <h2
              data-heading
              className="font-display text-[36px] sm:text-[46px] lg:text-[50px] font-normal tracking-[-0.025em] leading-[1.08] text-[#171f21] text-balance max-w-[420px]"
            >
              Caring Beyond
              <br />
              Treatment
            </h2>
            <span className="inline-flex items-center rounded-full border border-[#225056]/60 px-4 py-1 text-[11px] font-medium tracking-[0.04em] text-[#1d4a50] whitespace-nowrap shrink-0 mt-2">
              WHO WE ARE
            </span>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 sm:gap-12">
            <button
              type="button"
              onClick={() => setShowIntroModal(true)}
              data-clinic-card
              aria-label="Watch clinic introduction"
              className="group relative w-[205px] h-[186px] shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine rounded-[36px]"
            >
              <svg
                viewBox="0 0 220 200"
                className="w-full h-full drop-shadow-[0_10px_24px_rgba(20,58,64,0.07)]"
                aria-hidden="true"
              >
                <defs>
                  <clipPath id="who-pebble-svg-clip">
                    <path d={PEBBLE_VIDEO_CARD} />
                  </clipPath>
                  <linearGradient id="who-team-bg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#e9eded" />
                    <stop offset="100%" stopColor="#dee3e4" />
                  </linearGradient>
                </defs>
                <path d={PEBBLE_VIDEO_CARD} fill="url(#who-team-bg)" />
                <g clipPath="url(#who-pebble-svg-clip)">
                  <image
                    href={DOCTORS[0].image}
                    x="2"
                    y="54"
                    width="96"
                    height="138"
                    preserveAspectRatio="xMidYMin slice"
                    style={{ mixBlendMode: 'multiply' }}
                  />
                  <image
                    href={DOCTORS[3].image}
                    x="118"
                    y="52"
                    width="96"
                    height="140"
                    preserveAspectRatio="xMidYMin slice"
                    style={{ mixBlendMode: 'multiply' }}
                  />
                  <image
                    href={DOCTORS[2].image}
                    x="44"
                    y="16"
                    width="132"
                    height="178"
                    preserveAspectRatio="xMidYMin slice"
                    style={{ mixBlendMode: 'multiply' }}
                  />
                </g>
              </svg>

              <span className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full transition-transform duration-200 group-hover:scale-110">
                  <Play
                    className="w-11 h-11 text-[#215157] fill-[#215157] drop-shadow-[0_4px_12px_rgba(18,52,58,0.28)] stroke-[3] stroke-[#215157]"
                    strokeLinejoin="round"
                  />
                </span>
              </span>
            </button>

            <div data-copy className="flex flex-col items-start gap-6 max-w-[390px]">
              <p className="text-[15.5px] leading-[1.65] text-[#2f3d40]">
                We combine medical expertise with a patient-first philosophy, delivering preventive,
                diagnostic, and specialized healthcare through a seamless and welcoming experience.
              </p>

              <button
                type="button"
                onClick={onBookClick}
                className="group inline-flex items-center gap-3.5 rounded-full bg-[#224f55] hover:bg-[#193d42] pl-6 pr-2.5 py-2.5 text-[14px] font-medium text-white transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2"
              >
                <span>Book Appointment</span>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-pine transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showIntroModal && (
          <motion.div
            data-lenis-prevent
            {...overlayMotion(enabled)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0d2428]/60 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`Inside ${siteName} Clinic Overview`}
            onClick={() => setShowIntroModal(false)}
          >
            <motion.div
              {...dialogMotion(enabled)}
              className="relative w-full max-w-[680px] max-h-[90svh] overflow-y-auto rounded-[28px] bg-canvas shadow-[0_24px_70px_rgba(12,38,42,0.3)] overflow-x-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setShowIntroModal(false)}
                aria-label="Close clinic overview"
                className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-pine hover:bg-white shadow-sm cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="relative h-64 sm:h-72 bg-[#d4e6ea]">
                <img
                  loading="lazy"
                  decoding="async"
                  src={HERO_IMAGE}
                  alt={`${siteName} physicians greeting a family in the clinic`}
                  className="w-full h-full object-cover object-[center_20%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#123338]/75 via-[#123338]/20 to-transparent" />
                <div className="absolute bottom-5 left-6 right-6 text-white">
                  <p className="text-[12px] font-medium text-[#d5e9ed] mb-1">
                    Inside {siteName} · Patient-First Care
                  </p>
                  <h3 className="font-display text-[26px] sm:text-[30px] font-medium leading-tight">
                    15+ Years of Calm, Coordinated Care
                  </h3>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <p className="text-[14.5px] leading-relaxed text-[#42585c] max-w-[400px]">
                  More than 40 specialists across primary care, cardiology, pediatrics, and women’s
                  health collaborate under one roof so every visit stays clear, unhurried, and
                  personal.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setShowIntroModal(false);
                    onBookClick();
                  }}
                  className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#224f55] hover:bg-[#193d42] pl-5 pr-2 py-2 text-[13.5px] font-medium text-white shrink-0 transition-colors cursor-pointer"
                >
                  <span>Schedule Visit</span>
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white text-pine">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
