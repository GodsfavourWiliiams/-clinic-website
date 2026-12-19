import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { SITE_LINKS, type PageKey } from '../data/navigation';

interface NavbarProps {
  currentPage: PageKey;
  onNavigate: (page: PageKey) => void;
  onContactClick: () => void;
}

const NAV_LINKS = SITE_LINKS.filter((link) => link.page !== 'home');

export default function Navbar({ currentPage, onNavigate, onContactClick }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: PageKey) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="relative z-30 w-full bg-[#c2d3d7]">
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-4 sm:py-5 flex items-center justify-between gap-8">
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-display text-[22px] sm:text-[24px] font-bold tracking-[-0.03em] text-[#172326] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine rounded-sm"
        >
          MEDICARE<span className="font-extrabold">+</span>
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
                  onClick={(e) => handleLinkClick(e, link.page)}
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

          <button
            type="button"
            onClick={onContactClick}
            className="inline-flex items-center justify-center rounded-full bg-[#224c53] px-6 py-2.5 text-[14px] font-medium text-white hover:bg-[#193b40] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine focus-visible:ring-offset-2 focus-visible:ring-offset-[#c2d3d7]"
          >
            Contact us
          </button>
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

      {mobileOpen && (
        <div className="md:hidden px-6 pb-4 pt-2 border-t border-pine/12 flex flex-col gap-1 bg-[#c2d3d7]">
          {NAV_LINKS.map((link) => {
            const isActive = currentPage === link.page;
            return (
              <a
                key={link.page}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, link.page)}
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
              setMobileOpen(false);
              onContactClick();
            }}
            className="mt-2 w-full inline-flex items-center justify-center rounded-full bg-[#224c53] px-5 py-3 text-[14px] font-medium text-white hover:bg-[#193b40] transition-colors cursor-pointer"
          >
            Contact us
          </button>
        </div>
      )}
    </header>
  );
}
