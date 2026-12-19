import danielFoster from '../assets/images/doctors/daniel-foster.jpg';
import ethanBrooks from '../assets/images/doctors/ethan-brooks.jpg';
import sophiaReed from '../assets/images/doctors/sophia-reed.jpg';
import type { StoryItem } from '../data/clinicData';

interface MedicalFolderIllustrationProps {
  activeStory: StoryItem;
  isVisible: boolean;
}

const REPORT_META: Record<
  string,
  { name: string; id: string; dob: string; gender: string; portrait: string }
> = {
  'story-1': {
    name: 'John A. Doe',
    id: 'REF-883920',
    dob: '15/MAR/1988',
    gender: 'Male',
    portrait: ethanBrooks,
  },
  'story-2': {
    name: 'Robert Callahan',
    id: 'REF-641208',
    dob: '04/NOV/1971',
    gender: 'Male',
    portrait: danielFoster,
  },
  'story-3': {
    name: 'Hannah Morales',
    id: 'REF-918472',
    dob: '22/JUN/1992',
    gender: 'Female',
    portrait: sophiaReed,
  },
};

export default function MedicalFolderIllustration({
  activeStory,
  isVisible,
}: MedicalFolderIllustrationProps) {
  const report = REPORT_META[activeStory.id] ?? REPORT_META['story-1'];

  return (
    <div
      className={[
        'relative w-full max-w-[400px] sm:max-w-[420px] h-[305px] sm:h-[330px] mx-auto lg:mx-0 select-none',
        'transition-all duration-700 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6',
      ].join(' ')}
      aria-hidden="true"
    >
      <div className="absolute left-8 right-6 bottom-1.5 h-5 rounded-full bg-[#173e44]/10 blur-md" />

      <div className="absolute left-2 right-2 bottom-2.5 h-[222px] sm:h-[236px] animate-folder-back">
        <svg viewBox="0 0 400 240" className="w-full h-full" preserveAspectRatio="none">
          <path
            d="M 24,52 Q 24,34 42,33 L 180,22 Q 202,20 214,34 L 226,46 L 358,28 Q 378,26 380,46 L 382,216 Q 382,236 362,236 L 36,236 Q 16,236 16,216 Z"
            fill="#1e494f"
          />
        </svg>
      </div>

      <div
        className={[
          'absolute right-6 sm:right-7 top-[52px] sm:top-[56px] transition-all duration-700 delay-200 ease-out',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10',
        ].join(' ')}
      >
        <div className="animate-report-back w-[132px] sm:w-[144px] h-[156px] rounded-[8px] bg-[#fbfafa] border border-[#dce4e5] shadow-[0_8px_20px_rgba(18,52,58,0.12)] p-2.5 overflow-hidden">
          <div className="flex justify-end mb-2">
            <div className="w-11 h-12 rounded-[3px] overflow-hidden border border-[#d6e0e2] bg-[#eef5f6]">
              <img src={sophiaReed} alt="" className="w-full h-full object-cover object-top" />
            </div>
          </div>
          <div className="space-y-1.5">
            <div className="h-1.5 w-14 rounded-full bg-[#b9c8cc]" />
            <div className="h-1.5 w-20 rounded-full bg-[#dce4e6]" />
            <div className="h-1.5 w-12 rounded-full bg-[#dce4e6]" />
          </div>
        </div>
      </div>

      <div
        className={[
          'absolute right-[68px] sm:right-[76px] top-[34px] sm:top-[36px] transition-all duration-700 delay-100 ease-out',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12',
        ].join(' ')}
      >
        <div className="animate-report-mid w-[158px] sm:w-[168px] h-[180px] rounded-[8px] bg-[#fcfcfc] border border-[#d9e2e4] shadow-[0_10px_24px_rgba(18,52,58,0.13)] p-3 overflow-hidden">
          <div className="flex items-start justify-between gap-2 pb-2 border-b border-[#e8eef0]">
            <div className="space-y-1 pt-1">
              <div className="h-1.5 w-14 rounded-full bg-pine/45" />
              <div className="h-1 w-16 rounded-full bg-[#cbd6d9]" />
              <div className="h-1 w-12 rounded-full bg-[#dce4e6]" />
            </div>
            <div className="w-11 h-13 rounded-[3px] overflow-hidden border border-[#d4dfe2] bg-[#eef5f6] shrink-0">
              <img src={danielFoster} alt="" className="w-full h-full object-cover object-top" />
            </div>
          </div>
          <div className="mt-2.5 space-y-1.5">
            <div className="h-2.5 w-full rounded-[2px] bg-[#1e494f]/85" />
            <div className="h-1.5 w-4/5 rounded-full bg-[#d3dfe2]" />
            <div className="h-1.5 w-3/4 rounded-full bg-[#dfe8ea]" />
          </div>
        </div>
      </div>

      <div
        className={[
          'absolute left-5 sm:left-6 top-2 sm:top-2.5 transition-all duration-700 ease-out',
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-14',
        ].join(' ')}
      >
        <div
          key={activeStory.id}
          className="animate-report-front w-[250px] sm:w-[272px] h-[206px] sm:h-[218px] rounded-[8px] bg-[#fbfafa] border border-[#d7e0e2] shadow-[0_14px_30px_rgba(18,52,58,0.14)] px-4 sm:px-4.5 pt-3.5 pb-3 overflow-hidden"
        >
          <p
            className="text-center text-[13.5px] sm:text-[14.5px] font-medium tracking-[0.06em] text-[#222c2e] pb-2"
            style={{ fontFamily: 'Georgia, Cambria, serif' }}
          >
            MEDICAL REPORT
          </p>

          <div className="flex items-start justify-between gap-2.5">
            <div className="text-[8.5px] sm:text-[9px] leading-[1.52] text-[#2a3538] pt-1">
              <p>
                <span className="font-semibold">Patient Name:</span> {report.name}
              </p>
              <p>
                <span className="font-semibold">Patient ID:</span> {report.id}
              </p>
              <p>
                <span className="font-semibold">DOB:</span> {report.dob}
              </p>
              <p>
                <span className="font-semibold">Gender:</span> {report.gender}
              </p>
            </div>

            <div className="w-[54px] h-[66px] sm:w-[58px] sm:h-[70px] rounded-[3px] overflow-hidden border border-[#cbd5d8] bg-[#e9eff1] shrink-0">
              <img src={report.portrait} alt="" className="w-full h-full object-cover object-top" />
            </div>
          </div>

          <div className="mt-2.5 pt-1.5 border-t border-[#e1e7e9]">
            <div className="grid grid-cols-[1fr_1.2fr] gap-2 items-end mb-1">
              <span className="text-[7.5px] font-semibold text-[#1e2d30]">Clinical Details</span>
              <span className="text-[7.5px] font-semibold text-[#1e2d30]">Laboratory Results</span>
            </div>
            <div className="grid grid-cols-[1fr_1.2fr] gap-2">
              <div className="space-y-1 pt-0.5">
                <div className="h-1.5 w-14 rounded-full bg-[#b9c7ca]" />
                <div className="h-1.5 w-16 rounded-full bg-[#d3dde0]" />
              </div>
              <div className="space-y-1">
                <div className="h-2.5 w-full rounded-[2px] bg-[#2a545a]/90 flex items-center justify-around px-1">
                  <span className="h-0.5 w-4 rounded bg-white/70" />
                  <span className="h-0.5 w-4 rounded bg-white/70" />
                  <span className="h-0.5 w-3 rounded bg-white/70" />
                </div>
                <div className="h-1.5 w-11/12 rounded-full bg-[#d5e0e3]" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-[196px] sm:h-[212px] animate-folder-front z-20 pointer-events-none">
        <svg
          viewBox="0 0 420 220"
          className="w-full h-full drop-shadow-[0_18px_30px_rgba(18,52,58,0.18)]"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="frontFolderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#26545a" />
              <stop offset="55%" stopColor="#2e5c62" />
              <stop offset="100%" stopColor="#3c6b71" />
            </linearGradient>
          </defs>
          <path
            d="M 10,36 Q 10,16 32,16 L 236,16 Q 258,16 270,32 L 284,48 L 386,52 Q 410,53 408,78 L 398,196 Q 396,216 374,216 L 44,216 Q 22,216 20,196 Z"
            fill="url(#frontFolderGrad)"
          />
          <path
            d="M 32,17 L 236,17 Q 257,17 269,32 L 283,49 L 386,53"
            fill="none"
            stroke="#78a6ac"
            strokeOpacity="0.28"
            strokeWidth="1.4"
          />
        </svg>

        <div className="absolute inset-0 flex items-center justify-center pt-6 pr-3">
          <svg
            viewBox="0 0 80 90"
            className="w-[68px] h-[76px] sm:w-[74px] sm:h-[82px]"
            aria-hidden="true"
          >
            <path
              d="M 40,6 L 68,17 V 41 C 68,61 55,75 40,83 C 25,75 12,61 12,41 V 17 L 40,6 Z"
              fill="none"
              stroke="#48757b"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path
              d="M 35,28 H 45 V 38 H 55 V 48 H 45 V 58 H 35 V 48 H 25 V 38 H 35 Z"
              fill="none"
              stroke="#48757b"
              strokeWidth="4"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
