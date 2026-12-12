import { ArrowUpRight } from 'lucide-react';
import { ServiceTrack } from '../types/navigation';

interface CapabilitiesSectionProps {
  activeServiceTrack: ServiceTrack | 'all';
  onSelectServiceTrack: (track: ServiceTrack | 'all') => void;
  onRequestConsultation: () => void;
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
    id: 'hr-consultancy',
    index: '01.',
    label: 'HR & Consultancy',
    headline: 'End-to-End Talent Acquisition & HR Solutions',
    body: 'We streamline your hiring process from start to finish. Our team handles job postings, CV collection, structured screening, shortlisting, real-time applicant verification, and preliminary interviews—delivering top-tier candidates ready for final employer interviews within 5 to 7 days.',
    metric: 'Fast 5–7 Day Turnaround • Rigorous Screening • Real-Time Applicant Tracking',
  },
  {
    id: 'event-management',
    index: '02.',
    label: 'Event Management',
    headline: 'High-Standard Local & International Events',
    body: 'Backed by a strong institutional network and deep stakeholder collaborations across Ethiopia, we plan and execute high-level conferences, forums, and corporate gatherings that meet international standards.',
    metric: 'End-to-End Execution • Strong Stakeholder Network • Local & International Standards',
  },
  {
    id: 'wedream-youth-schools',
    index: '03.',
    label: 'WeDream Youth & Schools',
    headline: 'Holistic Youth Empowerment & Global Exposure',
    body: 'Preparing the next generation of leaders through dynamic co-curricular programs. We support Model United Nations (MUN) clubs, deliver interactive online training, and organize local and international educational excursions to historical landmarks, diplomatic hubs, and business centers.',
    metric: 'Model UN Support • Soft-Skills & Online Training • Educational & International Visits',
  },
];

export function CapabilitiesSection({
  activeServiceTrack,
  onSelectServiceTrack,
  onRequestConsultation,
}: CapabilitiesSectionProps) {
  const visibleTracks =
    activeServiceTrack === 'all'
      ? SERVICE_TRACKS
      : SERVICE_TRACKS.filter((track) => track.id === activeServiceTrack);

  const activeSingleTrack = visibleTracks.length === 1 ? visibleTracks[0] : null;

  return (
    <section id="services" className="scroll-mt-16 bg-[#F8F9FB] py-16 lg:py-24 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#6B1D2F] mb-2">
              {activeSingleTrack ? `Services · ${activeSingleTrack.label}` : 'Services'}
            </p>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#10254D] text-balance">
              {activeSingleTrack
                ? activeSingleTrack.headline
                : 'Advisory, HR governance, and corporate event management.'}
            </h2>
          </div>

          {activeSingleTrack && (
            <button
              type="button"
              onClick={() => onSelectServiceTrack('all')}
              className="text-sm font-medium text-[#10254D] hover:text-[#6B1D2F] border-b border-[#855A0E] self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
            >
              View All Services
            </button>
          )}
        </div>

        {/* Service Lines: HR & Consultancy, Event Management, and WeDream Youth & Schools */}
        <div
          className={`grid gap-6 ${
            visibleTracks.length === 1 ? 'grid-cols-1 max-w-3xl' : 'grid-cols-1 md:grid-cols-3'
          }`}
        >
          {visibleTracks.map((track) => {
            const isSelected = activeServiceTrack === track.id;
            return (
              <article
                key={track.id}
                id={track.id}
                onClick={() => onSelectServiceTrack(track.id)}
                className={`scroll-mt-24 rounded-lg border p-6 sm:p-8 flex flex-col justify-between transition-colors duration-150 cursor-pointer ${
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
                    className={`mt-3 text-sm sm:text-base leading-relaxed ${
                      isSelected ? 'text-slate-200' : 'text-slate-600'
                    }`}
                  >
                    {track.body}
                  </p>
                </div>

                <div
                  className={`mt-5 pt-4 border-t flex flex-wrap items-center justify-between gap-3 ${
                    isSelected ? 'border-white/15' : 'border-slate-200'
                  }`}
                >
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isSelected ? 'text-[#E2B75B]' : 'text-[#10254D]'
                    }`}
                  >
                    {track.metric}
                  </span>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRequestConsultation();
                    }}
                    className={`inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer ${
                      isSelected
                        ? 'text-white hover:text-[#E2B75B]'
                        : 'text-[#6B1D2F] hover:text-[#10254D]'
                    }`}
                  >
                    <span>Contact Us</span>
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
