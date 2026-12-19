import { AnimatePresence, motion } from 'framer-motion';
import { useMotionAllowed, easeOut } from '../motion/preferences';
import { siteName } from '../data/site';
import { Menu, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { SITE_LINKS, type PageKey } from '../data/navigation';

interface NavbarProps {
  currentPage: PageKey;
  onContactClick: () => void;
}

const NAV_LINKS = SITE_LINKS.filter((link) => link.page !== 'home');

export default function Navbar({ currentPage, onContactClick }: NavbarProps) {
  const enabled = useMotionAllowed();
  const bookAfterClose = useRef(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-30 w-full bg-[#c2d3d7]">
      <div className="w-[90%] max-w-350 mx-auto py-3 sm:py-5 flex items-center justify-between gap-8">
        <a
          href="/"
          onClick={() => setMobileOpen(false)}
          className="font-display text-[22px] sm:text-[24px] font-bold tracking-[-0.03em] text-[#172326] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine rounded-sm"
        >
          {siteName.toUpperCase()}
        </a>

        <div className="hidden md:flex items-center gap-7 lg:gap-9">
          <nav aria-label="Primary navigation" className="flex items-center gap-7 lg:gap-9">
            {NAV_LINKS.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <a
                  key={link.page}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={[
                    'text-[14.5px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine rounded-sm underline-offset-4',
                    isActive
                      ? 'font-semibold text-[#0d1f22] underline decoration-pine'
                      : 'font-normal text-[#1e3135] hover:text-[#0d1f22] hover:underline decoration-pine/40',
                  ].join(' ')}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <motion.button
            whileHover={enabled ? { scale: 1.05 } : undefined}
            whileTap={enabled ? { scale: 0.95 } : undefined}
            type="button"
            onClick={onContactClick}
            className="inline-flex items-center justify-center rounded-full bg-[#224c53] px-6 py-2.5 text-[14px] font-medium text-white hover:bg-[#193b40] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-[#c2d3d7]"
          >
            Contact us
          </motion.button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#153136] hover:bg-white/40 transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence
        onExitComplete={() => {
          if (bookAfterClose.current) {
            bookAfterClose.current = false;
            onContactClick();
          }
        }}
      >
        {mobileOpen && (
          <motion.div
            initial={enabled ? { height: 0, opacity: 0 } : false}
            animate={{ height: 'auto', opacity: 1 }}
            exit={enabled ? { height: 0, opacity: 0 } : undefined}
            transition={{ duration: enabled ? 0.32 : 0, ease: easeOut }}
            className="overflow-hidden md:hidden w-[90%] max-w-350 mx-auto pb-4 pt-2 border-t border-pine/12 flex flex-col gap-1 bg-[#c2d3d7]"
          >
            {NAV_LINKS.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <a
                  key={link.page}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={[
                    'py-2.5 px-2 text-[15px] rounded-lg transition-colors',
                    isActive
                      ? 'font-semibold text-[#0d1f22] bg-white/45'
                      : 'font-medium text-[#1c3539] hover:bg-white/40',
                  ].join(' ')}
                >
                  {link.label}
                </a>
              );
            })}
            <button
              type="button"
              onClick={() => {
                bookAfterClose.current = true;
                setMobileOpen(false);
              }}
              className="mt-2 w-full inline-flex items-center justify-center rounded-full bg-[#224c53] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#193b40] transition-colors cursor-pointer"
            >
              Contact us
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
