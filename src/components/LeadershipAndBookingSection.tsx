import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import { DiagnosticSnapshot, PRACTICE_AREAS } from '../data/consultancyData';

interface LeadershipAndBookingSectionProps {
  selectedPracticeId: string;
  attachedDiagnostic: DiagnosticSnapshot | null;
  onClearDiagnostic: () => void;
}

interface FormState {
  fullName: string;
  workEmail: string;
  companyName: string;
  headcountBand: string;
  mandateFocus: string;
  notes: string;
}

interface FormErrors {
  fullName?: string;
  workEmail?: string;
  companyName?: string;
}

const HEADCOUNT_BANDS = [
  '250 – 500 employees',
  '500 – 1,500 employees',
  '1,500 – 5,000 employees',
  '5,000+ employees',
];

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function LeadershipAndBookingSection({
  selectedPracticeId,
  attachedDiagnostic,
  onClearDiagnostic,
}: LeadershipAndBookingSectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    workEmail: '',
    companyName: '',
    headcountBand: '500 – 1,500 employees',
    mandateFocus: selectedPracticeId || PRACTICE_AREAS[0].id,
    notes: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (selectedPracticeId) {
      setForm((prev) => ({ ...prev, mandateFocus: selectedPracticeId }));
    }
  }, [selectedPracticeId]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name and title.';
    }
    if (!form.companyName.trim()) {
      nextErrors.companyName = 'Please enter your organization name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!form.workEmail.trim()) {
      nextErrors.workEmail = 'Corporate email address is required.';
    } else if (!emailPattern.test(form.workEmail.trim())) {
      nextErrors.workEmail = 'Enter a valid corporate email address (e.g. name@company.com).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate clean async confirmation turnaround without external latency leaks
    window.setTimeout(() => {
      const code = `WD-${Math.floor(100000 + Math.random() * 900000)}`;
      setIsSubmitting(false);
      setSubmittedRef(code);
    }, 350);
  };

  const handleResetSubmission = () => {
    setSubmittedRef(null);
    setForm({
      fullName: '',
      workEmail: '',
      companyName: '',
      headcountBand: '500 – 1,500 employees',
      mandateFocus: PRACTICE_AREAS[0].id,
      notes: '',
    });
    setErrors({});
  };

  const selectedPracticeTitle =
    PRACTICE_AREAS.find((p) => p.id === form.mandateFocus)?.title ?? PRACTICE_AREAS[0].title;

  return (
    <section id="contact-us" className="bg-[#F8F9FB] py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#6B1D2F] mb-2">Contact Us</p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#10254D] text-balance">
                Connect with WeDream Consultancy in Addis Ababa.
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Reach our advisory desk directly by phone or email, or submit your corporate
                consultation brief using the intake form.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
              <div>
                <div className="text-xs font-semibold text-[#6B1D2F] mb-1">Office Address</div>
                <div className="text-base font-semibold text-[#10254D]">
                  Addis Ababa · Arat Killo
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="text-xs font-semibold text-[#6B1D2F] mb-1">Phone</div>
                <a
                  href="tel:+251954353624"
                  className="font-mono text-base font-medium text-[#10254D] hover:text-[#6B1D2F] tabular-nums"
                >
                  +251954353624
                </a>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="text-xs font-semibold text-[#6B1D2F] mb-1">Email</div>
                <a
                  href="mailto:info@wedreameth.com"
                  className="font-mono text-base font-medium text-[#10254D] hover:text-[#6B1D2F]"
                >
                  info@wedreameth.com
                </a>
              </div>
            </div>
          </div>

          {/* Right column: Validated Consultation Intake Form */}
          <div
            id="consultation"
            className="lg:col-span-7 scroll-mt-24 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 lg:p-10"
          >
            <div className="pb-6 border-b border-slate-200">
              <p className="text-sm font-medium text-[#6B1D2F] mb-1">
                Corporate Mandate Intake
              </p>
              <h3 className="text-2xl font-semibold tracking-tight text-[#10254D]">
                Schedule an executive discovery briefing
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Share your hiring horizon, HR advisory goals, or event management needs. A senior
                advisor responds within one business day.
              </p>
            </div>

            {submittedRef ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 p-6 bg-[#F8F9FB] border border-slate-200 rounded-lg space-y-4"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#10254D] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-base font-semibold text-[#10254D]">
                      Consultation Brief Logged · Reference{' '}
                      <span className="font-mono text-[#6B1D2F]">{submittedRef}</span>
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      Thank you, {form.fullName}. Your brief for{' '}
                      <span className="font-medium text-slate-900">{form.companyName}</span>{' '}
                      regarding <span className="font-medium text-slate-900">{selectedPracticeTitle}</span>{' '}
                      has been routed to our partner desk. A confirmation calendar invite will be
                      sent to <span className="font-mono text-xs text-slate-800">{form.workEmail}</span>.
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={handleResetSubmission}
                    className="text-sm font-medium text-[#10254D] hover:text-[#6B1D2F] transition-colors cursor-pointer"
                  >
                    Submit another corporate inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                {attachedDiagnostic && (
                  <div className="p-4 bg-[#F8F9FB] border border-[#855A0E]/35 rounded-md flex items-start justify-between gap-4">
                    <div className="text-xs text-slate-700 space-y-1">
                      <div className="font-semibold text-[#10254D]">
                        Attached Workforce Diagnostic Summary
                      </div>
                      <div className="font-mono tabular-nums text-slate-600">
                        {attachedDiagnostic.headcount.toLocaleString()} staff ·{' '}
                        {attachedDiagnostic.attritionRate}% attrition ·{' '}
                        {attachedDiagnostic.openMandates} open roles · Est. savings{' '}
                        <span className="text-[#855A0E] font-medium">
                          {formatCurrency(attachedDiagnostic.projectedSavings)}/yr
                        </span>
                      </div>
                      <div className="text-slate-600">
                        Program: {attachedDiagnostic.recommendedProgram}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={onClearDiagnostic}
                      aria-label="Remove attached diagnostic summary"
                      className="p-1 text-slate-400 hover:text-[#6B1D2F] transition-colors cursor-pointer shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="intake-name"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Full Name &amp; Role
                    </label>
                    <input
                      id="intake-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, fullName: e.target.value }));
                        if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                      }}
                      placeholder="e.g. Sarah Jenkins, VP People"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D] ${
                        errors.fullName ? 'border-[#6B1D2F]' : 'border-slate-300'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#6B1D2F]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="intake-email"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Corporate Email
                    </label>
                    <input
                      id="intake-email"
                      type="email"
                      value={form.workEmail}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, workEmail: e.target.value }));
                        if (errors.workEmail)
                          setErrors((prev) => ({ ...prev, workEmail: undefined }));
                      }}
                      placeholder="name@enterprise.com"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D] ${
                        errors.workEmail ? 'border-[#6B1D2F]' : 'border-slate-300'
                      }`}
                    />
                    {errors.workEmail && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#6B1D2F]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.workEmail}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="intake-company"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Organization Name
                    </label>
                    <input
                      id="intake-company"
                      type="text"
                      value={form.companyName}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, companyName: e.target.value }));
                        if (errors.companyName)
                          setErrors((prev) => ({ ...prev, companyName: undefined }));
                      }}
                      placeholder="Organization or holding group"
                      className={`w-full px-3.5 py-2.5 text-sm bg-white border rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D] ${
                        errors.companyName ? 'border-[#6B1D2F]' : 'border-slate-300'
                      }`}
                    />
                    {errors.companyName && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#6B1D2F]">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.companyName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="intake-headcount"
                      className="block text-sm font-medium text-slate-800 mb-1.5"
                    >
                      Organization Headcount
                    </label>
                    <select
                      id="intake-headcount"
                      value={form.headcountBand}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, headcountBand: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                    >
                      {HEADCOUNT_BANDS.map((band) => (
                        <option key={band} value={band}>
                          {band}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="intake-mandate"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Primary Practice Mandate
                  </label>
                  <select
                    id="intake-mandate"
                    value={form.mandateFocus}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, mandateFocus: e.target.value }))
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                  >
                    {PRACTICE_AREAS.map((practice) => (
                      <option key={practice.id} value={practice.id}>
                        {practice.number} {practice.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="intake-notes"
                    className="block text-sm font-medium text-slate-800 mb-1.5"
                  >
                    Mandate Context &amp; Target Timeline (Optional)
                  </label>
                  <textarea
                    id="intake-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                    placeholder="Outline open leadership roles, regional footprint, or internal retention bottlenecks..."
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white bg-[#10254D] hover:bg-[#173366] disabled:bg-slate-400 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10254D]"
                  >
                    {isSubmitting ? 'Submitting Consultation Brief...' : 'Request Partner Consultation'}
                  </button>
                  <p className="mt-2.5 text-xs text-slate-500 text-center">
                    All executive search and organizational briefs are held under strict NDA.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
