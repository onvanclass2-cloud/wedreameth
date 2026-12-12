import { ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  onBookConsultation: () => void;
}

const STRATEGIC_PILLARS: {
  id: 'mission' | 'vision' | 'goals';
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

export function AboutSection({ onBookConsultation }: AboutSectionProps) {
  return (
    <section
      id="about-us"
      className="scroll-mt-16 bg-[#F8F9FB] py-16 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-6">
          <div>
            <p className="text-sm font-medium text-[#6B1D2F] mb-2">About Us</p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#10254D] text-balance">
              Recruitment and internal retention treated as one unified system.
            </h2>
          </div>

          <p className="text-base text-slate-600 leading-relaxed">
            WeDream Consultancy is a corporate human capital advisory and retained executive search
            firm serving listed enterprises, institutional portfolios, and high-growth technology
            companies from our headquarters in Addis Ababa, Arat Killo.
          </p>

          <p className="text-base text-slate-600 leading-relaxed">
            Unlike transactional contingency agencies measured solely on placement volume, our
            managing partners pair surgical leadership search with internal succession
            architecture—helping chief people officers and boards build durable leadership benches.
          </p>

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

        {/* Mission, Vision, and Goals Statements */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STRATEGIC_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              id={pillar.id}
              className="scroll-mt-24 rounded-lg border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between text-slate-900"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-sm font-semibold text-[#6B1D2F]">{pillar.label}</span>
                  <span className="font-mono text-xs tabular-nums text-[#855A0E]">
                    {pillar.index}
                  </span>
                </div>

                <h3 className="text-lg font-semibold leading-snug text-[#10254D]">
                  {pillar.headline}
                </h3>

                <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                  {pillar.body}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-200 font-mono text-xs tabular-nums text-[#10254D]">
                {pillar.metric}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
