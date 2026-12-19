import { CLINIC_STATS } from '../data/clinic-data';

const shapes = {
  top: {
    className: 'col-start-1 row-start-1',
    path: 'M 62,10 C 28,8 10,29 8,68 L 6,136 C 5,172 24,192 60,192 L 154,190 C 192,189 212,166 212,126 L 210,76 C 209,38 190,22 156,18 Z',
  },
  middle: {
    className: 'col-start-2 row-start-1 row-span-2 self-center justify-self-end sm:mt-4',
    path: 'M 64,18 C 30,22 11,38 10,76 L 8,126 C 8,166 28,189 66,190 L 160,192 C 196,192 215,172 214,136 L 212,68 C 210,29 192,8 158,10 Z',
  },
  bottom: {
    className: 'col-start-1 row-start-2',
    path: 'M 58,8 C 26,6 9,26 8,66 L 6,134 C 5,172 26,194 64,194 L 144,193 C 190,192 215,164 212,118 L 208,76 C 205,36 184,22 150,18 Z',
  },
};

export default function ClinicStats() {
  return (
    <div className="w-full max-w-[460px] mx-auto lg:mx-0 grid grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-6 sm:gap-y-8 items-center">
      {CLINIC_STATS.map(({ value, label, position }) => {
        const { className, path } = shapes[position];
        const middle = position === 'middle';

        return (
          <div
            data-stat
            key={position}
            className={`relative w-full aspect-[220/200] max-w-[215px] ${className}`}
          >
            <svg
              viewBox="0 0 220 200"
              className="absolute inset-0 w-full h-full"
              aria-hidden="true"
            >
              <path d={path} fill="#d4e6ea" />
            </svg>
            <div
              className={`relative h-full flex flex-col items-center justify-center text-center ${middle ? 'px-3 pt-1' : 'px-4 pb-1'}`}
            >
              <span
                className={`font-display font-medium tracking-[-0.03em] text-[#182022] leading-none tabular-nums ${middle ? 'text-[36px] sm:text-[44px]' : 'text-[40px] sm:text-[48px]'}`}
              >
                <span data-number>{parseInt(value, 10)}</span>
                {value.replace(/^\d+/, '')}
              </span>
              <span className="text-[13px] sm:text-[13.5px] text-[#657578] mt-2">{label}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
