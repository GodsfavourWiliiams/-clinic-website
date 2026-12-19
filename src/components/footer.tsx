import { siteName, profiles, contactEmail } from '../data/site';
import { SERVICES, type ServiceItem } from '../data/clinic-data';
import { SITE_LINKS } from '../data/navigation';

interface FooterProps {
  onSelectService: (service: ServiceItem) => void;
}

export default function Footer({ onSelectService }: FooterProps) {
  return (
    <footer className="w-full bg-gradient-to-b from-canvas via-[#e4edf1] to-[#98b4c2] pt-14 sm:pt-18 pb-2 sm:pb-3 overflow-hidden">
      <div className="w-[90%] max-w-350 mx-auto">
        <div
          data-footer-links
          className="grid grid-cols-2 sm:grid-cols-[1fr_1fr_1.15fr] gap-10 pb-12 sm:pb-14"
        >
          <nav aria-label="Footer navigation" className="flex flex-col gap-3">
            {SITE_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[15.5px] font-normal text-[#1e3539] hover:text-[#0d2226] hover:underline underline-offset-4 transition-colors w-fit"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            {SERVICES.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelectService(service)}
                className="text-left text-[15.5px] font-normal text-[#1e3539] hover:text-[#0d2226] hover:underline underline-offset-4 transition-colors w-fit cursor-pointer"
              >
                {service.title}
              </button>
            ))}
          </div>

          <div className="col-span-2 sm:col-span-1 flex flex-col items-start sm:items-end text-left sm:text-right">
            <a
              href={`mailto:${contactEmail}`}
              className="text-[14px] font-medium text-[#1c353a] hover:underline underline-offset-4"
            >
              {contactEmail}
            </a>
            <p className="text-[13.5px] text-[#3f595e] mt-1.5 tabular-nums">
              Mon – Fri &bull; 8:00 AM – 6:00 PM
            </p>

            <div className="flex items-center gap-3 mt-5">
              <a
                href={profiles.facebook}
                aria-label={`${siteName} on Facebook`}
                aria-hidden={!profiles.facebook}
                className="w-9 h-9 rounded-full border border-pine/45 flex items-center justify-center text-pine hover:bg-pine hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                  <path d="M13.6 20.5v-7.7h2.6l.4-3h-3V7.9c0-.9.3-1.5 1.5-1.5h1.6V3.7c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.1H7.7v3h2.6v7.7h3.3z" />
                </svg>
              </a>
              <a
                href={profiles.x}
                aria-label={`${siteName} on X`}
                aria-hidden={!profiles.x}
                className="w-9 h-9 rounded-full border border-pine/45 flex items-center justify-center text-pine hover:bg-pine hover:text-white transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href={profiles.instagram}
                aria-label={`${siteName} on Instagram`}
                aria-hidden={!profiles.instagram}
                className="w-9 h-9 rounded-full border border-pine/45 flex items-center justify-center text-pine hover:bg-pine hover:text-white transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-4 h-4 fill-none stroke-current"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
                  <circle cx="12" cy="12" r="3.8" />
                  <circle cx="17.2" cy="6.8" r="0.9" className="fill-current stroke-none" />
                </svg>
              </a>
              {profiles.linkedin && (
                <a
                  href={profiles.linkedin}
                  aria-label={`${siteName} on LinkedIn`}
                  className="w-9 h-9 rounded-full border border-pine/45 flex items-center justify-center font-bold text-pine hover:bg-pine hover:text-white transition-colors"
                >
                  in
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="pb-2.5 flex items-center justify-end">
          <p className="text-[11.5px] text-[#3d5458]">©{siteName}. All rights reserved.</p>
        </div>
        <div className="border-t border-pine/25 mb-5 sm:mb-6" />
      </div>

      <div className="w-[90%] max-w-350 mx-auto select-none @container" aria-hidden="true">
        <p
          data-wordmark
          className="font-display font-bold uppercase text-center text-[#2c5055] leading-[0.9] tracking-[-0.04em] whitespace-pre"
          style={{ fontSize: `min(${Math.min(15.3, 125 / siteName.length)}cqw, 13rem)` }}
        >
          {Array.from(siteName.toUpperCase(), (letter, i) => (
            <span key={i} className="inline-block">
              {letter}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
