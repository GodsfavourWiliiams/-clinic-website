import { motion } from 'framer-motion';
import { useMotionAllowed } from '../motion/preferences';

interface FilterTabsProps<T extends string> {
  options: { id: T; label: string }[];
  selected: T;
  onChange: (key: T) => void;
}

export default function FilterTabs<T extends string>({
  options,
  selected,
  onChange,
}: FilterTabsProps<T>) {
  const enabled = useMotionAllowed();
  return (
    <div className="flex flex-wrap items-center gap-2 lg:max-w-[48%]">
      {options.map(({ id, label }) => (
        <motion.button
          key={id}
          type="button"
          aria-pressed={selected === id}
          onClick={() => onChange(id)}
          whileHover={enabled ? { y: -3 } : undefined}
          whileTap={enabled ? { scale: 0.95 } : undefined}
          className={`relative isolate px-4 py-2 rounded-full text-[13px] font-medium transition-colors cursor-pointer whitespace-nowrap bg-white/75 ${selected === id ? 'text-white' : 'text-[#224046] hover:bg-white'}`}
        >
          {selected === id && (
            <motion.span
              layoutId={enabled ? 'active-filter' : undefined}
              transition={{ type: 'spring', stiffness: 390, damping: 32 }}
              className="absolute inset-0 -z-10 rounded-full bg-[#224f55]"
            />
          )}
          {label}
        </motion.button>
      ))}
    </div>
  );
}
