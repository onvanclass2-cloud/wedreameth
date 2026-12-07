import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CASE_STUDIES, CaseSector } from '../data/consultancyData';
import { ResilientImage } from './ResilientImage';

const SECTOR_TABS: { id: CaseSector; label: string }[] = [
  { id: 'all', label: 'All Sectors' },
  { id: 'financial', label: 'Financial Services' },
  { id: 'technology', label: 'Enterprise Tech' },
  { id: 'industrial', label: 'Industrial & Life Sciences' },
];

export function CaseStudiesSection() {
  const [sectorFilter, setSectorFilter] = useState<CaseSector>('all');
  const [expandedCaseId, setExpandedCaseId] = useState<string>('nordic-fintech');

  const visibleCases =
    sectorFilter === 'all'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((item) => item.sector === sectorFilter);

  return (
    <section id="case-studies" className="bg-white py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#6B1D2F] mb-2">Verified Client Outcomes</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#10254D] text-balance">
              Measured hiring velocity and multi-year leadership retention.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter case studies by sector"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F8F9FB] border border-slate-200 rounded-lg self-start md:self-auto"
          >
            {SECTOR_TABS.map((tab) => {
              const isActive = sectorFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSectorFilter(tab.id)}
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
        </div>

        <div className="space-y-8">
          {visibleCases.map((study) => {
            const isExpanded = expandedCaseId === study.id;

            return (
              <article
                key={study.id}
                className="border border-slate-200 rounded-lg overflow-hidden bg-white"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {study.image && (
                    <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-slate-200 bg-slate-100 min-h-[240px]">
                      <ResilientImage
                        src={study.image}
                        alt={study.imageAlt || study.headline}
                        fallbackTitle={study.executiveCompany}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}

                  <div
                    className={`${
                      study.image ? 'lg:col-span-7' : 'lg:col-span-12'
                    } p-6 sm:p-8 flex flex-col justify-between`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200">
                        <div>
                          <div className="text-xs text-slate-500 mb-1">
                            <span className="font-medium text-[#855A0E]">{study.sectorLabel}</span>{' '}
                            <span aria-hidden="true">·</span> {study.clientDescriptor}{' '}
                            <span aria-hidden="true">·</span> {study.mandateDuration}
                          </div>
                          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#10254D] text-balance">
                            {study.headline}
                          </h3>
                        </div>

                        <div className="lg:text-right shrink-0">
                          <div className="font-mono text-2xl sm:text-3xl font-medium text-[#6B1D2F] tabular-nums">
                            {study.primaryMetric}
                          </div>
                          <div className="text-xs text-slate-500">{study.metricContext}</div>
                        </div>
                      </div>

                      {/* Attributable executive testimonial */}
                      <blockquote className="mt-6">
                        <p className="text-base text-slate-700 leading-relaxed">
                          &ldquo;{study.quote}&rdquo;
                        </p>
                        <footer className="mt-3 text-xs sm:text-sm text-slate-600">
                          <span className="font-semibold text-[#10254D]">{study.executiveName}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{study.executiveRole}</span>
                          <span aria-hidden="true"> · </span>
                          <span>{study.executiveCompany}</span>
                        </footer>
                      </blockquote>

                      {isExpanded && (
                        <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-1 md:grid-cols-3 gap-6">
                          <div>
                            <div className="text-xs font-semibold text-[#10254D] mb-1.5">
                              Initial Challenge
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed">
                              {study.beforeState}
                            </p>
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-[#6B1D2F] mb-1.5">
                              Consultancy Intervention
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed">
                              {study.intervention}
                            </p>
                          </div>
                          <div>
                            <div className="text-xs font-semibold text-[#855A0E] mb-1.5">
                              Measured Outcome
                            </div>
                            <p className="text-sm text-slate-600 leading-relaxed">
                              {study.measuredOutcome}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-200 flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedCaseId((prev) => (prev === study.id ? '' : study.id))
                        }
                        className="inline-flex items-center gap-1.5 py-1.5 text-sm font-medium text-[#10254D] hover:text-[#6B1D2F] transition-colors cursor-pointer"
                      >
                        <span>
                          {isExpanded ? 'Hide Engagement Breakdown' : 'Read Engagement Breakdown'}
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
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
