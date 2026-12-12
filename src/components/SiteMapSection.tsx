import { ArrowUpRight } from 'lucide-react';
import { NavView } from '../types/navigation';

interface SiteMapSectionProps {
  onNavigate: (view: NavView, submenuId?: string | null) => void;
}

const SITE_MAP_GROUPS: {
  title: string;
  items: { label: string; description: string; view: NavView; submenuId?: string }[];
}[] = [
  {
    title: 'Company',
    items: [
      {
        label: 'Home',
        description: 'Executive overview and firm highlights',
        view: 'home',
      },
      {
        label: 'About Us',
        description: 'Firm profile, Mission, Vision, and Goals',
        view: 'about-us',
      },
      {
        label: 'Volunteering & Internships',
        description: 'Connecting emerging talent with impactful organizations',
        view: 'volunteering-internships',
      },
      {
        label: 'Apply Now',
        description: 'Submit an internship or volunteering placement application',
        view: 'volunteering-internships',
        submenuId: 'apply-now',
      },
      {
        label: 'Looking for Employer',
        description: 'Connect with vetted employers and submit your candidate profile',
        view: 'looking-for-employer',
      },
      {
        label: 'Sign Up',
        description: 'Create your WeDream Consultancy profile',
        view: 'sign-up',
      },
    ],
  },
  {
    title: 'Services',
    items: [
      {
        label: 'All Services',
        description: 'Complete overview of advisory service lines',
        view: 'services',
      },
      {
        label: 'HR & Consultancy',
        description: 'End-to-end talent acquisition and HR solutions',
        view: 'services',
        submenuId: 'hr-consultancy',
      },
      {
        label: 'Event Management',
        description: 'High-standard local & international conferences and forums',
        view: 'services',
        submenuId: 'event-management',
      },
      {
        label: 'WeDream Youth & Schools',
        description: 'Holistic youth empowerment, MUN clubs, and global exposure',
        view: 'services',
        submenuId: 'wedream-youth-schools',
      },
    ],
  },
  {
    title: 'News & Events',
    items: [
      {
        label: 'Current Affairs',
        description: 'Labor market and corporate governance outlook',
        view: 'news-events',
        submenuId: 'current-affairs',
      },
      {
        label: 'Business Relations',
        description: 'Institutional partnerships and stakeholder dialogues',
        view: 'news-events',
        submenuId: 'business-relations',
      },
      {
        label: 'Conference',
        description: 'Annual corporate leadership and HR conferences',
        view: 'news-events',
        submenuId: 'conference',
      },
      {
        label: 'Training',
        description: 'Executive workshops and assessment clinics',
        view: 'news-events',
        submenuId: 'training',
      },
    ],
  },
  {
    title: 'Contact Us',
    items: [
      {
        label: 'Contact Us',
        description: 'Addis Ababa · Arat Killo office & inquiry form',
        view: 'contact-us',
        submenuId: 'contact-us',
      },
      {
        label: 'Site Map',
        description: 'Complete index of all website sections',
        view: 'site-map',
        submenuId: 'site-map',
      },
    ],
  },
];

export function SiteMapSection({ onNavigate }: SiteMapSectionProps) {
  return (
    <section
      id="site-map-page"
      className="bg-[#F8F9FB] py-16 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-[#6B1D2F] mb-2">Site Map</p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#10254D] text-balance">
            WeDream Consultancy Directory
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Select any section or sub-section below to open its dedicated view.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SITE_MAP_GROUPS.map((group) => (
            <div
              key={group.title}
              className="bg-white border border-slate-200 rounded-lg p-6 space-y-4"
            >
              <h2 className="text-base font-semibold text-[#10254D] pb-3 border-b border-slate-200">
                {group.title}
              </h2>
              <ul className="space-y-3">
                {group.items.map((item) => (
                  <li key={`${group.title}-${item.label}`}>
                    <button
                      type="button"
                      onClick={() => onNavigate(item.view, item.submenuId ?? null)}
                      className="w-full text-left group flex items-start justify-between gap-2 rounded-md p-2 -mx-2 hover:bg-[#F8F9FB] transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="text-sm font-medium text-[#10254D] group-hover:text-[#6B1D2F] transition-colors">
                          {item.label}
                        </div>
                        <div className="text-xs text-slate-500 mt-0.5">{item.description}</div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#855A0E] shrink-0 mt-0.5 opacity-75 group-hover:opacity-100" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
