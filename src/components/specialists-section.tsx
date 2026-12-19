import type { DoctorItem } from '../data/clinic-data';
import DoctorGrid from './doctor-grid';

interface SpecialistsSectionProps {
  onSelectDoctor: (doctor: DoctorItem) => void;
}

export default function SpecialistsSection({ onSelectDoctor }: SpecialistsSectionProps) {
  return (
    <section id="team" className="px-6 sm:px-10 lg:px-16 py-16 sm:py-24 bg-canvas">
      <div className="max-w-[1140px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-12 sm:mb-16">
          <span className="inline-flex items-center self-start rounded-full border border-pine/45 px-3.5 py-1 text-[10.5px] sm:text-[11px] font-medium tracking-[0.04em] text-[#1e3e44] whitespace-nowrap shrink-0 mt-2">
            OUR SPECIALISTS
          </span>

          <h2
            data-heading
            className="font-display text-[34px] sm:text-[42px] lg:text-[44px] font-normal tracking-[-0.025em] leading-[1.09] text-[#172c30] sm:text-right text-balance"
          >
            Meet Our
            <br />
            Medical Experts
          </h2>
        </div>

        <DoctorGrid onSelectDoctor={onSelectDoctor} />
      </div>
    </section>
  );
}
