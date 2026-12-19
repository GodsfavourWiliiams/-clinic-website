import { CheckCircle2 } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { AppointmentRecord } from '../data/clinicData';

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
  const [error, setError] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<AppointmentRecord | null>(null);

  const todayStr = new Date().toISOString().split('T')[0];

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!date) {
      setError('Please select a preferred appointment date.');
      return;
    }

    setError(null);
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
    'w-full h-[48px] rounded-[11px] bg-[#366268] px-4 text-[14px] text-white placeholder:text-[#cfe1e4]/75 border border-transparent focus:outline-none focus:border-[#85b2c2]/80 transition-colors duration-150';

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
    <form onSubmit={handleSubmit} noValidate className={compact ? 'space-y-3.5' : 'space-y-4'}>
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
          onChange={(e) => {
            setFullName(e.target.value);
            if (error) setError(null);
          }}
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
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
          }}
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
          onChange={(e) => {
            setDate(e.target.value);
            if (error) setError(null);
          }}
          className={`dark-date-input ${insetInputClass}`}
        />
      </div>

      {error && (
        <p role="alert" className="text-[12.5px] font-medium text-[#ffd2cb]">
          {error}
        </p>
      )}

      <button
        type="submit"
        className={[
          'w-full rounded-full bg-[#86b2c2] hover:bg-[#95c0cf] active:scale-[0.99] px-5 text-[14px] font-semibold text-[#113137] shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_2px_6px_rgba(8,26,30,0.18)] transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80',
          compact ? 'mt-2 h-[48px]' : 'mt-3 h-[50px]',
        ].join(' ')}
      >
        Book Appointment
      </button>
    </form>
  );
}
