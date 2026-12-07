import { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import {
  PRACTICE_AREAS,
  PracticeArea,
  PracticeCategory,
} from '../data/consultancyData';
import { ResilientImage } from './ResilientImage';
import { ServiceTrack } from './Navbar';

interface CapabilitiesSectionProps {
  selectedPracticeId: string;
  onSelectPracticeForBooking: (practice: PracticeArea) => void;
  activeServiceTrack: ServiceTrack;
  onSelectServiceTrack: (track: ServiceTrack) => void;
}

const SERVICE_TRACKS: {
  id: ServiceTrack;
  index: string;
  label: string;
  headline: string;
  body: string;
  metric: string;
}[] = [
  {
    id: 'human-resource-consultancy',
    index: '01.',
    label: 'Human Resource & Consultancy',
    headline: 'Executive search, organizational design, and enterprise workforce strategy.',
    body: 'Board-level talent advisory covering retained C-suite and senior leadership recruitment, succession architecture, and multi-year workforce capability planning.',
    metric: '42-day median executive placement cycle',
  },
  {
    id: 'hr-consultancy',
    index: '02.',
    label: 'HR & Consultancy',
    headline: 'HR systems, policy governance, compensation calibration, and retention.',
    body: 'Practical human resources advisory spanning grading matrices, compensation benchmarking, performance review frameworks, labor compliance, and internal mobility.',
    metric: '94.2% 24-month cohort retention',
  },
  {
    id: 'event-management',
    index: '03.',
    label: 'Event Management',
    headline: 'Corporate summits, leadership retreats, and institutional forums.',
    body: 'End-to-end planning and executive production for corporate conferences, board offsites, talent workshops, stakeholder briefings, and industry conventions in Addis Ababa.',
    metric: 'Full-cycle venue, program & delegate delivery',
  },
];

const FILTER_TABS: { id: PracticeCategory; label: string }[] = [
  { id: 'all', label: 'All Practices' },
  { id: 'hiring', label: 'Executive Hiring' },
  { id: 'optimization', label: 'Internal Optimization' },
];

export function CapabilitiesSection({
  selectedPracticeId,
  onSelectPracticeForBooking,
  activeServiceTrack,
  onSelectServiceTrack,
}: CapabilitiesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<PracticeCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>('executive-search');

  const visiblePractices =
    activeFilter === 'all'
      ? PRACTICE_AREAS
      : PRACTICE_AREAS.filter((item) => item.category === activeFilter);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="services" className="scroll-mt-16 bg-[#F8F9FB] py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Interactive Segmented Filter */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#6B1D2F] mb-2">Services &amp; Capabilities</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#10254D] text-balance">
              Integrated recruitment, HR advisory, and corporate event delivery.
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              External hiring fails when internal progression and compensation structures leak
              experienced talent. Every engagement bridges acquisition, HR governance, and leadership alignment.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter practice areas"
            className="inline-flex items-center gap-1 p-1 bg-white border border-slate-200 rounded-lg self-start md:self-auto shrink-0"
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

        {/* Service Lines: Human Resource & Consultancy, HR & Consultancy, Event Management */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {SERVICE_TRACKS.map((track) => {
            const isSelected = activeServiceTrack === track.id;
            return (
              <article
                key={track.id}
                id={track.id}
                onClick={() => onSelectServiceTrack(track.id)}
                className={`scroll-mt-24 rounded-lg border p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-[#10254D] border-[#10254D] text-white'
                    : 'bg-white border-slate-200 text-slate-900 hover:border-[#6B1D2F]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span
                      className={`text-sm font-semibold ${
                        isSelected ? 'text-[#E2B75B]' : 'text-[#6B1D2F]'
                      }`}
                    >
                      {track.label}
                    </span>
                    <span
                      className={`font-mono text-xs tabular-nums ${
                        isSelected ? 'text-[#E2B75B]' : 'text-[#855A0E]'
                      }`}
                    >
                      {track.index}
                    </span>
                  </div>

                  <h3
                    className={`text-lg font-semibold leading-snug ${
                      isSelected ? 'text-white' : 'text-[#10254D]'
                    }`}
                  >
                    {track.headline}
                  </h3>

                  <p
                    className={`mt-3 text-sm leading-relaxed ${
                      isSelected ? 'text-slate-200' : 'text-slate-600'
                    }`}
                  >
                    {track.body}
                  </p>
                </div>

                <div
                  className={`mt-5 pt-4 border-t font-mono text-xs tabular-nums ${
                    isSelected
                      ? 'border-white/15 text-[#E2B75B]'
                      : 'border-slate-200 text-[#10254D]'
                  }`}
                >
                  {track.metric}
                </div>
              </article>
            );
          })}
        </div>

        {/* Asymmetric Bento Grid */}
        <div id="capabilities" className="scroll-mt-24 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {visiblePractices.map((practice) => {
            const isExpanded = expandedId === practice.id;
            const isSelected = selectedPracticeId === practice.id;
            const colSpanClass =
              activeFilter === 'all' && practice.featuredSpan ? 'lg:col-span-2' : 'lg:col-span-1';

            return (
              <article
                key={practice.id}
                className={`${colSpanClass} bg-white border rounded-lg overflow-hidden flex flex-col justify-between transition-colors duration-150 ${
                  isSelected ? 'border-[#6B1D2F]' : 'border-slate-200'
                }`}
              >
                <div
                  className={`grid grid-cols-1 ${
                    practice.image && activeFilter === 'all' && practice.featuredSpan
                      ? 'md:grid-cols-12'
                      : ''
                  } flex-1`}
                >
                  {practice.image && (
                    <div
                      className={`${
                        activeFilter === 'all' && practice.featuredSpan
                          ? 'md:col-span-5 md:border-r md:border-b-0 border-b'
                          : 'border-b aspect-[4/3]'
                      } border-slate-200 bg-slate-100 overflow-hidden`}
                    >
                      <ResilientImage
                        src={practice.image}
                        alt={practice.imageAlt || practice.title}
                        fallbackTitle={practice.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div
                    className={`${
                      practice.image && activeFilter === 'all' && practice.featuredSpan
                        ? 'md:col-span-7'
                        : ''
                    } p-6 sm:p-8 flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mb-3">
                        <span className="font-medium text-[#6B1D2F]">{practice.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{practice.timeline}</span>
                      </div>

                      <h3 className="text-xl font-semibold tracking-tight text-[#10254D] leading-snug">
                        <span className="font-mono text-[#855A0E] mr-1.5">{practice.number}</span>
                        {practice.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                        {practice.summary}
                      </p>

                      <div className="mt-4 pt-4 border-t border-slate-100">
                        <span className="text-xs text-slate-500 block">Benchmark Outcome</span>
                        <span className="font-mono text-sm font-medium text-[#10254D] tabular-nums">
                          {practice.outcomeMetric}
                        </span>
                      </div>

                      {isExpanded && (
                        <div className="mt-5 pt-4 border-t border-slate-100">
                          <div className="text-xs font-semibold text-[#10254D] mb-2.5">
                            Core Engagement Deliverables
                          </div>
                          <ul className="space-y-2 text-sm text-slate-600">
                            {practice.deliverables.map((deliverable) => (
                              <li key={deliverable} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 w-2 h-px bg-[#855A0E] shrink-0"
                                />
                                <span>{deliverable}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => toggleExpand(practice.id)}
                        className="inline-flex items-center gap-1.5 py-2 text-xs sm:text-sm font-medium text-slate-700 hover:text-[#6B1D2F] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide Deliverables' : 'Inspect Deliverables'}</span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectPracticeForBooking(practice)}
                        className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isSelected
                            ? 'bg-[#6B1D2F] text-white'
                            : 'bg-[#F8F9FB] border border-slate-200 text-[#10254D] hover:border-[#6B1D2F] hover:text-[#6B1D2F]'
                        }`}
                      >
                        <span>{isSelected ? 'Selected for Brief' : 'Request Scope Brief'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
