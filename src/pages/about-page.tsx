import { siteName } from '../data/site';
import { ArrowUpRight } from 'lucide-react';
import ClinicStats from '../components/clinic-stats';
import DoctorGrid from '../components/doctor-grid';
import { HERO_IMAGE, type DoctorItem } from '../data/clinic-data';

interface AboutPageProps {
  onSelectDoctor: (doctor: DoctorItem) => void;
  onBookClick: () => void;
}

const VALUES = [
  {
    index: '01.',
    title: 'Unhurried Consultations',
    body: 'Every visit allocates dedicated time to listen, answer questions in plain language, and agree on realistic next steps before you leave.',
  },
  {
    index: '02.',
    title: 'Coordinated Specialists',
    body: 'Primary care physicians, cardiologists, pediatricians, and women’s health specialists share one record so care stays seamless across visits.',
  },
  {
    index: '03.',
    title: 'Preventive Clarity',
    body: 'Modern diagnostics and structured screenings catch concerns early, giving individuals and families clear guidance instead of guesswork.',
  },
];

export default function AboutPage({ onSelectDoctor, onBookClick }: AboutPageProps) {
  return (
    <div className="w-full bg-canvas">
      <section data-hero className="relative w-full bg-canvas">
        <div
          className="absolute inset-x-0 top-0 h-[150px] bg-gradient-to-b from-[#c2d3d7] via-[#c2d3d7]/65 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 w-[90%] max-w-350 mx-auto pb-10">
          <div className="relative rounded-[34px] sm:rounded-[42px] overflow-hidden bg-gradient-to-br from-[#dce9ee] via-[#e6f0f3] to-[#d0e2ea] grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] items-stretch min-h-[380px] sm:min-h-[430px]">
            <div className="px-7 sm:px-12 lg:px-14 py-12 sm:py-16 flex flex-col justify-center">
              <span className="inline-flex self-start items-center rounded-full border border-[#225056]/55 px-4 py-1 text-[11px] font-medium tracking-[0.04em] text-[#1d4a50] mb-6">
                ABOUT {siteName.toUpperCase()}
              </span>
              <h1 className="hero-line font-display text-[38px] sm:text-[50px] lg:text-[58px] font-medium tracking-[-0.03em] leading-[1.05] text-[#173f46] text-balance max-w-[560px]">
                Healthcare Built Around Trust and Calm
              </h1>
              <p className="hero-copy mt-5 text-[16px] sm:text-[17.5px] leading-[1.6] text-[#3a5459] max-w-[500px]">
                For more than 15 years, {siteName} has brought experienced physicians, modern
                diagnostics, and warm everyday care together under one welcoming roof.
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={onBookClick}
                  className="group inline-flex items-center gap-3.5 rounded-full bg-[#224f55] hover:bg-[#193d42] pl-6 pr-2.5 py-2.5 text-[14px] font-medium text-white transition-all duration-150 cursor-pointer"
                >
                  <span>Book Appointment</span>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white text-pine transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-4 h-4 stroke-[2.2]" />
                  </span>
                </button>
              </div>
            </div>

            <div className="relative min-h-[260px] lg:min-h-full overflow-hidden">
              <img
                src={HERO_IMAGE}
                alt={`${siteName} physician speaking warmly with a mother and young daughter`}
                className="absolute inset-0 w-full h-full object-cover object-[center_18%]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
        <div className="max-w-[1260px] mx-auto grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-20 items-center">
          <ClinicStats />

          <div className="space-y-6 max-w-[600px]">
            <h2
              data-heading
              className="font-display text-[34px] sm:text-[42px] font-normal tracking-[-0.025em] leading-[1.1] text-[#172123]"
            >
              A patient-first clinic designed to feel reassuring
            </h2>
            <p data-paragraph className="text-[16px] leading-[1.7] text-[#3d5458]">
              We founded {siteName} on a simple observation: great clinical outcomes depend on how
              clearly people understand their care. That is why every room, consultation window, and
              diagnostic pathway is organized around clarity, continuity, and warmth.
            </p>
            <p data-paragraph className="text-[16px] leading-[1.7] text-[#3d5458]">
              Whether you are visiting for a child’s annual wellness check, heart screening, or
              long-term preventive care, our multidisciplinary team coordinates every step so
              families never have to repeat their story.
            </p>
          </div>
        </div>
      </section>

      <section className="px-6 sm:px-10 lg:px-16 py-16 sm:py-20 bg-[#eef5f7]/70">
        <div className="max-w-[1260px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <h2
              data-heading
              className="font-display text-[34px] sm:text-[42px] font-normal tracking-[-0.025em] leading-[1.1] text-[#172123]"
            >
              How We Care for Every Patient
            </h2>
            <span className="inline-flex self-start items-center rounded-full border border-[#225056]/55 px-4 py-1 text-[11px] font-medium tracking-[0.04em] text-[#1d4a50]">
              OUR PRINCIPLES
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {VALUES.map((item) => (
              <div
                data-step
                key={item.index}
                className="pt-6 border-t border-pine/20 flex flex-col gap-3"
              >
                <span className="font-display text-[15px] font-semibold text-pine tabular-nums">
                  {item.index}
                </span>
                <h3 className="font-display text-[22px] font-medium tracking-[-0.015em] text-[#172528]">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.65] text-[#475e62]">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
        <div className="max-w-[1260px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-12 sm:mb-16">
            <span className="inline-flex self-start items-center rounded-full border border-[#225056]/55 px-4 py-1 text-[11px] font-medium tracking-[0.04em] text-[#1d4a50] mt-2">
              LEADERSHIP TEAM
            </span>
            <h2
              data-heading
              className="font-display text-[34px] sm:text-[42px] font-normal tracking-[-0.025em] leading-[1.09] text-[#172c30] sm:text-right"
            >
              Meet Our
              <br />
              Medical Experts
            </h2>
          </div>

          <DoctorGrid onSelectDoctor={onSelectDoctor} />
        </div>
      </section>
    </div>
  );
}
