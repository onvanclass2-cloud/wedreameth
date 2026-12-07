import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, X } from 'lucide-react';
import {
  DiagnosticSnapshot,
  MANAGING_PARTNERS,
  PRACTICE_AREAS,
} from '../data/consultancyData';
import { ResilientImage } from './ResilientImage';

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
    <section id="leadership" className="bg-[#F8F9FB] py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: Managing Partners */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-sm font-medium text-[#6B1D2F] mb-2">Advisory Leadership</p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#10254D] text-balance">
                Direct partner stewardship on every retained engagement.
              </h2>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Mandates are led directly by senior managing partners from brief definition through
                180-day executive onboarding—never delegated to junior sourcing desks.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {MANAGING_PARTNERS.map((partner) => (
                <article
                  key={partner.id}
                  className="bg-white border border-slate-200 rounded-lg overflow-hidden flex flex-col"
                >
                  <div className="aspect-[3/4] bg-slate-100 border-b border-slate-200 overflow-hidden">
                    <ResilientImage
                      src={partner.image}
                      alt={partner.imageAlt}
                      fallbackTitle={partner.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-slate-500 mb-1">
                        {partner.office} <span aria-hidden="true">·</span>{' '}
                        <span className="text-[#855A0E] font-medium">{partner.tenure}</span>
                      </div>
                      <h3 className="text-lg font-semibold text-[#10254D]">{partner.name}</h3>
                      <p className="text-xs font-medium text-[#6B1D2F] mt-0.5">{partner.role}</p>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">{partner.bio}</p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                      {partner.focus}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Right column: Contact Us & Validated Consultation Intake Form */}
          <div
            id="consultation"
            className="lg:col-span-6 scroll-mt-24 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 lg:p-10"
          >
            <div id="contact-us" className="scroll-mt-24 pb-6 border-b border-slate-200">
              <p className="text-sm font-medium text-[#6B1D2F] mb-1">
                Contact Us · Corporate Mandate Intake
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-[#10254D]">
                Schedule an executive discovery briefing
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Share your hiring horizon or internal talent optimization priorities. A managing
                partner responds within one business day with a proposed diagnostic agenda.
              </p>
              <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
                <span className="font-medium text-[#10254D]">Addis Ababa · Arat Killo</span>
                <span aria-hidden="true" className="text-slate-300">|</span>
                <a
                  href="tel:+251954353624"
                  className="font-mono tabular-nums text-[#6B1D2F] hover:underline"
                >
                  +251954353624
                </a>
                <span aria-hidden="true" className="text-slate-300">|</span>
                <a
                  href="mailto:info@wedreameth.com"
                  className="font-mono text-[#10254D] hover:text-[#6B1D2F] hover:underline"
                >
                  info@wedreameth.com
                </a>
              </div>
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
