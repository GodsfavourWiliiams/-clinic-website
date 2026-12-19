import { AnimatePresence, motion, useInView } from 'framer-motion';
import { easeOut, useMotionAllowed } from '../motion/preferences';
import { useEffect, useRef, useState } from 'react';
import { PATIENT_STORIES } from '../data/clinic-data';
import MedicalFolderIllustration from './medical-folder-illustration';

export default function StoriesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const enabled = useMotionAllowed();
  const sectionRef = useRef<HTMLElement | null>(null);

  const inView = useInView(sectionRef, { amount: 0.2 });

  useEffect(() => {
    if (paused || !enabled || !inView) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PATIENT_STORIES.length);
    }, 7500);
    return () => window.clearInterval(timer);
  }, [paused, enabled, inView]);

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
          <h2
            data-heading
            className="font-display text-[36px] sm:text-[46px] lg:text-[50px] font-normal tracking-[-0.025em] leading-[1.09] text-[#172123] text-balance max-w-[520px]"
          >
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
            <MedicalFolderIllustration activeStory={activeStory} />
          </div>

          <div className="flex flex-col items-start max-w-[600px] mx-auto lg:mx-0">
            <div data-copy className="min-h-[136px] sm:min-h-[154px]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.blockquote
                  key={activeStory.id}
                  initial={enabled ? { opacity: 0, y: 24, clipPath: 'inset(0 0 100% 0)' } : false}
                  animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0)' }}
                  exit={
                    enabled ? { opacity: 0, y: -14, transition: { duration: 0.16 } } : undefined
                  }
                  transition={{ duration: enabled ? 0.64 : 0, ease: easeOut }}
                  className="font-display text-[23px] sm:text-[28px] lg:text-[31px] xl:text-[33px] font-normal leading-[1.36] tracking-[-0.015em] text-[#172123] text-left"
                >
                  {activeStory.quote}
                </motion.blockquote>
              </AnimatePresence>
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
                        'relative block w-14 sm:w-16 h-[3.5px] rounded-full transition-colors duration-300',
                        isActive ? 'bg-[#1e4d53]' : 'bg-[#bfd0d4] group-hover:bg-[#7d999f]',
                      ].join(' ')}
                    >
                      {isActive && enabled && (
                        <motion.span
                          layoutId="selected-story"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-pine"
                        />
                      )}
                    </span>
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
