import { useMemo, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { DiagnosticSnapshot } from '../data/consultancyData';

interface TalentDiagnosticSectionProps {
  onAttachDiagnostic: (snapshot: DiagnosticSnapshot) => void;
}

const SENIORITY_TIERS = [
  { id: 'mid', label: 'Mid-Management & Specialists', replacementCost: 48000, cycleDays: 68 },
  { id: 'principal', label: 'Senior Engineering & Principal', replacementCost: 82000, cycleDays: 84 },
  { id: 'vp', label: 'Director & Vice President', replacementCost: 135000, cycleDays: 96 },
  { id: 'csuite', label: 'C-Suite & Board Officers', replacementCost: 240000, cycleDays: 118 },
] as const;

function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
}

export function TalentDiagnosticSection({ onAttachDiagnostic }: TalentDiagnosticSectionProps) {
  const [headcount, setHeadcount] = useState<number>(1200);
  const [attritionRate, setAttritionRate] = useState<number>(16);
  const [tierId, setTierId] = useState<(typeof SENIORITY_TIERS)[number]['id']>('vp');
  const [openMandates, setOpenMandates] = useState<number>(12);

  const calculation = useMemo(() => {
    const tier = SENIORITY_TIERS.find((t) => t.id === tierId) ?? SENIORITY_TIERS[2];
    const annualDepartures = Math.round(headcount * (attritionRate / 100));
    // Blended average replacement cost across general corporate population weighted by selected critical tier
    const blendedTurnoverCost = tier.replacementCost * 0.42;
    const annualExposure = Math.round(annualDepartures * blendedTurnoverCost);

    // Conservative 26% attrition reduction through internal mobility + calibrated onboarding
    const projectedSavings = Math.round(annualExposure * 0.26);

    // Median 42-day placement cycle vs current market benchmark for the selected tier
    const daysSavedPerRole = Math.max(14, tier.cycleDays - 42);
    const totalDaysSaved = daysSavedPerRole * openMandates;

    let recommendedProgram = 'Retained Cohort Search + 180-Day Integration';
    if (attritionRate >= 15 && openMandates >= 10) {
      recommendedProgram = 'Dual Track: Internal Mobility Overhaul + Retained Search Pod';
    } else if (attritionRate >= 15) {
      recommendedProgram = 'Internal Succession & Compensation Calibration Sprint';
    } else if (openMandates >= 15) {
      recommendedProgram = 'Dedicated Embedded Executive & Technical Search Desk';
    }

    return {
      tier,
      annualDepartures,
      annualExposure,
      projectedSavings,
      totalDaysSaved,
      recommendedProgram,
    };
  }, [headcount, attritionRate, tierId, openMandates]);

  const handleReset = () => {
    setHeadcount(1200);
    setAttritionRate(16);
    setTierId('vp');
    setOpenMandates(12);
  };

  const handleAttach = () => {
    onAttachDiagnostic({
      headcount,
      attritionRate,
      seniorityLabel: calculation.tier.label,
      openMandates,
      annualExposure: calculation.annualExposure,
      projectedSavings: calculation.projectedSavings,
      daysSaved: calculation.totalDaysSaved,
      recommendedProgram: calculation.recommendedProgram,
    });
  };

  return (
    <section id="diagnostic" className="bg-[#0F2347] text-slate-100 py-16 lg:py-24 border-b border-[#1D3A6D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#E2B75B] tracking-wide mb-2">
            Workforce Economics Diagnostic
          </p>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-white text-balance">
            Quantify the financial cost of vacancy lag and avoidable attrition.
          </h2>
          <p className="mt-3 text-base text-slate-200 leading-relaxed tracking-[0.01em]">
            Model your organization&apos;s annual turnover exposure and time-to-productivity recovery
            before structuring a retained search or internal talent mandate.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Interactive Controls */}
          <div className="lg:col-span-7 bg-[#152E5C]/80 border border-[#284882] rounded-lg p-6 sm:p-8 flex flex-col justify-between space-y-7">
            <div className="flex items-center justify-between gap-4 border-b border-[#284882] pb-4">
              <h3 className="text-base font-semibold text-white tracking-[0.01em]">
                Organization Parameters
              </h3>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#E2B75B] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Defaults</span>
              </button>
            </div>

            {/* Slider 1: Corporate Headcount */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="diag-headcount" className="text-sm font-medium text-slate-100">
                  Total Corporate Headcount
                </label>
                <span className="font-mono text-sm font-medium text-white tabular-nums">
                  {headcount.toLocaleString()} employees
                </span>
              </div>
              <input
                id="diag-headcount"
                type="range"
                min={200}
                max={10000}
                step={100}
                value={headcount}
                onChange={(e) => setHeadcount(Number(e.target.value))}
                className="consultancy-slider"
              />
              <div className="flex justify-between text-xs text-slate-300 font-mono tabular-nums">
                <span>200</span>
                <span>5,000</span>
                <span>10,000</span>
              </div>
            </div>

            {/* Slider 2: Voluntary Attrition Rate */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="diag-attrition" className="text-sm font-medium text-slate-100">
                  Annual Voluntary Attrition Rate
                </label>
                <span className="font-mono text-sm font-medium text-white tabular-nums">
                  {attritionRate}% ({calculation.annualDepartures.toLocaleString()} departures/yr)
                </span>
              </div>
              <input
                id="diag-attrition"
                type="range"
                min={5}
                max={30}
                step={1}
                value={attritionRate}
                onChange={(e) => setAttritionRate(Number(e.target.value))}
                className="consultancy-slider"
              />
              <div className="flex justify-between text-xs text-slate-300 font-mono tabular-nums">
                <span>5%</span>
                <span>18%</span>
                <span>30%</span>
              </div>
            </div>

            {/* Seniority Focus Segmented Selector */}
            <div className="space-y-2.5">
              <span className="block text-sm font-medium text-slate-100">
                Primary Hiring &amp; Retention Focus Tier
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SENIORITY_TIERS.map((tier) => {
                  const selected = tier.id === tierId;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setTierId(tier.id)}
                      className={`text-left px-3.5 py-2.5 rounded-md border text-xs sm:text-sm font-medium transition-colors duration-150 cursor-pointer ${
                        selected
                          ? 'bg-[#6B1D2F] border-[#E2B75B]/70 text-white'
                          : 'bg-[#0B1A36]/70 border-[#284882] text-slate-200 hover:border-[#E2B75B]/50 hover:text-white'
                      }`}
                    >
                      <span className="block truncate">{tier.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Slider 3: Critical Open Mandates */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-4">
                <label htmlFor="diag-mandates" className="text-sm font-medium text-slate-100">
                  Active Critical Leadership / Specialist Mandates
                </label>
                <span className="font-mono text-sm font-medium text-white tabular-nums">
                  {openMandates} open roles
                </span>
              </div>
              <input
                id="diag-mandates"
                type="range"
                min={2}
                max={45}
                step={1}
                value={openMandates}
                onChange={(e) => setOpenMandates(Number(e.target.value))}
                className="consultancy-slider"
              />
              <div className="flex justify-between text-xs text-slate-300 font-mono tabular-nums">
                <span>2 roles</span>
                <span>24 roles</span>
                <span>45 roles</span>
              </div>
            </div>
          </div>

          {/* Calculated Output Summary */}
          <div className="lg:col-span-5 bg-[#0A1833] border border-[#284882] rounded-lg p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="text-xs font-medium text-slate-300 mb-6 pb-4 border-b border-[#223E70] flex items-center justify-between">
                <span>Projected 12-Month Impact Model</span>
                <span className="font-mono text-[#E2B75B]">USD Annualized</span>
              </div>

              <div className="space-y-6">
                <div>
                  <div className="text-xs text-slate-300">Estimated Annual Turnover Exposure</div>
                  <div className="mt-1 font-mono text-3xl sm:text-4xl font-medium text-white tabular-nums tracking-tight">
                    {formatCurrency(calculation.annualExposure)}
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    Direct recruiting fees, onboarding drag, and productivity loss
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[#223E70]">
                  <div>
                    <div className="text-xs text-slate-300">Retention Cost Recovery (26% Lift)</div>
                    <div className="mt-1 font-mono text-xl sm:text-2xl font-medium text-[#E2B75B] tabular-nums">
                      {formatCurrency(calculation.projectedSavings)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-300">Vacancy Days Saved</div>
                    <div className="mt-1 font-mono text-xl sm:text-2xl font-medium text-white tabular-nums">
                      {calculation.totalDaysSaved.toLocaleString()} days
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#223E70]">
                  <div className="text-xs text-slate-300 mb-1.5">Recommended Engagement Structure</div>
                  <div className="text-sm sm:text-base font-medium text-white leading-snug">
                    {calculation.recommendedProgram}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#223E70]">
              <button
                type="button"
                onClick={handleAttach}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#10254D] bg-white hover:bg-slate-100 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Attach Diagnostic to Consultation Brief</span>
                <ArrowRight className="w-4 h-4 text-[#6B1D2F]" />
              </button>
              <p className="mt-2.5 text-xs text-slate-300 text-center">
                Pre-fills your consultation intake with these benchmark parameters
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
