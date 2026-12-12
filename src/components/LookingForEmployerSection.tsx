import { ReactNode } from 'react';

interface EmployerCompany {
  id: string;
  name: string;
  logo: ReactNode;
}

const EMPLOYER_COMPANIES: EmployerCompany[] = [
  {
    id: 'addis-financial-group',
    name: 'Addis Financial Group',
    logo: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#10254D" />
        <path d="M13 33L24 13L35 33H29.5L24 22.5L18.5 33H13Z" fill="#E2B75B" />
        <rect x="19" y="29" width="10" height="3.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'abyssinia-capital',
    name: 'Abyssinia Capital Bank',
    logo: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#5B1626" />
        <circle cx="24" cy="24" r="11" fill="none" stroke="#E2B75B" strokeWidth="3" />
        <path d="M24 13V35M13 24H35" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'entoto-tech',
    name: 'Entoto Tech Solutions',
    logo: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#10254D" />
        <path d="M14 16H34V21H19.5V23.5H31V28H19.5V30.5H34V35H14V16Z" fill="#FFFFFF" />
        <circle cx="34" cy="14" r="3" fill="#E2B75B" />
      </svg>
    ),
  },
  {
    id: 'rift-valley-logistics',
    name: 'Rift Valley Logistics',
    logo: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#10254D" />
        <path d="M12 31L20 17L27 25L36 15" fill="none" stroke="#E2B75B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 35H36" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'nile-agro-industries',
    name: 'Nile Agro-Industries PLC',
    logo: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#5B1626" />
        <path d="M14 32C14 22 21 15 34 15C34 26 27 33 14 32Z" fill="#E2B75B" />
        <path d="M14 32L28 20" stroke="#10254D" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'horn-development-partners',
    name: 'Horn Development Partners',
    logo: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#10254D" />
        <rect x="13" y="14" width="6" height="20" rx="2" fill="#FFFFFF" />
        <rect x="29" y="14" width="6" height="20" rx="2" fill="#FFFFFF" />
        <rect x="19" y="21.5" width="10" height="5" fill="#E2B75B" />
      </svg>
    ),
  },
  {
    id: 'selam-healthcare',
    name: 'Selam Healthcare Group',
    logo: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#5B1626" />
        <rect x="21" y="13" width="6" height="22" rx="1.5" fill="#FFFFFF" />
        <rect x="13" y="21" width="22" height="6" rx="1.5" fill="#E2B75B" />
      </svg>
    ),
  },
  {
    id: 'sheba-manufacturing',
    name: 'Sheba Manufacturing PLC',
    logo: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#10254D" />
        <polygon points="24,11 36,18 36,30 24,37 12,30 12,18" fill="none" stroke="#E2B75B" strokeWidth="3" />
        <circle cx="24" cy="24" r="5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'meridian-hospitality',
    name: 'Meridian Hospitality Group',
    logo: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#5B1626" />
        <path d="M13 33V16L24 26L35 16V33" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="24" cy="14" r="2.5" fill="#E2B75B" />
      </svg>
    ),
  },
  {
    id: 'blue-nile-engineering',
    name: 'Blue Nile Engineering',
    logo: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#10254D" />
        <path d="M13 28C16.5 23 20.5 23 24 28C27.5 33 31.5 33 35 28" fill="none" stroke="#E2B75B" strokeWidth="3" strokeLinecap="round" />
        <path d="M13 20C16.5 15 20.5 15 24 20C27.5 25 31.5 25 35 20" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'zema-digital',
    name: 'Zema Digital Systems',
    logo: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#10254D" />
        <path d="M15 16H33L16 32H34" fill="none" stroke="#E2B75B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="33" cy="16" r="2.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: 'ahadu-microfinance',
    name: 'Ahadu Microfinance Institution',
    logo: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#5B1626" />
        <path d="M15 33L24 14L33 33" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18.5 26H29.5" stroke="#E2B75B" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function LookingForEmployerSection() {
  return (
    <section
      id="looking-for-employer"
      className="scroll-mt-16 bg-[#F8F9FB] py-16 lg:py-24 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div>
          <p className="text-sm font-medium text-[#6B1D2F] mb-2">Looking for Employer</p>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight text-[#10254D] text-balance">
            Partner Employers
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {EMPLOYER_COMPANIES.map((company) => (
            <div
              key={company.id}
              className="bg-white border border-slate-200 hover:border-[#6B1D2F] rounded-lg p-6 flex items-center gap-4 transition-colors duration-150"
            >
              <div className="shrink-0">{company.logo}</div>
              <div className="text-sm sm:text-base font-semibold text-[#10254D] leading-snug">
                {company.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
