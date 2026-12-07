import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { CoreValuePillar } from './Navbar';

interface CoreValuesSectionProps {
  activePillar: CoreValuePillar;
  onSelectPillar: (pillar: CoreValuePillar) => void;
}

interface CoreValue {
  id: string;
  number: string;
  title: string;
  statement: string;
  standard: string;
  commitment: string;
}

const STRATEGIC_PILLARS: {
  id: CoreValuePillar;
  label: string;
  index: string;
  headline: string;
  body: string;
  metric: string;
}[] = [
  {
    id: 'mission',
    label: 'Mission',
    index: '01.',
    headline: 'Aligning leadership hiring with durable internal talent growth.',
    body: 'To equip corporate boards and people leaders with evidence-led executive search, transparent career architecture, and retention systems that eliminate costly leadership turnover.',
    metric: '94.2% 24-month placed cohort retention',
  },
  {
    id: 'vision',
    label: 'Vision',
    index: '02.',
    headline: 'Setting the benchmark for corporate human capital advisory in East Africa.',
    body: 'To become the trusted strategic partner for scaling Ethiopian and international enterprises—where every executive placement strengthens internal succession readiness for the long term.',
    metric: 'Addis Ababa · Regional Executive Hub',
  },
  {
    id: 'goals',
    label: 'Goals',
    index: '03.',
    headline: 'Measurable hiring velocity and internal mobility outcomes.',
    body: 'Deliver 42-day median executive placement cycles, raise internal leadership succession fill rates above 30%, and support 100% of placed executives through structured 180-day integration.',
    metric: '42-day search cycle · +31% internal lift',
  },
];

const CORE_VALUES: CoreValue[] = [
  {
    id: 'integrity',
    number: '01.',
    title: 'Integrity & Discretion',
    statement:
      'Executive transitions and organizational restructurings require absolute discretion across every stakeholder conversation.',
    standard:
      'All mandates operate under strict mutual non-disclosure and off-limits protocols so client boardroom plans and candidate careers remain protected.',
    commitment: 'Zero unauthorized market leakage',
  },
  {
    id: 'precision',
    number: '02.',
    title: 'Evidence-Led Precision',
    statement:
      'Hiring decisions fail when role criteria remain vague. We replace informal impressions with calibrated competency evidence.',
    standard:
      'Every shortlist is benchmarked against a 12-point operating scorecard and structured case evaluations tied to 18-month business outcomes.',
    commitment: '100% scorecard-calibrated shortlists',
  },
  {
    id: 'stewardship',
    number: '03.',
    title: 'Long-Term Stewardship',
    statement:
      'A placement is only successful when the leader thrives past their second operating year and strengthens internal bench depth.',
    standard:
      'Managing partners stay engaged through day-180 stakeholder reviews and measure firm performance on 24-month cohort retention.',
    commitment: '94.2% 24-month retention benchmark',
  },
  {
    id: 'alignment',
    number: '04.',
    title: 'People-First Alignment',
    statement:
      'Sustainable enterprises grow when corporate strategy and individual career progression reinforce each other.',
    standard:
      'We audit internal progression barriers alongside external searches so existing specialists see clear pathways for advancement.',
    commitment: '+31% average internal mobility lift',
  },
  {
    id: 'excellence',
    number: '05.',
    title: 'Local Insight, Global Standard',
    statement:
      'Headquartered in Addis Ababa, Arat Killo, we bridge deep regional context with international corporate governance benchmarks.',
    standard:
      'Our advisory frameworks support both Ethiopian institutions and multinational subsidiaries scaling across East Africa.',
    commitment: 'Direct partner execution on every brief',
  },
];

export function CoreValuesSection({ activePillar, onSelectPillar }: CoreValuesSectionProps) {
  const [expandedId, setExpandedId] = useState<string>('integrity');

  return (
    <section
      id="core-values"
      className="scroll-mt-16 bg-white py-16 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Strategic Foundation: Mission, Vision & Goals */}
        <div>
          <div className="max-w-2xl mb-8">
            <p className="text-sm font-medium text-[#6B1D2F] mb-2">Core Values</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#10254D] text-balance">
              Mission, vision, goals, and the standards behind every mandate.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STRATEGIC_PILLARS.map((pillar) => {
              const isSelected = activePillar === pillar.id;
              return (
                <article
                  key={pillar.id}
                  id={pillar.id}
                  onClick={() => onSelectPillar(pillar.id)}
                  className={`scroll-mt-24 rounded-lg border p-6 sm:p-7 flex flex-col justify-between transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? 'bg-[#10254D] border-[#10254D] text-white'
                      : 'bg-[#F8F9FB] border-slate-200 text-slate-900 hover:border-[#6B1D2F]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`text-sm font-semibold ${
                          isSelected ? 'text-[#E2B75B]' : 'text-[#6B1D2F]'
                        }`}
                      >
                        {pillar.label}
                      </span>
                      <span
                        className={`font-mono text-xs tabular-nums ${
                          isSelected ? 'text-[#E2B75B]' : 'text-[#855A0E]'
                        }`}
                      >
                        {pillar.index}
                      </span>
                    </div>

                    <h3
                      className={`text-lg font-semibold leading-snug ${
                        isSelected ? 'text-white' : 'text-[#10254D]'
                      }`}
                    >
                      {pillar.headline}
                    </h3>

                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isSelected ? 'text-slate-200' : 'text-slate-600'
                      }`}
                    >
                      {pillar.body}
                    </p>
                  </div>

                  <div
                    className={`mt-5 pt-4 border-t font-mono text-xs tabular-nums ${
                      isSelected
                        ? 'border-white/15 text-[#E2B75B]'
                        : 'border-slate-200 text-[#10254D]'
                    }`}
                  >
                    {pillar.metric}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Operating Standards Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-10 border-t border-slate-200">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-medium text-[#6B1D2F]">Operating Standards</p>
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#10254D] text-balance">
              Five principles that govern every placement and advisory engagement.
            </h3>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Each value translates directly into enforceable confidentiality, scorecard calibration,
              and post-hire accountability for our clients.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-slate-200 border border-slate-200 rounded-lg bg-[#F8F9FB]">
            {CORE_VALUES.map((value) => {
              const isOpen = expandedId === value.id;
              return (
                <div
                  key={value.id}
                  className={`transition-colors duration-150 ${
                    isOpen ? 'bg-white' : 'bg-[#F8F9FB] hover:bg-white/70'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedId((prev) => (prev === value.id ? '' : value.id))}
                    className="w-full text-left px-6 py-5 flex items-start justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#10254D]"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-baseline gap-2.5">
                        <span className="font-mono text-sm font-medium text-[#855A0E] tabular-nums">
                          {value.number}
                        </span>
                        <h4 className="text-base sm:text-lg font-semibold text-[#10254D]">
                          {value.title}
                        </h4>
                      </div>
                      <p className="text-sm text-slate-600 leading-relaxed pr-2">
                        {value.statement}
                      </p>
                    </div>

                    <span className="mt-1 text-[#6B1D2F] shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-1 space-y-3">
                      <p className="text-sm text-slate-700 leading-relaxed pl-8">
                        {value.standard}
                      </p>
                      <div className="pl-8 pt-2 flex flex-wrap items-center gap-2 text-xs">
                        <span className="text-slate-500">Operational Commitment:</span>
                        <span className="font-mono font-medium text-[#6B1D2F]">
                          {value.commitment}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
