import { useEffect, useState } from 'react';
import { CheckCircle2, Mail, Phone, X } from 'lucide-react';
import { TRUST_INFO } from '../data/siteData';

export type InquiryMode = 'donate' | 'inquiry';

export interface SavedSubmission {
  id: string;
  mode: InquiryMode;
  cause: string;
  name: string;
  phone: string;
  kendra: string;
  note: string;
  submittedAt: string;
}

interface InquiryModalProps {
  open: boolean;
  mode: InquiryMode;
  initialCause?: string;
  onClose: () => void;
  onSaveSubmission: (entry: SavedSubmission) => void;
}

const CAUSE_OPTIONS = [
  'Tribal Upliftment',
  'Animal Welfare',
  'Education',
  "Children's Chovihar",
  'Jain Cultural Activities',
  'Mahaveer Khichadi Ghar',
  'Volunteer at a Kendra',
  'General Trust Inquiry',
];

export function InquiryModal({
  open,
  mode,
  initialCause,
  onClose,
  onSaveSubmission,
}: InquiryModalProps) {
  const [cause, setCause] = useState(initialCause || 'Tribal Upliftment');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [kendra, setKendra] = useState(TRUST_INFO.kendras[0]);
  const [note, setNote] = useState('');
  const [submitted, setSubmitted] = useState<SavedSubmission | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (open) {
      setCause(initialCause || (mode === 'donate' ? 'Tribal Upliftment' : 'General Trust Inquiry'));
      setSubmitted(null);
      setError('');
    }
  }, [open, initialCause, mode]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please enter your name and phone number so the trust office can reach you.');
      return;
    }
    const entry: SavedSubmission = {
      id: `VSD-${Date.now().toString().slice(-6)}`,
      mode,
      cause,
      name: name.trim(),
      phone: phone.trim(),
      kendra,
      note: note.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
    };
    onSaveSubmission(entry);
    setSubmitted(entry);
    setName('');
    setPhone('');
    setNote('');
    setError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-[1px] cursor-pointer"
      />

      <div className="relative z-10 w-full max-w-lg bg-light-surface-container-lowest border border-light-outline-variant rounded-md shadow-xl overflow-hidden max-h-[90vh] flex flex-col">
        <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-md bg-light-surface-container-low">
          <div>
            <h2
              id="inquiry-modal-title"
              className="font-headline text-headline-sm md:text-headline-md text-light-on-surface font-semibold"
            >
              {mode === 'donate' ? 'Donate & Sponsorship Inquiry' : 'Ask the Trust Office'}
            </h2>
            <p className="font-label text-label-sm text-light-on-surface-variant">
              {TRUST_INFO.name} · 12A Certified Charitable Trust
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-md border border-light-outline-variant bg-light-surface-container-lowest flex items-center justify-center text-light-on-surface hover:bg-light-surface-container cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-gutter-lg overflow-y-auto flex flex-col gap-gutter-md">
          {submitted ? (
            <div className="flex flex-col gap-gutter-md py-2">
              <div className="flex items-start gap-gutter-sm">
                <CheckCircle2 className="w-6 h-6 text-light-primary shrink-0 mt-0.5" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <h3 className="font-title text-title-lg text-light-on-surface font-bold">
                    Inquiry Saved Locally
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant">
                    Reference <span className="font-mono font-medium">{submitted.id}</span> for{' '}
                    <strong>{submitted.cause}</strong>. Because online payments are confirmed
                    directly by trust accounts, please call or email the office below to complete
                    your {mode === 'donate' ? 'contribution' : 'request'}.
                  </p>
                </div>
              </div>

              <div className="bg-light-surface-container-low border border-light-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-xs font-body text-body-sm tabular-nums">
                <a
                  href={`tel:${TRUST_INFO.helplines.general.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-gutter-xs text-light-primary font-bold hover:underline"
                >
                  <Phone className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {TRUST_INFO.helplines.generalContactName}: {TRUST_INFO.helplines.general}
                  </span>
                </a>
                <a
                  href={`mailto:${TRUST_INFO.email}`}
                  className="inline-flex items-center gap-gutter-xs text-light-primary font-bold hover:underline"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{TRUST_INFO.email}</span>
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-full bg-light-primary text-light-on-primary py-2.5 px-gutter-lg rounded-md font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <p className="font-body text-body-sm text-light-on-surface-variant">
                {mode === 'donate'
                  ? 'Share which program you wish to support. Official bank details and 12A tax-exempt receipts are issued directly by the Opera House head office.'
                  : 'Send a note with your preferred Kendra and topic, or reach our direct helplines listed below.'}
              </p>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="cause-select"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Program / Topic
                </label>
                <select
                  id="cause-select"
                  value={cause}
                  onChange={(e) => setCause(e.target.value)}
                  className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  {CAUSE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="donor-name"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Your Name
                  </label>
                  <input
                    id="donor-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="donor-phone"
                    className="font-label text-label-md text-light-on-surface"
                  >
                    Phone Number
                  </label>
                  <input
                    id="donor-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91"
                    className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface tabular-nums focus:outline-none focus:border-light-primary"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="kendra-select"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Nearest Mumbai Kendra
                </label>
                <select
                  id="kendra-select"
                  value={kendra}
                  onChange={(e) => setKendra(e.target.value)}
                  className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary"
                >
                  {TRUST_INFO.kendras.map((k) => (
                    <option key={k} value={k}>
                      {k}
                    </option>
                  ))}
                  <option value="Outside Mumbai / Gujarat">Outside Mumbai / Gujarat</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="donor-note"
                  className="font-label text-label-md text-light-on-surface"
                >
                  Note (Optional)
                </label>
                <textarea
                  id="donor-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="E.g., sponsoring student kits, volunteering on Sundays, or schedule question"
                  className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary resize-none"
                />
              </div>

              {error && (
                <p className="font-body text-body-sm text-light-error bg-light-error-container/50 rounded-sm px-3 py-2">
                  {error}
                </p>
              )}

              <div className="flex items-center justify-end gap-gutter-sm pt-2 border-t border-light-outline-variant">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-gutter-md py-2.5 rounded-md border border-light-outline-variant font-label text-label-lg text-light-on-surface hover:bg-light-surface-container-low cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-gutter-lg py-2.5 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
                >
                  {mode === 'donate' ? 'Save Sponsorship Note' : 'Save Inquiry'}
                </button>
              </div>

              <div className="bg-light-surface-container-low rounded-md px-gutter-md py-gutter-sm flex flex-wrap items-center justify-between gap-2 text-body-sm text-light-on-surface-variant tabular-nums">
                <span>Direct: {TRUST_INFO.helplines.general}</span>
                <span>{TRUST_INFO.email}</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
