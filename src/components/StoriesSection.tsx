import { useEffect, useRef, useState } from 'react';
import { PATIENT_STORIES } from '../data/clinicData';
import MedicalFolderIllustration from './MedicalFolderIllustration';

export default function StoriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PATIENT_STORIES.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const activeStory = PATIENT_STORIES[activeIndex];

  return (
    <section
      ref={sectionRef}
      id="stories"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="px-6 sm:px-10 lg:px-16 py-20 sm:py-28 bg-canvas"
    >
      <div className="max-w-[1260px] mx-auto">
        <div className="flex items-start justify-between gap-4 mb-12 sm:mb-16">
          <h2 className="font-display text-[36px] sm:text-[46px] lg:text-[50px] font-normal tracking-[-0.025em] leading-[1.09] text-[#172123] text-balance max-w-[520px]">
            Trusted by Thousands
            <br />
            of Families
          </h2>
          <span className="inline-flex items-center rounded-full border border-[#225056]/60 px-4 py-1 text-[11px] font-medium tracking-[0.04em] text-[#1d4a50] whitespace-nowrap shrink-0 mt-2">
            OUR STORIES
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-12 lg:gap-16 xl:gap-20 items-center">
          <div className="flex justify-center lg:justify-start">
            <MedicalFolderIllustration activeStory={activeStory} isVisible={isVisible} />
          </div>

          <div
            className={[
              'flex flex-col items-start max-w-[600px] mx-auto lg:mx-0',
              'transition-all duration-700 delay-150 ease-out',
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5',
            ].join(' ')}
          >
            <div key={activeStory.id} className="min-h-[136px] sm:min-h-[154px] animate-story-fade">
              <blockquote className="font-display text-[23px] sm:text-[28px] lg:text-[31px] xl:text-[33px] font-normal leading-[1.36] tracking-[-0.015em] text-[#172123] text-left">
                {activeStory.quote}
              </blockquote>
            </div>

            <div
              className="flex items-center gap-3.5 mt-7 sm:mt-8"
              role="tablist"
              aria-label="Patient stories"
            >
              {PATIENT_STORIES.map((story, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={story.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Read story from ${story.patientName}`}
                    onClick={() => {
                      setActiveIndex(idx);
                      setPaused(true);
                    }}
                    className="py-2 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine rounded-sm"
                  >
                    <span
                      className={[
                        'block w-14 sm:w-16 h-[3.5px] rounded-full transition-colors duration-300',
                        isActive ? 'bg-[#1e4d53]' : 'bg-[#bfd0d4] group-hover:bg-[#7d999f]',
                      ].join(' ')}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
