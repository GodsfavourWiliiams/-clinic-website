import { useMotionAllowed } from '../motion/preferences';
import { motion } from 'framer-motion';
import { DOCTORS, type DoctorItem } from '../data/clinic-data';

interface DoctorGridProps {
  onSelectDoctor: (doctor: DoctorItem) => void;
}

export default function DoctorGrid({ onSelectDoctor }: DoctorGridProps) {
  const enabled = useMotionAllowed();
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 sm:gap-x-7 gap-y-10">
      {DOCTORS.map((doctor) => (
        <motion.button
          data-doctor
          whileHover={enabled ? { y: -8, rotate: -1 } : undefined}
          whileTap={enabled ? { scale: 0.96 } : undefined}
          key={doctor.id}
          type="button"
          onClick={() => onSelectDoctor(doctor)}
          className="group flex flex-col items-center text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pine rounded-[20px] p-1"
        >
          <div className="relative w-full aspect-[4/4.6] flex items-end justify-center overflow-hidden">
            <img
              loading="lazy"
              decoding="async"
              src={doctor.image}
              alt={doctor.imageAlt}
              className="w-full h-full object-contain object-bottom mix-blend-multiply transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1.5 motion-safe:group-hover:scale-[1.02]"
            />
          </div>
          <h3 className="font-display text-[15.5px] sm:text-[16.5px] font-medium text-[#182e32] mt-4 group-hover:text-pine transition-colors">
            {doctor.name}
          </h3>
          <p className="text-[12.5px] sm:text-[13px] text-[#667d81] mt-0.5">{doctor.role}</p>
        </motion.button>
      ))}
    </div>
  );
}
