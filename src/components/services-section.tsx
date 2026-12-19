import { useId } from 'react';
import { SERVICES, type ServiceItem } from '../data/clinic-data';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

const BAND_TOP_PATH = 'M 38,0 L 1162,0 Q 1200,0 1197,38 L 1176,320 L 24,320 L 3,38 Q 0,0 38,0 Z';

const BAND_BOTTOM_PATH =
  'M 38,0 L 1162,0 Q 1200,0 1197,38 L 1178,282 Q 1175,320 1138,320 L 62,320 Q 25,320 22,282 L 3,38 Q 0,0 38,0 Z';

function HexagonOverlay({ align }: { align: 'left' | 'right' }) {
  const id = useId();
  return (
    <svg
      className={[
        'absolute inset-y-0 w-[62%] h-full pointer-events-none select-none',
        align === 'right' ? 'right-0' : 'left-0',
      ].join(' ')}
      viewBox="0 0 600 320"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <pattern id={`hex-nodes-${id}`} width="78" height="90" patternUnits="userSpaceOnUse">
          <path
            d="M39 0 L78 22.5 L78 67.5 L39 90 L0 67.5 L0 22.5 Z"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.11"
            strokeWidth="1"
          />
          <circle cx="39" cy="0" r="1.7" fill="#ffffff" fillOpacity="0.14" />
          <circle cx="78" cy="22.5" r="1.7" fill="#ffffff" fillOpacity="0.14" />
          <circle cx="78" cy="67.5" r="1.7" fill="#ffffff" fillOpacity="0.14" />
          <circle cx="39" cy="90" r="1.7" fill="#ffffff" fillOpacity="0.14" />
          <circle cx="0" cy="67.5" r="1.7" fill="#ffffff" fillOpacity="0.14" />
          <circle cx="0" cy="22.5" r="1.7" fill="#ffffff" fillOpacity="0.14" />
        </pattern>
        <linearGradient
          id={`hex-fade-${id}`}
          x1={align === 'right' ? '0' : '1'}
          y1="0"
          x2={align === 'right' ? '1' : '0'}
          y2="0"
        >
          <stop offset="0%" stopColor="white" stopOpacity="0" />
          <stop offset="35%" stopColor="white" stopOpacity="0.55" />
          <stop offset="100%" stopColor="white" stopOpacity="1" />
        </linearGradient>
        <mask id={`hex-mask-${id}`}>
          <rect width="600" height="320" fill={`url(#hex-fade-${id})`} />
        </mask>
      </defs>
      <rect width="600" height="320" fill={`url(#hex-nodes-${id})`} mask={`url(#hex-mask-${id})`} />
    </svg>
  );
}

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="px-4 sm:px-8 lg:px-14 py-14 sm:py-20 bg-canvas">
      <div className="max-w-[1260px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4 mb-9 sm:mb-12 px-2 sm:px-4">
          <h2
            data-heading
            className="font-display text-[34px] sm:text-[44px] lg:text-[48px] font-normal tracking-[-0.025em] leading-[1.09] text-[#172224] text-balance max-w-[490px]"
          >
            Complete Healthcare
            <br />
            Under One Roof
          </h2>
          <span className="inline-flex self-start items-center rounded-full border border-[#225056]/60 px-4 py-1 text-[11px] font-medium tracking-[0.04em] text-[#1d4a50] whitespace-nowrap shrink-0 sm:mt-2">
            OUR SERVICES
          </span>
        </div>

        <div className="flex flex-col gap-0 w-full">
          {SERVICES.map((service, index) => {
            const isDark = service.theme === 'dark';
            const isImageLeft = service.layout === 'image-left';
            const isLast = index === SERVICES.length - 1;
            const gradientId = `svc-grad-${service.id}`;

            return (
              <article
                data-band={service.layout}
                key={service.id}
                onClick={() => onSelectService(service)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectService(service);
                  }
                }}
                aria-label={`Explore ${service.title} services`}
                className={[
                  'group relative w-full cursor-pointer overflow-hidden',
                  'transition-[filter,transform] duration-200 ease-out hover:brightness-[1.03]',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:z-20',
                  index > 0 ? '-mt-5 md:mt-0' : '',
                ].join(' ')}
              >
                <svg
                  viewBox="0 0 1200 320"
                  preserveAspectRatio="none"
                  className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <defs>
                    {isDark ? (
                      <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="25%">
                        <stop offset="0%" stopColor="#9ab0b3" />
                        <stop offset="48%" stopColor="#658085" />
                        <stop offset="100%" stopColor="#3e6267" />
                      </linearGradient>
                    ) : (
                      <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#72919f" />
                        <stop offset="48%" stopColor="#8ba4b0" />
                        <stop offset="100%" stopColor="#658695" />
                      </linearGradient>
                    )}
                  </defs>
                  <path
                    d={isLast ? BAND_BOTTOM_PATH : BAND_TOP_PATH}
                    fill={`url(#${gradientId})`}
                  />
                </svg>

                <div
                  className={[
                    'md:hidden absolute inset-0 pointer-events-none rounded-t-[26px] shadow-[0_-6px_18px_rgba(14,42,46,0.12)]',
                    isLast ? 'rounded-b-[26px]' : '',
                    isDark
                      ? 'bg-gradient-to-br from-[#789397] via-[#537277] to-[#3a5e63]'
                      : 'bg-gradient-to-br from-[#7895a3] via-[#88a2af] to-[#658493]',
                  ].join(' ')}
                  aria-hidden="true"
                />

                <div
                  className="hidden md:block absolute inset-0 pointer-events-none"
                  style={{
                    clipPath: isLast
                      ? 'polygon(0.5% 0%, 99.5% 0%, 98.1% 100%, 1.9% 100%)'
                      : 'polygon(0.5% 0%, 99.5% 0%, 98% 100%, 2% 100%)',
                  }}
                >
                  <HexagonOverlay align={isImageLeft ? 'right' : 'left'} />
                </div>

                <div
                  className={[
                    'relative z-10 grid grid-cols-1 md:grid-cols-12 items-stretch',
                    'px-5 sm:px-8 md:px-11 lg:px-14',
                    isLast
                      ? 'pt-5 pb-6 md:pt-5 md:pb-5 min-h-[280px] md:h-[296px] lg:h-[312px]'
                      : 'pt-5 pb-10 md:pt-5 md:pb-0 min-h-[280px] md:h-[292px] lg:h-[308px]',
                    'gap-5 md:gap-8 lg:gap-12',
                  ].join(' ')}
                >
                  <div
                    className={[
                      'md:col-span-5 flex items-end',
                      isImageLeft ? 'md:order-1' : 'md:order-2',
                    ].join(' ')}
                  >
                    <div
                      className={[
                        'w-full h-[210px] sm:h-[240px] md:h-full overflow-hidden bg-[#d4e3e7] shadow-[0_6px_22px_rgba(14,42,46,0.14)]',
                        isLast
                          ? 'rounded-[20px] md:rounded-[22px]'
                          : 'rounded-t-[20px] md:rounded-t-[22px] rounded-b-[16px] md:rounded-b-none',
                      ].join(' ')}
                    >
                      <img
                        loading="lazy"
                        decoding="async"
                        src={service.image}
                        alt={service.imageAlt}
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      />
                    </div>
                  </div>

                  <div
                    className={[
                      'md:col-span-7 flex flex-col justify-center text-white',
                      isLast ? 'pb-2 md:pb-0' : 'pb-6 md:pb-4',
                      isImageLeft
                        ? 'md:order-2 md:pl-8 lg:pl-16 xl:pl-24'
                        : 'md:order-1 md:pr-8 lg:pr-14 md:pl-4 lg:pl-8',
                    ].join(' ')}
                  >
                    <h3 className="font-display text-[28px] sm:text-[34px] lg:text-[40px] font-normal tracking-[-0.02em] leading-[1.12] text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 sm:mt-4 text-[14.5px] sm:text-[15.5px] lg:text-[16.5px] leading-[1.58] text-white/90 max-w-[360px]">
                      {service.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
