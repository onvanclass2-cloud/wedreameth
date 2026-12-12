import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MapPin,
} from 'lucide-react';
import { VolunteeringSubmenu } from '../types/navigation';

type ProgramFilter = 'all' | 'internship' | 'volunteering';

interface VolunteeringAndInternshipsSectionProps {
  activeSubmenu: VolunteeringSubmenu | null;
  onSelectSubmenu: (submenu: VolunteeringSubmenu | null) => void;
}

interface OpportunityTrack {
  id: string;
  category: Exclude<ProgramFilter, 'all'>;
  categoryLabel: string;
  duration: string;
  location: string;
  title: string;
  summary: string;
  eligibility: string;
  highlights: string[];
}

const FILTER_TABS: { id: ProgramFilter; label: string }[] = [
  { id: 'all', label: 'All Programs' },
  { id: 'internship', label: 'Internships' },
  { id: 'volunteering', label: 'Volunteering' },
];

const OPPORTUNITY_TRACKS: OpportunityTrack[] = [
  {
    id: 'hr-advisory-internship',
    category: 'internship',
    categoryLabel: 'Corporate Internship',
    duration: '3–6 Months · Full-Time',
    location: 'Addis Ababa · Arat Killo',
    title: 'Human Resource & Talent Advisory Internship',
    summary:
      'Work alongside senior consultants on talent market mapping, structured competency scorecards, and internal mobility diagnostics for enterprise clients.',
    eligibility:
      'Final-year undergraduates or recent graduates in Human Resources, Management, Economics, or Organizational Psychology.',
    highlights: [
      'Hands-on training in executive search research and candidate profiling',
      'Direct mentorship from managing partners on HR policy and compensation modeling',
      'Certificate of completion and pathway to junior associate consideration',
    ],
  },
  {
    id: 'event-management-internship',
    category: 'internship',
    categoryLabel: 'Corporate Internship',
    duration: '3–4 Months · Cohort-Based',
    location: 'Addis Ababa · Arat Killo',
    title: 'Corporate Event Management & Operations Internship',
    summary:
      'Support end-to-end delivery of leadership summits, HR governance workshops, stakeholder conferences, and corporate retreats.',
    eligibility:
      'Students or recent graduates in Business Administration, Communications, Hospitality, or Project Management.',
    highlights: [
      'Delegate coordination, executive agenda scheduling, and vendor logistics',
      'Live event execution experience across Addis Ababa conference venues',
      'Structured feedback reviews at week 4, week 8, and program completion',
    ],
  },
  {
    id: 'career-readiness-volunteering',
    category: 'volunteering',
    categoryLabel: 'Community Volunteering',
    duration: 'Flexible · Monthly Clinics',
    location: 'Addis Ababa Universities & Hubs',
    title: 'Graduate Career Readiness & Interview Coaching Volunteers',
    summary:
      'Join WeDream Consultancy advisors in delivering CV clinics, mock competency interviews, and workplace transition workshops for emerging graduates.',
    eligibility:
      'HR practitioners, mid-to-senior managers, and industry specialists eager to mentor early-career Ethiopian professionals.',
    highlights: [
      'Structured facilitation guides and scoring rubrics provided prior to each clinic',
      'Direct impact preparing graduates for formal corporate recruitment standards',
      'Recognition within WeDream Consultancy’s institutional community network',
    ],
  },
  {
    id: 'nonprofit-hr-volunteering',
    category: 'volunteering',
    categoryLabel: 'Pro Bono Volunteering',
    duration: '6–8 Week Advisory Sprint',
    location: 'Addis Ababa & Hybrid',
    title: 'Pro Bono HR Governance for Community Organizations',
    summary:
      'Collaborate with our advisory desk to help local nonprofits and social enterprises establish clear role descriptions, onboarding checklists, and volunteer policies.',
    eligibility:
      'Experienced HR specialists, organizational development advisors, and legal/compliance volunteers.',
    highlights: [
      'Focused 2–4 hours per week paired with a WeDream Consultancy lead advisor',
      'Delivers practical HR toolkits for high-impact community institutions',
      'Cross-sector networking across business relations and civic partners',
    ],
  },
];

export function VolunteeringAndInternshipsSection({
  activeSubmenu,
  onSelectSubmenu,
}: VolunteeringAndInternshipsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<ProgramFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>('hr-advisory-internship');
  const [selectedTrackId, setSelectedTrackId] = useState<string>(OPPORTUNITY_TRACKS[0].id);
  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [applicantNote, setApplicantNote] = useState('');
  const [formError, setFormError] = useState('');
  const [submittedCode, setSubmittedCode] = useState<string | null>(null);

  const visibleTracks =
    activeFilter === 'all'
      ? OPPORTUNITY_TRACKS
      : OPPORTUNITY_TRACKS.filter((item) => item.category === activeFilter);

  const selectedTrack =
    OPPORTUNITY_TRACKS.find((item) => item.id === selectedTrackId) ?? OPPORTUNITY_TRACKS[0];

  const handleOpenApplyView = (trackId?: string) => {
    if (trackId) {
      setSelectedTrackId(trackId);
    }
    setSubmittedCode(null);
    setFormError('');
    onSelectSubmenu('apply-now');
  };

  const handleApplySubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!applicantName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(applicantEmail.trim())) {
      setFormError('Please enter a valid email address.');
      return;
    }
    if (!applicantPhone.trim()) {
      setFormError('Please enter your phone number.');
      return;
    }
    setFormError('');
    const ref = `WD-VI-${Math.floor(10000 + Math.random() * 90000)}`;
    setSubmittedCode(ref);
  };

  if (activeSubmenu === 'apply-now') {
    return (
      <section
        id="volunteering-internships"
        className="scroll-mt-16 bg-[#F8F9FB] py-16 lg:py-24 border-t border-slate-200"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-sm font-medium text-[#6B1D2F] mb-2">
                Volunteering &amp; Internships · Apply Now
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#10254D] text-balance">
                Submit Your Placement Application
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onSelectSubmenu(null)}
              className="text-sm font-medium text-[#10254D] hover:text-[#6B1D2F] border-b border-[#855A0E] self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              View Active Opportunities
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-6 sm:p-8">
            {submittedCode ? (
              <div role="status" className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#10254D] shrink-0 mt-0.5" />
                  <div className="text-sm text-slate-700 space-y-1.5">
                    <div className="font-semibold text-[#10254D]">
                      Application Submitted · Reference{' '}
                      <span className="font-mono text-[#6B1D2F]">{submittedCode}</span>
                    </div>
                    <p>
                      Thank you, {applicantName}. Our Addis Ababa coordinator has received your
                      application for{' '}
                      <span className="font-medium text-slate-900">{selectedTrack.title}</span> and
                      will contact you at{' '}
                      <span className="font-mono text-xs text-slate-900">{applicantEmail}</span>.
                    </p>
                  </div>
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedCode(null);
                      setApplicantName('');
                      setApplicantEmail('');
                      setApplicantPhone('');
                      setApplicantNote('');
                    }}
                    className="text-xs font-semibold text-[#10254D] hover:text-[#6B1D2F] border-b border-[#855A0E] cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="vi-track"
                    className="block text-xs font-medium text-slate-800 mb-1.5"
                  >
                    Program / Placement Track
                  </label>
                  <select
                    id="vi-track"
                    value={selectedTrackId}
                    onChange={(e) => setSelectedTrackId(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                  >
                    {OPPORTUNITY_TRACKS.map((track) => (
                      <option key={track.id} value={track.id}>
                        {track.title} ({track.categoryLabel})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="vi-name"
                      className="block text-xs font-medium text-slate-800 mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="vi-name"
                      type="text"
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Your full name"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="vi-email"
                      className="block text-xs font-medium text-slate-800 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="vi-email"
                      type="email"
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="vi-phone"
                      className="block text-xs font-medium text-slate-800 mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="vi-phone"
                      type="tel"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="+251 9..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="vi-note"
                      className="block text-xs font-medium text-slate-800 mb-1.5"
                    >
                      University, Field &amp; Availability (Optional)
                    </label>
                    <input
                      id="vi-note"
                      type="text"
                      value={applicantNote}
                      onChange={(e) => setApplicantNote(e.target.value)}
                      placeholder="Field of study or preferred start date..."
                      className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#10254D]/20 focus:border-[#10254D]"
                    />
                  </div>
                </div>

                {formError && (
                  <p className="flex items-center gap-1.5 text-xs text-[#6B1D2F]">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{formError}</span>
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100">
                  <p className="text-xs text-slate-500">
                    Direct inquiries:{' '}
                    <a
                      href="mailto:info@wedreameth.com"
                      className="font-mono text-[#10254D] hover:underline"
                    >
                      info@wedreameth.com
                    </a>
                  </p>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm font-medium text-white bg-[#10254D] hover:bg-[#6B1D2F] rounded-md transition-colors cursor-pointer"
                  >
                    Apply Now
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="volunteering-internships"
      className="scroll-mt-16 bg-[#F8F9FB] py-16 lg:py-24 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#6B1D2F] mb-2">
              Volunteering &amp; Internships
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#10254D] text-balance">
              Connecting Emerging Talent with Impactful Organizations
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Access up-to-date, active volunteering and internship placements. We bridge the gap
              between driven individuals and reputable Volunteer Involving Organizations (VIOs) and
              businesses to foster practical experience and community impact.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter volunteering and internship programs"
            className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start lg:self-auto shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#6B1D2F] text-white'
                      : 'text-slate-600 hover:text-[#6B1D2F]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Program Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleTracks.map((track) => {
            const isExpanded = expandedId === track.id;
            return (
              <article
                key={track.id}
                className="bg-white border border-slate-200 hover:border-[#10254D] rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3">
                    <span className="font-semibold text-[#6B1D2F]">{track.categoryLabel}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#855A0E] font-medium">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {track.duration}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#10254D] leading-snug">
                    {track.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{track.summary}</p>

                  <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-[#10254D] shrink-0" aria-hidden="true" />
                    <span>{track.location}</span>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
                      <p className="text-xs text-slate-600 leading-relaxed">
                        <span className="font-semibold text-[#10254D]">Eligibility: </span>
                        {track.eligibility}
                      </p>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-600">
                        {track.highlights.map((highlight) => (
                          <li key={highlight} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 w-2 h-px bg-[#855A0E] shrink-0"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedId((prev) => (prev === track.id ? null : track.id))}
                    className="inline-flex items-center gap-1 py-1.5 text-xs font-medium text-slate-700 hover:text-[#6B1D2F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{isExpanded ? 'Hide Details' : 'Program Details'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenApplyView(track.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer bg-[#10254D] hover:bg-[#6B1D2F] text-white"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
