import { FormEvent, useState } from 'react';
import { AlertCircle, CheckCircle2, Eye, EyeOff } from 'lucide-react';

type AccountCategory = 'candidate' | 'volunteer-intern' | 'youth-schools' | 'employer';

interface SignUpFormState {
  category: AccountCategory;
  fullName: string;
  email: string;
  phone: string;
  organization: string;
  interestArea: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}

const ACCOUNT_CATEGORIES: { id: AccountCategory; label: string }[] = [
  { id: 'candidate', label: 'Job Seeker / Candidate' },
  { id: 'volunteer-intern', label: 'Volunteer / Intern' },
  { id: 'youth-schools', label: 'Youth & Schools Member' },
  { id: 'employer', label: 'Employer / Corporate Partner' },
];

const INTEREST_AREAS = [
  'HR Recruitment & Consultancy',
  'Volunteering & Internships',
  'WeDream Youth & Schools',
  'Event Management & Conferences',
];

export function SignUpSection() {
  const [form, setForm] = useState<SignUpFormState>({
    category: 'candidate',
    fullName: '',
    email: '',
    phone: '',
    organization: '',
    interestArea: INTEREST_AREAS[0],
    password: '',
    confirmPassword: '',
    acceptedTerms: false,
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!form.fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    if (!form.phone.trim()) {
      setError('Please enter your phone number.');
      return;
    }

    if (form.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!form.acceptedTerms) {
      setError('Please confirm your agreement to proceed with registration.');
      return;
    }

    setError('');
    const code = `WD-REG-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedRef(code);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setError('');
    setForm({
      category: 'candidate',
      fullName: '',
      email: '',
      phone: '',
      organization: '',
      interestArea: INTEREST_AREAS[0],
      password: '',
      confirmPassword: '',
      acceptedTerms: false,
    });
  };

  const selectedCategoryLabel =
    ACCOUNT_CATEGORIES.find((item) => item.id === form.category)?.label ?? '';

  return (
    <section
      id="sign-up"
      className="scroll-mt-16 bg-[#F8F9FB] py-16 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: Sign Up Overview */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#6B1D2F] mb-2">Sign Up</p>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#10254D] text-balance">
                Join the WeDream Consultancy Network
              </h1>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                Register to receive verified job and internship openings, youth leadership and
                Model UN updates, conference invitations, and tailored HR advisory access.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-lg p-6 space-y-4">
              <div className="text-xs font-semibold text-[#6B1D2F]">Member Benefits</div>
              <ul className="space-y-2.5 text-sm text-slate-700">
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 w-2 h-px bg-[#855A0E] shrink-0" />
                  <span>Early access to vetted HR placements and internship cohorts</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 w-2 h-px bg-[#855A0E] shrink-0" />
                  <span>Direct notifications for training clinics, MUN clubs, and forums</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-2 w-2 h-px bg-[#855A0E] shrink-0" />
                  <span>Dedicated Addis Ababa coordination for partner organizations</span>
                </li>
              </ul>

              <div className="pt-4 border-t border-slate-100 text-xs text-slate-600 space-y-1">
                <div>
                  Need assistance? Call{' '}
                  <a
                    href="tel:+251954353624"
                    className="font-mono font-medium text-[#10254D] hover:text-[#6B1D2F]"
                  >
                    +251954353624
                  </a>
                </div>
                <div>
                  Email{' '}
                  <a
                    href="mailto:info@wedreameth.com"
                    className="font-mono font-medium text-[#10254D] hover:text-[#6B1D2F]"
                  >
                    info@wedreameth.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Registration Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 lg:p-10">
            <div className="pb-5 border-b border-slate-200">
              <p className="text-sm font-medium text-[#6B1D2F] mb-1">Account Registration</p>
              <h2 className="text-2xl font-semibold tracking-tight text-[#10254D]">
                Create Your Profile
              </h2>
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
                      Registration Complete · ID{' '}
                      <span className="font-mono text-[#6B1D2F]">{submittedRef}</span>
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                      Welcome, <span className="font-medium text-slate-900">{form.fullName}</span>.
                      Your <span className="font-medium text-slate-900">{selectedCategoryLabel}</span>{' '}
                      registration for{' '}
                      <span className="font-medium text-slate-900">{form.interestArea}</span> has
                      been recorded under{' '}
                      <span className="font-mono text-xs text-slate-900">{form.email}</span>.
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-200">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="text-sm font-medium text-[#10254D] hover:text-[#6B1D2F] border-b border-[#855A0E] transition-colors cursor-pointer"
                  >
                    Register another profile
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <span className="block text-xs font-medium text-slate-800 mb-2">
                    I am signing up as
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {ACCOUNT_CATEGORIES.map((category) => {
                      const isSelected = form.category === category.id;
                      return (
                        <button
                          key={category.id}
                          type="button"
                          onClick={() =>
                            setForm((prev) => ({ ...prev, category: category.id }))
                          }
                          className={`px-3.5 py-2.5 text-xs sm:text-sm font-medium rounded-md border text-left transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#10254D] border-[#10254D] text-[#E2B75B]'
                              : 'bg-white border-slate-300 text-slate-700 hover:border-[#6B1D2F]'
                          }`}
                        >
                          {category.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="signup-name"
                      className="block text-xs font-medium text-slate-800 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="signup-name"
                      type="text"
                      value={form.fullName}
                      onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="signup-email"
                      className="block text-xs font-medium text-slate-800 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="signup-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="signup-phone"
                      className="block text-xs font-medium text-slate-800 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="signup-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="+251 9..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="signup-org"
                      className="block text-xs font-medium text-slate-800 mb-1.5"
                    >
                      Organization / University / School (Optional)
                    </label>
                    <input
                      id="signup-org"
                      type="text"
                      value={form.organization}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, organization: e.target.value }))
                      }
                      placeholder="Institution or current company"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="signup-interest"
                    className="block text-xs font-medium text-slate-800 mb-1.5"
                  >
                    Primary Area of Interest
                  </label>
                  <select
                    id="signup-interest"
                    value={form.interestArea}
                    onChange={(e) => setForm((prev) => ({ ...prev, interestArea: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                  >
                    {INTEREST_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="signup-password"
                      className="block text-xs font-medium text-slate-800 mb-1.5"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="signup-password"
                        type={showPassword ? 'text' : 'password'}
                        value={form.password}
                        onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
                        placeholder="Minimum 8 characters"
                        className="w-full px-3.5 py-2.5 pr-10 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#10254D] p-1 cursor-pointer"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="signup-confirm-password"
                      className="block text-xs font-medium text-slate-800 mb-1.5"
                    >
                      Confirm Password
                    </label>
                    <input
                      id="signup-confirm-password"
                      type={showPassword ? 'text' : 'password'}
                      value={form.confirmPassword}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, confirmPassword: e.target.value }))
                      }
                      placeholder="Re-enter password"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                    />
                  </div>
                </div>

                <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={form.acceptedTerms}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, acceptedTerms: e.target.checked }))
                    }
                    className="mt-0.5 rounded border-slate-300 text-[#10254D] focus:ring-[#10254D]"
                  />
                  <span>
                    I agree to receive relevant WeDream Consultancy opportunities and communications
                    in line with confidentiality standards.
                  </span>
                </label>

                {error && (
                  <p className="flex items-center gap-1.5 text-xs text-[#6B1D2F]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{error}</span>
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#10254D] hover:bg-[#6B1D2F] rounded-md transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#10254D]"
                  >
                    Sign Up
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
