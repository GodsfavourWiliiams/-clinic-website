import { useAnimate } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useEffect, useState, type FormEvent } from 'react';
import type { AppointmentRecord } from '../data/clinic-data';
import { useMotionAllowed } from '../motion/preferences';

interface AppointmentFormProps {
  formId: string;
  selectedDepartment?: string;
  onSuccess: (record: AppointmentRecord) => void;
  compact?: boolean;
}

export default function AppointmentForm({
  formId,
  selectedDepartment,
  onSuccess,
  compact = false,
}: AppointmentFormProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [showErrors, setShowErrors] = useState(false);
  const [form, animate] = useAnimate<HTMLFormElement>();
  const motionAllowed = useMotionAllowed();
  const [submittedRecord, setSubmittedRecord] = useState<AppointmentRecord | null>(null);

  const [todayStr, setTodayStr] = useState<string>();
  useEffect(() => {
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    setTodayStr(today.toISOString().slice(0, 10));
  }, []);

  const trimmedName = fullName.trim();
  const trimmedEmail = email.trim();
  const errors = {
    name: trimmedName.length < 2 ? 'Enter your full name.' : undefined,
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
      ? undefined
      : 'Enter a valid email address.',
    date: !date || (todayStr && date < todayStr) ? 'Select today or a future date.' : undefined,
  };

  function validation(field: keyof typeof errors) {
    const message = showErrors ? errors[field] : undefined;
    return {
      required: true,
      'aria-invalid': message ? true : undefined,
      'aria-description': message,
    };
  }

  function highlightInvalidFields() {
    if (!form.current) return;
    const invalid = form.current.querySelectorAll<HTMLInputElement>('input[aria-invalid="true"]');
    invalid[0]?.focus();
    if (motionAllowed && invalid.length) {
      animate(invalid, { x: [0, -5, 5, -4, 4, -2, 2, 0] }, { duration: 0.36, ease: 'easeOut' });
    }
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (Object.values(errors).some(Boolean)) {
      setShowErrors(true);
      // Focus after React has applied the field descriptions, including on repeat submissions.
      requestAnimationFrame(highlightInvalidFields);
      return;
    }

    setShowErrors(false);
    const record: AppointmentRecord = {
      id: `${Date.now()}`,
      fullName: trimmedName,
      email: trimmedEmail,
      date,
      department: selectedDepartment || undefined,
      createdAt: new Date().toISOString(),
    };

    onSuccess(record);
    setSubmittedRecord(record);
    setFullName('');
    setEmail('');
    setDate('');
  };

  const insetInputClass =
    'w-full h-[48px] rounded-[11px] bg-[#366268] px-4 text-[14px] text-white placeholder:text-[#cfe1e4]/75 border border-transparent focus:outline-none focus:border-[#85b2c2]/80 aria-[invalid=true]:border-red-400 aria-[invalid=true]:focus:border-red-400 aria-[invalid=true]:ring-1 aria-[invalid=true]:ring-red-400 aria-[invalid=true]:focus:ring-2 transition-[border-color,box-shadow] duration-150';

  if (submittedRecord) {
    const formattedDate = new Date(`${submittedRecord.date}T12:00:00`).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    return (
      <div className="flex flex-col justify-center gap-3.5 py-4 text-white animate-story-fade">
        <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#84b0be]/25 text-[#c0e2ec] shadow-[inset_0_1px_3px_rgba(10,32,36,0.3)]">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="font-display text-[19px] font-semibold leading-snug text-white">
          Appointment Requested
        </h3>
        <p className="text-[13.5px] leading-relaxed text-[#d7e9ec]">
          Thank you, <span className="font-medium text-white">{submittedRecord.fullName}</span>. Our
          care team received your request for{' '}
          <span className="font-medium text-white">{formattedDate}</span>
          {submittedRecord.department ? ` (${submittedRecord.department})` : ''} and will confirm by
          email at <span className="underline decoration-white/40">{submittedRecord.email}</span>.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedRecord(null)}
          className="mt-2 w-full h-[46px] rounded-full bg-[#86b2c2] hover:bg-[#95c0cf] px-4 text-[14px] font-semibold text-[#113137] shadow-[inset_0_1px_0_rgba(255,255,255,0.4)] transition-colors cursor-pointer"
        >
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <form
      ref={form}
      onSubmit={handleSubmit}
      noValidate
      className={compact ? 'space-y-3.5' : 'space-y-4'}
    >
      {selectedDepartment && (
        <div className="flex items-center justify-between text-[12px] text-[#cfe5e8] pb-0.5">
          <span>Selected: {selectedDepartment}</span>
        </div>
      )}

      <div>
        <label
          htmlFor={`${formId}-name`}
          className="block text-[12.5px] font-medium text-white/95 mb-1.5"
        >
          Full Name
        </label>
        <input
          id={`${formId}-name`}
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          {...validation('name')}
          placeholder="Enter your full name"
          autoComplete="name"
          className={insetInputClass}
        />
      </div>

      <div>
        <label
          htmlFor={`${formId}-email`}
          className="block text-[12.5px] font-medium text-white/95 mb-1.5"
        >
          Email Address
        </label>
        <input
          id={`${formId}-email`}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          {...validation('email')}
          placeholder="Enter your email address"
          autoComplete="email"
          className={insetInputClass}
        />
      </div>

      <div>
        <label
          htmlFor={`${formId}-date`}
          className="block text-[12.5px] font-medium text-white/95 mb-1.5"
        >
          Appointment Date
        </label>
        <input
          id={`${formId}-date`}
          type="date"
          min={todayStr}
          value={date}
          onChange={(e) => setDate(e.target.value)}
          {...validation('date')}
          className={`dark-date-input ${insetInputClass}`}
        />
      </div>

      <button
        type="submit"
        className={[
          'w-full rounded-full bg-[#86b2c2] hover:bg-[#95c0cf] active:scale-[0.99] px-5 text-[14px] font-semibold text-[#113137] shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_2px_6px_rgba(8,26,30,0.18)] transition-transform duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80',
          compact ? 'mt-2 h-[48px]' : 'mt-3 h-[50px]',
        ].join(' ')}
      >
        Book Appointment
      </button>
    </form>
  );
}
