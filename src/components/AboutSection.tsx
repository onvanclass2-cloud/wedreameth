import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  onBookConsultation: () => void;
}

const ADVISORY_PILLARS = [
  {
    id: 'calibrated-search',
    index: '01.',
    title: 'Evidence-Led Executive Search',
    summary:
      'Every search opens with a 12-point board scorecard tied to measurable 18-month operating milestones before a single external candidate is approached.',
    detail:
      'We map 120–200 passive executives and principal specialists directly across competing and adjacent markets, conducting structured behavioral case evaluations rather than relying on recycled candidate databases.',
    benchmarkLabel: 'Shortlist Calibration',
    benchmarkValue: '94.2% 24-month retention across placed cohorts',
  },
  {
    id: 'internal-bench',
    index: '02.',
    title: 'Internal Talent Bench Optimization',
    summary:
      'External recruitment only succeeds when internal career architecture and compensation bands stop pushing experienced directors toward competitors.',
    detail:
      'Before launching external searches, our advisors audit internal succession readiness, compress redundant reporting spans, and build transparent progression tracks so top performers advance internally.',
    benchmarkLabel: 'Mobility Impact',
    benchmarkValue: '+31% senior roles filled from internal bench',
  },
  {
    id: 'post-hire-integration',
    index: '03.',
    title: 'Structured 180-Day Integration',
    summary:
      'Nearly half of executive attrition occurs within the first two quarters due to misaligned stakeholder mandates rather than technical capability.',
    detail:
      'Managing partners stay embedded through day 180—facilitating 30-, 90-, and 180-day board alignment reviews and executive coaching pairings for both external hires and newly promoted leaders.',
    benchmarkLabel: 'Onboarding Velocity',
    benchmarkValue: '38% faster time-to-full-productivity',
  },
];

export function AboutSection({ onBookConsultation }: AboutSectionProps) {
  const [activePillarId, setActivePillarId] = useState<string>(ADVISORY_PILLARS[0].id);

  const activePillar =
    ADVISORY_PILLARS.find((pillar) => pillar.id === activePillarId) ?? ADVISORY_PILLARS[0];

  return (
    <section
      id="about-us"
      className="scroll-mt-16 bg-[#F8F9FB] py-16 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative & Firm Profile */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#6B1D2F] mb-2">About Us</p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#10254D] text-balance">
                Recruitment and internal retention treated as one unified system.
              </h2>
            </div>

            <p className="text-base text-slate-600 leading-relaxed">
              WeDream Consultancy is a corporate human capital advisory and retained executive
              search firm serving listed enterprises, institutional portfolios, and high-growth
              technology companies from our headquarters in Addis Ababa, Arat Killo.
            </p>

            <p className="text-base text-slate-600 leading-relaxed">
              Unlike transactional contingency agencies measured solely on placement volume, our
              managing partners pair surgical leadership search with internal succession
              architecture—helping chief people officers and boards build durable leadership
              benches.
            </p>

            <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-6">
              <div>
                <div className="font-mono text-xl font-medium text-[#10254D] tabular-nums">
                  12 Months
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  Placement retention guarantee on every retained search
                </div>
              </div>
              <div>
                <div className="font-mono text-xl font-medium text-[#6B1D2F] tabular-nums">
                  100%
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  Partner-led mandate execution from brief to day 180
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={onBookConsultation}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#10254D] hover:text-[#6B1D2F] transition-colors cursor-pointer"
              >
                <span>Meet with our advisory partners</span>
                <ArrowRight className="w-4 h-4 text-[#855A0E]" />
              </button>
            </div>
          </div>

          {/* Right Interactive Operating Principles */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-lg p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
              <h3 className="text-base font-semibold text-[#10254D]">
                Our Three-Stage Advisory Doctrine
              </h3>
              <span className="text-xs text-slate-500">Select a principle to inspect</span>
            </div>

            <div
              role="tablist"
              aria-label="WeDream Consultancy operating principles"
              className="grid grid-cols-1 sm:grid-cols-3 gap-2.5"
            >
              {ADVISORY_PILLARS.map((pillar) => {
                const isActive = pillar.id === activePillarId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`text-left p-3.5 rounded-md border transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#10254D] border-[#10254D] text-white'
                        : 'bg-[#F8F9FB] border-slate-200 text-slate-700 hover:border-[#6B1D2F]'
                    }`}
                  >
                    <div
                      className={`font-mono text-xs mb-1 ${
                        isActive ? 'text-[#E2B75B]' : 'text-[#855A0E]'
                      }`}
                    >
                      {pillar.index}
                    </div>
                    <div className="text-sm font-semibold leading-snug">{pillar.title}</div>
                  </button>
                );
              })}
            </div>

            <div role="tabpanel" className="pt-2 space-y-4">
              <p className="text-base font-medium text-[#10254D] leading-relaxed">
                {activePillar.summary}
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {activePillar.detail}
              </p>

              <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500">
                  {activePillar.benchmarkLabel}
                </span>
                <span className="font-mono text-sm font-medium text-[#6B1D2F] tabular-nums">
                  {activePillar.benchmarkValue}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
