import { motion } from 'framer-motion';
import { dialogMotion, overlayMotion } from '../motion/transitions';
import { useMotionAllowed } from '../motion/preferences';
import { siteName } from '../data/site';
import { ArrowUpRight, Check, Clock, X } from 'lucide-react';
import { useEffect } from 'react';
import type { DoctorItem, ServiceItem } from '../data/clinic-data';

interface ServiceDetailModalProps {
  detail: ServiceItem | DoctorItem;
  onClose: () => void;
  onBookDepartment: (department: string) => void;
}

export default function ServiceDetailModal({
  detail,
  onClose,
  onBookDepartment,
}: ServiceDetailModalProps) {
  const enabled = useMotionAllowed();
  const service = 'title' in detail ? detail : null;
  const doctor = 'name' in detail ? detail : null;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <motion.div
      data-lenis-prevent
      {...overlayMotion(enabled)}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0d2428]/55 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={service?.title ?? doctor?.name}
      onClick={onClose}
    >
      <motion.div
        {...dialogMotion(enabled)}
        className="relative w-full max-w-[600px] max-h-[90svh] overflow-y-auto rounded-[26px] bg-canvas shadow-[0_24px_70px_rgba(12,38,42,0.28)] overflow-x-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details"
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/90 text-pine hover:bg-white shadow-sm transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {service && (
          <div>
            <div className="relative h-48 sm:h-56 w-full bg-aqua-soft overflow-hidden">
              <img
                src={service.image}
                alt={service.imageAlt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#123338]/75 via-[#123338]/20 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <p className="text-[12px] font-medium text-[#d5e9ed] mb-1">
                  {siteName} Department · Lead: {service.leadDoctor}
                </p>
                <h3 className="font-display text-[26px] sm:text-[30px] font-semibold text-white leading-tight">
                  {service.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <p className="text-[15px] leading-relaxed text-[#42585c]">
                {service.extendedDescription}
              </p>

              <div className="grid sm:grid-cols-2 gap-2.5">
                {service.highlights.map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-[13.5px] text-[#1d393e]">
                    <span className="mt-0.5 inline-flex items-center justify-center w-4 h-4 rounded-full bg-aqua-soft text-pine shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#d8e6e9]">
                <div className="inline-flex items-center gap-2 text-[13px] text-[#4e6468]">
                  <Clock className="w-4 h-4 text-pine" />
                  <span>{service.typicalVisit}</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onBookDepartment(service.title);
                    onClose();
                  }}
                  className="inline-flex items-center gap-2.5 rounded-full bg-pine pl-5 pr-2 py-2 text-[13.5px] font-medium text-white hover:bg-[#13383e] transition-colors cursor-pointer"
                >
                  <span>Book {service.title}</span>
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white text-pine">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        )}

        {doctor && (
          <div className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
              <div className="w-36 h-40 rounded-[20px] overflow-hidden bg-white shrink-0 flex items-end justify-center">
                <img
                  src={doctor.image}
                  alt={doctor.imageAlt}
                  className="w-full h-full object-contain object-bottom mix-blend-multiply"
                />
              </div>
              <div className="text-center sm:text-left">
                <p className="text-[12.5px] font-medium text-[#527075]">
                  {doctor.department} · {doctor.experience}
                </p>
                <h3 className="font-display text-[26px] font-semibold text-slate-ink mt-1">
                  {doctor.name}
                </h3>
                <p className="text-[14px] font-medium text-pine mt-0.5">{doctor.role}</p>
                <p className="text-[14.5px] leading-relaxed text-[#4b6165] mt-3.5">{doctor.bio}</p>
                <p className="text-[12.5px] text-[#60777b] mt-3">{doctor.education}</p>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#d8e6e9] flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-[13.5px] font-medium text-[#435b5f] hover:text-slate-ink transition-colors cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  onBookDepartment(`${doctor.department} — ${doctor.name}`);
                  onClose();
                }}
                className="inline-flex items-center gap-2.5 rounded-full bg-pine pl-5 pr-2 py-2 text-[13.5px] font-medium text-white hover:bg-[#13383e] transition-colors cursor-pointer"
              >
                <span>Book with {doctor.name.split(' ')[1]}</span>
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white text-pine">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
