import { Stethoscope } from 'lucide-react';
import { HERO_IMAGE, type AppointmentRecord } from '../data/clinic-data';
import AppointmentForm from './appointment-form';

interface HeroSectionProps {
  selectedDepartment?: string;
  onBookingSuccess: (record: AppointmentRecord) => void;
}

export default function HeroSection({ selectedDepartment, onBookingSuccess }: HeroSectionProps) {
  return (
    <section data-hero id="top" className="relative w-full bg-canvas">
      <div
        className="absolute inset-x-0 top-0 h-[200px] sm:h-[240px] bg-gradient-to-b from-[#c2d3d7] via-[#c2d3d7]/70 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 w-[90%] max-w-350 mx-auto pb-6">
        <div className="relative w-full min-h-[700px] md:h-[calc(100svh-84px)] md:min-h-[660px] lg:h-[calc(100svh-88px)] lg:min-h-[720px] xl:min-h-[740px] rounded-[34px] sm:rounded-[40px] lg:rounded-[48px] overflow-hidden bg-[#c7dce6] flex flex-col justify-end md:block">
          <img
            fetchPriority="high"
            src={HERO_IMAGE}
            alt="Smiling doctor holding a clipboard talking warmly with a mother and young daughter"
            className="absolute inset-0 w-full h-full object-cover object-[69%_top] md:w-[83%] md:object-[79%_top] xl:object-[74%_top] md:mask-r-from-80% md:mask-r-to-100%"
          />

          <div
            className="absolute inset-0 bg-gradient-to-t from-[#18353a]/82 via-[#18353a]/75 to-[#173940]/10 md:to-transparent pointer-events-none md:from-[#1f3e44]/72 md:via-[#2b4d54]/18 md:w-[72%] md:mask-r-from-80% md:mask-r-to-100%"
            aria-hidden="true"
          />

          <div className="relative z-10 flex px-5 sm:px-7 pt-36 md:justify-end md:px-8 lg:px-10 xl:px-16 md:pt-10 lg:pt-14">
            <h1 className="font-display md:text-right text-[clamp(30px,8.8vw,52px)] md:text-[min(5vw,72px)] font-medium tracking-[-0.03em] leading-[1.04] text-white md:text-[#173f46] max-w-[460px]">
              <span className="hero-line">Healthcare </span>
              <span className="hero-line">Redefined </span>
              <span className="hero-line">by Trust</span>
            </h1>
          </div>

          <div className="hidden md:flex absolute md:bottom-36 md:left-7 lg:bottom-40 lg:left-10 xl:bottom-8 xl:left-[45%] z-20 items-center gap-2.5 rounded-[18px] bg-white/68 backdrop-blur-md border border-white/75 px-3.5 py-2.5 shadow-[0_8px_22px_rgba(18,52,58,0.12)]">
            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-pine shadow-[0_1px_4px_rgba(18,52,58,0.08)] shrink-0">
              <Stethoscope className="w-5 h-5 stroke-[1.9]" />
            </div>
            <div className="leading-tight pr-1">
              <p className="font-display text-[17px] font-semibold text-[#17282b] tabular-nums">
                24/7
              </p>
              <p className="text-[12.5px] font-normal text-[#566a6e]">Support</p>
            </div>
          </div>

          <div className="hidden md:block absolute left-7 lg:left-10 xl:left-14 bottom-8 lg:bottom-10 xl:bottom-12 z-20 max-w-[310px] lg:max-w-[400px] xl:max-w-[430px]">
            <p className="hero-copy text-[15.5px] lg:text-[18px] xl:text-[19px] leading-[1.48] font-normal text-white/95 drop-shadow-[0_1px_10px_rgba(14,38,42,0.32)]">
              Compassionate care backed by experienced physicians, advanced diagnostics, and modern
              treatment plans for every stage of life.
            </p>
          </div>

          <div
            id="hero-booking"
            className="hero-form hidden md:block absolute bottom-0 right-0 z-20 w-[346px] lg:w-[410px] xl:w-[440px] h-[408px] lg:h-[420px] xl:h-[436px]"
          >
            <svg
              viewBox="0 0 440 420"
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="heroRecessedGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#194248" />
                  <stop offset="45%" stopColor="#1f4c52" />
                  <stop offset="100%" stopColor="#23535a" />
                </linearGradient>
                <linearGradient id="heroInnerShadow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#071d21" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#071d21" stopOpacity="0" />
                </linearGradient>
              </defs>

              <path
                d="M 0,420 L 0,52 Q 0,8 46,12 L 402,44 Q 440,48 440,0 L 440,420 Z"
                fill="#f8fcfc"
              />

              <path
                d="M 48,26 L 398,58 Q 426,61 426,90 L 426,374 Q 426,408 392,408 L 48,408 Q 14,408 14,374 L 14,58 Q 14,23 48,26 Z"
                fill="url(#heroRecessedGrad)"
              />

              <path
                d="M 48,26 L 398,58 Q 426,61 426,90 L 426,122 L 14,122 L 14,58 Q 14,23 48,26 Z"
                fill="url(#heroInnerShadow)"
              />

              <path
                d="M 426,98 L 426,374 Q 426,408 392,408 L 48,408"
                fill="none"
                stroke="#85b4bc"
                strokeOpacity="0.16"
                strokeWidth="1.4"
              />
            </svg>

            <svg
              viewBox="0 0 40 40"
              className="w-[40px] h-[40px] absolute bottom-0 -left-[40px] text-canvas pointer-events-none"
              aria-hidden="true"
            >
              <path d="M40 0 L40 40 L0 40 C22 40 40 22 40 0 Z" fill="currentColor" />
            </svg>

            <div className="relative z-10 h-full flex flex-col justify-end px-6 lg:px-8 xl:px-10 pb-6 lg:pb-8 pt-14 lg:pt-16">
              <AppointmentForm
                formId="hero-booking-form"
                selectedDepartment={selectedDepartment}
                onSuccess={onBookingSuccess}
                compact
              />
            </div>
          </div>

          <div className="md:hidden relative z-20 flex flex-col gap-4 px-4 sm:px-6 pt-4 pb-4">
            <div className="flex flex-col gap-2.5 px-1">
              <div className="inline-flex self-start items-center gap-2 rounded-full bg-white/82 backdrop-blur-md border border-white/75 px-3 py-1.5 shadow-sm">
                <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-pine">
                  <Stethoscope className="w-3.5 h-3.5 stroke-[2]" />
                </div>
                <span className="text-[12.5px] font-semibold text-[#17282b] tabular-nums pr-0.5">
                  24/7 Support
                </span>
              </div>

              <p className="hero-copy text-[15px] leading-[1.45] font-normal text-white drop-shadow-[0_1px_8px_rgba(12,35,39,0.45)] max-w-[360px]">
                Compassionate care backed by experienced physicians, advanced diagnostics, and
                modern treatment plans for every stage of life.
              </p>
            </div>

            <div className="hero-form rounded-[26px] bg-gradient-to-b from-[#1a454b]/96 via-[#1f4d53] to-[#23535a] p-5 sm:p-6 border border-white/10 shadow-[0_14px_32px_rgba(8,28,32,0.3)]">
              <AppointmentForm
                formId="hero-booking-form-mobile"
                selectedDepartment={selectedDepartment}
                onSuccess={onBookingSuccess}
                compact
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
