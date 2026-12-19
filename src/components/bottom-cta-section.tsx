import { CTA_DOCTOR_IMAGE, type AppointmentRecord } from '../data/clinic-data';
import AppointmentForm from './appointment-form';

interface BottomCtaSectionProps {
  selectedDepartment?: string;
  onBookingSuccess: (record: AppointmentRecord) => void;
}

export default function BottomCtaSection({
  selectedDepartment,
  onBookingSuccess,
}: BottomCtaSectionProps) {
  return (
    <section id="contact" className="px-4 sm:px-8 lg:px-14 pt-14 pb-20 sm:pt-18 sm:pb-24 bg-canvas">
      <div className="max-w-[1320px] mx-auto relative lg:pt-[98px]">
        <div
          data-banner
          className="relative rounded-[34px] overflow-hidden bg-[#9ab8c2] min-h-[380px] sm:min-h-[420px] lg:h-[444px] flex flex-col lg:flex-row items-stretch"
        >
          <img
            loading="lazy"
            decoding="async"
            src={CTA_DOCTOR_IMAGE}
            alt="Smiling young doctor wearing a white lab coat and red stethoscope"
            className="absolute inset-0 w-full h-full object-cover object-left-top lg:object-[20%_18%]"
          />

          <div
            className="absolute inset-0 bg-gradient-to-r from-[#193b43]/70 via-[#29454b]/20 to-transparent lg:from-[#5c787e]/68 lg:via-[#76969f]/16 lg:to-[#8eadb7]/46 pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative z-10 flex items-center px-6 sm:px-9 lg:px-14 py-14 lg:py-16 lg:w-[50%]">
            <h2 className="font-display text-[clamp(30px,8.65vw,38px)] sm:text-[42px] lg:text-[54px] font-normal tracking-[-0.025em] leading-[1.08] text-white drop-shadow-[0_2px_10px_rgba(14,42,46,0.26)] max-w-[300px]">
              Receive
              <br />
              the love
              <br />
              and care
            </h2>
          </div>

          <div className="hidden lg:block lg:w-[50%]" aria-hidden="true" />
        </div>

        <div
          data-panel
          className="relative z-20 -mt-24 sm:-mt-28 mx-auto w-[96%] max-w-[520px] lg:absolute lg:mt-0 lg:top-0 lg:right-[8%] xl:right-[9%] lg:w-[445px] xl:w-[465px]"
        >
          <div className="relative flex flex-col justify-end px-[9.5%] pt-[72px] pb-10 lg:min-h-[488px] lg:px-11">
            <svg
              viewBox="0 0 460 472"
              className="absolute inset-0 w-full h-full pointer-events-none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="ctaPanelGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#194248" />
                  <stop offset="45%" stopColor="#1f4c52" />
                  <stop offset="100%" stopColor="#23535a" />
                </linearGradient>
                <linearGradient id="ctaInnerTopShadow" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#081e22" stopOpacity="0.48" />
                  <stop offset="100%" stopColor="#081e22" stopOpacity="0" />
                </linearGradient>
              </defs>

              <path
                d="M 52,2 L 408,42 Q 456,48 456,96 L 456,422 Q 456,468 410,468 L 50,468 Q 4,468 4,422 L 4,50 Q 4,0 52,2 Z"
                fill="#f8fcfc"
              />

              <path
                d="M 56,18 L 402,56 Q 440,61 440,99 L 440,414 Q 440,452 402,452 L 56,452 Q 18,452 18,414 L 18,56 Q 18,14 56,18 Z"
                fill="url(#ctaPanelGrad)"
              />

              <path
                d="M 56,18 L 402,56 Q 440,61 440,99 L 440,136 L 18,136 L 18,56 Q 18,14 56,18 Z"
                fill="url(#ctaInnerTopShadow)"
              />

              <path
                d="M 440,104 L 440,414 Q 440,452 402,452 L 56,452"
                fill="none"
                stroke="#85b4bc"
                strokeOpacity="0.18"
                strokeWidth="1.4"
              />
            </svg>

            <div className="relative z-10">
              <AppointmentForm
                formId="footer-booking-form"
                selectedDepartment={selectedDepartment}
                onSuccess={onBookingSuccess}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
