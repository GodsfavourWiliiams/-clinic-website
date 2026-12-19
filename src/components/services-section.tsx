import { useId } from 'react';
import { SERVICES, type ServiceItem } from '../data/clinic-data';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

const BAND_TOP_PATH = 'M 38,0 L 1162,0 Q 1200,0 1197,38 L 1176,320 L 24,320 L 3,38 Q 0,0 38,0 Z';

const BAND_BOTTOM_PATH =
  'M 38,0 L 1162,0 Q 1200,0 1197,38 L 1178,282 Q 1175,320 1138,320 L 62,320 Q 25,320 22,282 L 3,38 Q 0,0 38,0 Z';

// The shorter phone rows need a wider corner radius and inset in the same SVG viewBox.
const MOBILE_BAND_TOP = 'M 82,0 H 1118 Q 1198,0 1192,40 L 1150,320 H 50 L 8,40 Q 2,0 82,0 Z';
const MOBILE_BAND_BOTTOM =
  'M 82,0 H 1118 Q 1198,0 1192,40 L 1156,280 Q 1150,320 1074,320 H 126 Q 50,320 44,280 L 8,40 Q 2,0 82,0 Z';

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
            const mobilePath = isLast ? MOBILE_BAND_BOTTOM : MOBILE_BAND_TOP;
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
                  index > 0 ? '-mt-4 md:mt-0' : '',
                ].join(' ')}
              >
                <svg
                  viewBox="0 0 1200 320"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full pointer-events-none"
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
                    className="hidden md:block"
                    d={isLast ? BAND_BOTTOM_PATH : BAND_TOP_PATH}
                    fill={`url(#${gradientId})`}
                  />
                  <g className="md:hidden">
                    <path d={mobilePath} fill={`url(#${gradientId})`} />
                    <path d={mobilePath} fill={isDark ? '#07383d' : '#0c2d4b'} fillOpacity={0.34} />
                  </g>
                </svg>

                <div
                  className="absolute inset-0 pointer-events-none"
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
                    'relative z-10 grid grid-cols-12 items-stretch min-h-[196px] sm:min-h-[248px]',
                    'px-[6%] pt-3.5 pb-4 sm:pt-5 md:px-11 lg:px-14',
                    isLast
                      ? 'md:pb-5 md:h-[296px] lg:h-[312px]'
                      : 'md:pb-0 md:h-[292px] lg:h-[308px]',
                    'gap-3.5 sm:gap-6 md:gap-8 lg:gap-12',
                  ].join(' ')}
                >
                  <div
                    className={[
                      'col-span-5 flex items-end',
                      isImageLeft ? 'order-1' : 'order-2',
                    ].join(' ')}
                  >
                    <div
                      className={[
                        'relative w-full h-full overflow-hidden bg-[#d4e3e7] shadow-[0_6px_22px_rgba(14,42,46,0.14)]',
                        isLast
                          ? 'rounded-[14px] sm:rounded-[22px]'
                          : 'rounded-t-[14px] sm:rounded-t-[22px]',
                      ].join(' ')}
                    >
                      <img
                        loading="lazy"
                        decoding="async"
                        src={service.image}
                        alt={service.imageAlt}
                        className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                      />
                    </div>
                  </div>

                  <div
                    className={[
                      'col-span-7 flex flex-col justify-center py-2 md:py-0 text-white',
                      isLast ? '' : 'md:pb-4',
                      isImageLeft
                        ? 'order-2 md:pl-8 lg:pl-16 xl:pl-24'
                        : 'order-1 md:pr-8 lg:pr-14 md:pl-4 lg:pl-8',
                    ].join(' ')}
                  >
                    <h3 className="font-display text-[clamp(19px,5.4vw,30px)] sm:text-[34px] lg:text-[40px] font-normal tracking-[-0.02em] leading-[1.12] text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 sm:mt-4 text-[clamp(13px,3.5vw,15px)] sm:text-[15.5px] lg:text-[16.5px] leading-[1.45] sm:leading-[1.58] text-white md:text-white/90 max-w-[360px]">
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
