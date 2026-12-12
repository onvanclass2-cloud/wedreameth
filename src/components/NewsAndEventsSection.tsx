import { useState } from 'react';
import { ArrowUpRight, Calendar, ChevronDown, ChevronUp, MapPin } from 'lucide-react';
import { NewsEventSubmenu } from '../types/navigation';

export type NewsFilterTab = 'all' | NewsEventSubmenu;

interface NewsEventItem {
  id: string;
  category: NewsEventSubmenu;
  categoryLabel: string;
  date: string;
  location: string;
  title: string;
  summary: string;
  details: string;
  actionLabel: string;
}

interface NewsAndEventsSectionProps {
  activeCategory: NewsFilterTab;
  onSelectCategory: (category: NewsFilterTab) => void;
  onRequestConsultation: () => void;
}

const FILTER_TABS: { id: NewsFilterTab; label: string }[] = [
  { id: 'all', label: 'All Updates' },
  { id: 'current-affairs', label: 'Current Affairs' },
  { id: 'business-relations', label: 'Business Relations' },
  { id: 'conference', label: 'Conference' },
  { id: 'training', label: 'Training' },
];

const NEWS_AND_EVENTS: NewsEventItem[] = [
  {
    id: 'current-affairs-briefing',
    category: 'current-affairs',
    categoryLabel: 'Current Affairs',
    date: 'Oct 18, 2026',
    location: 'Addis Ababa · Arat Killo',
    title: 'Ethiopian Labor Market & Corporate Governance Outlook FY2027',
    summary:
      'Quarterly policy and workforce briefing covering regulatory updates, executive compensation trends, and sector hiring demand across East Africa.',
    details:
      'Prepared by our Arat Killo advisory desk, this analysis reviews institutional talent retention benchmarks and compliance priorities for national and multinational employers.',
    actionLabel: 'Request Policy Briefing',
  },
  {
    id: 'current-affairs-retention',
    category: 'current-affairs',
    categoryLabel: 'Current Affairs',
    date: 'Sep 26, 2026',
    location: 'Regional Executive Dispatch',
    title: 'Boardroom Succession Readiness Amid Financial Sector Expansion',
    summary:
      'Insights on why senior specialist retention and structured onboarding outperform reactive external recruitment during market transitions.',
    details:
      'Draws on 180+ corporate mandates to highlight practical levers boards use to reduce early executive attrition and protect institutional continuity.',
    actionLabel: 'Schedule Briefing',
  },
  {
    id: 'business-relations-partnership',
    category: 'business-relations',
    categoryLabel: 'Business Relations',
    date: 'Oct 08, 2026',
    location: 'Addis Ababa Headquarters',
    title: 'Institutional Partnerships & Cross-Border Employer Alliances',
    summary:
      'WeDream Consultancy strengthens strategic business relations with regional chambers, development institutions, and listed corporate groups.',
    details:
      'Through joint executive roundtables and shared market intelligence, our business relations desk connects scaling enterprises with vetted leadership networks.',
    actionLabel: 'Connect with Partner Desk',
  },
  {
    id: 'business-relations-stakeholder',
    category: 'business-relations',
    categoryLabel: 'Business Relations',
    date: 'Nov 03, 2026',
    location: 'Arat Killo · Executive Lounge',
    title: 'Corporate Stakeholder & Investor Talent Alignment Roundtable',
    summary:
      'Closed-door dialogue uniting managing directors, legal counsel, and HR leaders on multi-stakeholder governance and employer branding.',
    details:
      'Designed for corporate partners building durable institutional relationships across Ethiopia and international partner markets.',
    actionLabel: 'Request Invitation',
  },
  {
    id: 'conference-addis-summit',
    category: 'conference',
    categoryLabel: 'Conference',
    date: 'Nov 18, 2026',
    location: 'Addis Ababa · Conference Hall',
    title: 'Annual East Africa Corporate Leadership & HR Conference 2026',
    summary:
      'Full-day flagship conference convening chief people officers, board chairs, and executives on retained search, organizational design, and retention.',
    details:
      'Managed end-to-end by our Event Management and HR Advisory practices, featuring keynote panels, executive case sessions, and peer roundtables.',
    actionLabel: 'Reserve Conference Seat',
  },
  {
    id: 'conference-industry-forum',
    category: 'conference',
    categoryLabel: 'Conference',
    date: 'Dec 10, 2026',
    location: 'Addis Ababa · Arat Killo',
    title: 'Workforce Economics & Organizational Transformation Forum',
    summary:
      'Executive conference examining span-of-control optimization, compensation architecture, and public-private leadership mobility.',
    details:
      'Includes live diagnostic benchmarks and structured networking across financial services, technology, and industrial leadership teams.',
    actionLabel: 'Register Interest',
  },
  {
    id: 'training-mobility-clinic',
    category: 'training',
    categoryLabel: 'Training',
    date: 'Dec 04, 2026',
    location: 'Addis Ababa · Training Suite',
    title: 'Internal Mobility & Compensation Calibration Workshop for HR Leaders',
    summary:
      'Hands-on executive training equipping HR directors with role-leveling matrices, succession bench audits, and retention modeling tools.',
    details:
      'Participants leave with practical scorecard templates for top-40 succession roles and market-benchmarked compensation calibration frameworks.',
    actionLabel: 'Reserve Training Pass',
  },
  {
    id: 'training-interview-assessment',
    category: 'training',
    categoryLabel: 'Training',
    date: 'Dec 16, 2026',
    location: 'Client On-Site or Arat Killo',
    title: 'Competency-Based Executive Assessment & Onboarding Masterclass',
    summary:
      'Structured capability program for hiring committees on behavioral evaluation, case simulations, and 180-day executive integration.',
    details:
      'Tailored for leadership panels seeking consistent assessment rigor and higher 24-month cohort retention across senior hires.',
    actionLabel: 'Book Team Training',
  },
];

export function NewsAndEventsSection({
  activeCategory,
  onSelectCategory,
  onRequestConsultation,
}: NewsAndEventsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>('current-affairs-briefing');

  const activeCategoryLabel =
    activeCategory === 'all'
      ? null
      : FILTER_TABS.find((t) => t.id === activeCategory)?.label ?? null;

  const visibleItems =
    activeCategory === 'all'
      ? [
          NEWS_AND_EVENTS[0],
          NEWS_AND_EVENTS[2],
          NEWS_AND_EVENTS[4],
          NEWS_AND_EVENTS[6],
        ]
      : NEWS_AND_EVENTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="news-events"
      className="scroll-mt-16 bg-white py-16 lg:py-24 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#6B1D2F] mb-2">
              {activeCategoryLabel ? `News & Events · ${activeCategoryLabel}` : 'News & Events'}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#10254D] text-balance">
              {activeCategoryLabel
                ? `${activeCategoryLabel} briefings and upcoming initiatives.`
                : 'Current affairs, business relations, conferences, and executive training.'}
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Explore upcoming briefings, corporate forums, and capability workshops led from our
              Addis Ababa headquarters.
            </p>
          </div>

          {activeCategoryLabel ? (
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className="text-sm font-medium text-[#10254D] hover:text-[#6B1D2F] border-b border-[#855A0E] self-start lg:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              View All News &amp; Events
            </button>
          ) : (
            <div
              role="tablist"
              aria-label="Filter news and events"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F8F9FB] border border-slate-200 rounded-lg self-start lg:self-auto shrink-0"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onSelectCategory(tab.id)}
                    className={`px-3 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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
          )}
        </div>

        {/* Balanced 2-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleItems.map((item) => {
            const isExpanded = expandedId === item.id;
            return (
              <article
                key={item.id}
                className="bg-[#F8F9FB] border border-slate-200 rounded-lg p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 hover:border-[#6B1D2F]"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-3">
                    <span className="font-semibold text-[#6B1D2F]">{item.categoryLabel}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono tabular-nums text-[#855A0E] font-medium">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.date}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#10254D] leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{item.summary}</p>

                  <div className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-[#10254D] shrink-0" aria-hidden="true" />
                    <span>{item.location}</span>
                  </div>

                  {isExpanded && (
                    <div className="mt-4 pt-4 border-t border-slate-200 text-sm text-slate-700 leading-relaxed">
                      {item.details}
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setExpandedId((prev) => (prev === item.id ? null : item.id))}
                    className="inline-flex items-center gap-1 py-1.5 text-xs font-medium text-slate-700 hover:text-[#6B1D2F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{isExpanded ? 'Hide Briefing' : 'Read Briefing'}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={onRequestConsultation}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-[#10254D] hover:bg-[#6B1D2F] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{item.actionLabel}</span>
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
