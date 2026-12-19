import { ArrowUpRight, Check, Clock } from 'lucide-react';
import { useState } from 'react';
import { SERVICES, type ServiceItem } from '../data/clinicData';

interface ServicesPageProps {
  onBookDepartment: (department: string) => void;
  onSelectService: (service: ServiceItem) => void;
}

const BAND_TOP_PATH = 'M 38,0 L 1162,0 Q 1200,0 1197,38 L 1176,340 L 24,340 L 3,38 Q 0,0 38,0 Z';

const BAND_BOTTOM_PATH =
  'M 38,0 L 1162,0 Q 1200,0 1197,38 L 1178,302 Q 1175,340 1138,340 L 62,340 Q 25,340 22,302 L 3,38 Q 0,0 38,0 Z';

const VISIT_STEPS = [
  {
    index: '01.',
    title: 'Request Your Visit',
    body: 'Choose your department and preferred date online in under a minute.',
  },
  {
    index: '02.',
    title: 'Unhurried Consultation',
    body: 'Meet with your physician for a thorough review of symptoms, history, and goals.',
  },
  {
    index: '03.',
    title: 'On-Site Diagnostics',
    body: 'Lab panels, screenings, and imaging are coordinated under the same roof.',
  },
  {
    index: '04.',
    title: 'Clear Follow-Up Plan',
    body: 'Leave with written guidance and direct follow-up access to your care team.',
  },
];

export default function ServicesPage({ onBookDepartment, onSelectService }: ServicesPageProps) {
  const [activeFilter, setActiveFilter] = useState<string>('all');

  const visibleServices =
    activeFilter === 'all' ? SERVICES : SERVICES.filter((item) => item.id === activeFilter);

  return (
    <div className="w-full bg-canvas">
      <section className="relative w-full bg-canvas">
        <div
          className="absolute inset-x-0 top-0 h-[150px] bg-gradient-to-b from-[#c2d3d7] via-[#c2d3d7]/65 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-8 lg:px-12 pb-10">
          <div className="rounded-[34px] sm:rounded-[42px] bg-gradient-to-br from-[#dce9ee] via-[#e7f1f4] to-[#cfe1ea] px-7 sm:px-12 lg:px-16 py-12 sm:py-16 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-[650px]">
              <span className="inline-flex items-center rounded-full border border-[#225056]/55 px-4 py-1 text-[11px] font-medium tracking-[0.04em] text-[#1d4a50] mb-5">
                OUR SERVICES
              </span>
              <h1 className="font-display text-[38px] sm:text-[50px] lg:text-[58px] font-medium tracking-[-0.03em] leading-[1.05] text-[#173f46] text-balance">
                Complete Healthcare Under One Roof
              </h1>
              <p className="mt-4 text-[16px] sm:text-[17.5px] leading-[1.6] text-[#3a5459] max-w-[540px]">
                Preventive screenings, diagnostics, family medicine, and specialist care coordinated
                calmly in one modern clinic.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className={[
                  'px-4 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap',
                  activeFilter === 'all'
                    ? 'bg-[#224f55] text-white'
                    : 'bg-white/75 text-[#224046] hover:bg-white',
                ].join(' ')}
              >
                All Departments
              </button>
              {SERVICES.map((svc) => (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() => setActiveFilter(svc.id)}
                  className={[
                    'px-4 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap',
                    activeFilter === svc.id
                      ? 'bg-[#224f55] text-white'
                      : 'bg-white/75 text-[#224046] hover:bg-white',
                  ].join(' ')}
                >
                  {svc.title}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 lg:px-14 py-8 sm:py-12">
        <div className="max-w-[1260px] mx-auto flex flex-col gap-0">
          {visibleServices.map((service, index) => {
            const isDark = service.theme === 'dark';
            const isImageLeft = service.layout === 'image-left';
            const isLast = index === visibleServices.length - 1;
            const gradientId = `sp-grad-${service.id}`;

            return (
              <article key={service.id} className="relative w-full overflow-hidden">
                <svg
                  viewBox="0 0 1200 340"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <defs>
                    {isDark ? (
                      <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="25%">
                        <stop offset="0%" stopColor="#94acb0" />
                        <stop offset="48%" stopColor="#5e7a7f" />
                        <stop offset="100%" stopColor="#3a5e63" />
                      </linearGradient>
                    ) : (
                      <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#6f8e9c" />
                        <stop offset="50%" stopColor="#89a3b0" />
                        <stop offset="100%" stopColor="#618291" />
                      </linearGradient>
                    )}
                  </defs>
                  <path
                    d={isLast ? BAND_BOTTOM_PATH : BAND_TOP_PATH}
                    fill={`url(#${gradientId})`}
                  />
                </svg>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-7 lg:gap-12 px-7 sm:px-10 lg:px-14 py-8 lg:py-10">
                  <div
                    className={['lg:col-span-5', isImageLeft ? 'lg:order-1' : 'lg:order-2'].join(
                      ' '
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectService(service)}
                      className="block w-full aspect-[16/10] rounded-[22px] overflow-hidden bg-[#d4e3e7] shadow-[0_8px_24px_rgba(14,42,46,0.16)] cursor-pointer group"
                    >
                      <img
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                    </button>
                  </div>

                  <div
                    className={[
                      'lg:col-span-7 text-white space-y-4',
                      isImageLeft ? 'lg:order-2 lg:pl-4' : 'lg:order-1 lg:pr-4',
                    ].join(' ')}
                  >
                    <div className="flex flex-wrap items-center gap-3 text-[12.5px] text-white/80">
                      <span>Lead: {service.leadDoctor}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" />
                        {service.typicalVisit}
                      </span>
                    </div>

                    <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] font-normal tracking-[-0.02em] leading-[1.12]">
                      {service.title}
                    </h2>

                    <p className="text-[15px] sm:text-[16px] leading-[1.62] text-white/92 max-w-[540px]">
                      {service.extendedDescription}
                    </p>

                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2 pt-1">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-[13.5px] text-white/90"
                        >
                          <Check className="w-4 h-4 shrink-0 mt-0.5 text-[#c8e7ee]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onBookDepartment(service.title)}
                        className="group inline-flex items-center gap-3 rounded-full bg-white text-pine hover:bg-[#edf6f8] pl-5 pr-2 py-2 text-[13.5px] font-medium transition-colors cursor-pointer"
                      >
                        <span>Book {service.title}</span>
                        <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-pine text-white transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="px-6 sm:px-10 lg:px-16 py-16 sm:py-20 bg-[#eef5f7]/70 mt-10">
        <div className="max-w-[1260px] mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <h2 className="font-display text-[32px] sm:text-[40px] font-normal tracking-[-0.025em] leading-[1.1] text-[#172123]">
              What to Expect at Your Visit
            </h2>
            <span className="inline-flex self-start items-center rounded-full border border-[#225056]/55 px-4 py-1 text-[11px] font-medium tracking-[0.04em] text-[#1d4a50]">
              PATIENT JOURNEY
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {VISIT_STEPS.map((step) => (
              <div key={step.index} className="pt-5 border-t border-pine/20 space-y-2.5">
                <span className="font-display text-[14.5px] font-semibold text-pine tabular-nums">
                  {step.index}
                </span>
                <h3 className="font-display text-[20px] font-medium text-[#172528]">
                  {step.title}
                </h3>
                <p className="text-[14.5px] leading-[1.6] text-[#475e62]">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
