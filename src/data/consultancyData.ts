export type PracticeCategory = 'all' | 'hiring' | 'optimization';

export interface PracticeArea {
  id: string;
  number: string;
  title: string;
  category: Exclude<PracticeCategory, 'all'>;
  categoryLabel: string;
  timeline: string;
  summary: string;
  outcomeMetric: string;
  deliverables: string[];
  image?: string;
  imageAlt?: string;
  featuredSpan?: boolean;
}

export type CaseSector = 'all' | 'financial' | 'technology' | 'industrial';

export interface CaseStudy {
  id: string;
  sector: Exclude<CaseSector, 'all'>;
  sectorLabel: string;
  clientDescriptor: string;
  mandateDuration: string;
  headline: string;
  primaryMetric: string;
  metricContext: string;
  beforeState: string;
  intervention: string;
  measuredOutcome: string;
  quote: string;
  executiveName: string;
  executiveRole: string;
  executiveCompany: string;
  image?: string;
  imageAlt?: string;
}

export interface PartnerProfile {
  id: string;
  name: string;
  role: string;
  office: string;
  focus: string;
  tenure: string;
  bio: string;
  image: string;
  imageAlt: string;
}

export interface DiagnosticSnapshot {
  headcount: number;
  attritionRate: number;
  seniorityLabel: string;
  openMandates: number;
  annualExposure: number;
  projectedSavings: number;
  daysSaved: number;
  recommendedProgram: string;
}

export interface HeroSlide {
  id: string;
  src: string;
  alt: string;
  title: string;
  subtitle: string;
  benchmark: string;
  cropClass?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'wedream-assessment-panel',
    src: '/assets/aistudio/photo_2026-12-06_20-04-28_61aaa406.jpg',
    alt: 'WeDream Consultancy interview panel evaluating a candidate in Addis Ababa',
    title: 'Retained executive search and internal talent architecture.',
    subtitle:
      'We partner with corporate boards and leadership teams in Addis Ababa to recruit pivotal roles while strengthening internal career paths, succession benches, and retention economics.',
    benchmark: '42-Day Median Placement',
    cropClass: 'scale-[1.15]',
  },
  {
    id: 'addis-ababa-skyline',
    src: '/assets/aistudio/photo_2026-12-06_19-13-42_9e48a072.jpg',
    alt: 'Modern corporate towers and financial district skyline in Addis Ababa',
    title: 'Competency-calibrated search for growing corporate enterprises.',
    subtitle:
      'Direct market mapping across vetted leadership and specialist networks in Ethiopia and East Africa, backed by structured assessment panels.',
    benchmark: '94.2% 24-Month Retention',
  },
  {
    id: 'collaborative-talent-hub',
    src: '/assets/aistudio/photo_2026-12-06_20-04-06_a12ed93a.jpg',
    alt: 'Corporate professional working in a modern Addis Ababa office overlooking the city',
    title: 'Internal mobility systems that retain top corporate talent.',
    subtitle:
      'Transparent skills taxonomies, successor bench audits, and internal rotation governance so high-performing professionals advance inside your organization.',
    benchmark: '+31% Internal Mobility Lift',
  },
  {
    id: 'executive-strategy-workshop',
    src: '/assets/aistudio/photo_2026-12-06_20-04-13_12082ba3.jpg',
    alt: 'Corporate leadership workshop and workforce strategy presentation in Addis Ababa',
    title: 'Workforce planning and executive capability workshops.',
    subtitle:
      'Span-of-control calibration, compensation benchmarking, and 180-day leadership onboarding aligned with board operating targets.',
    benchmark: '180+ Corporate Mandates',
  },
  {
    id: 'entoto-architectural-vision',
    src: '/assets/aistudio/photo_2026-12-06_19-57-48_1dede922.jpg',
    alt: 'Architectural bamboo skywalk pavilion overlooking Addis Ababa at Entoto',
    title: 'Architectural clarity for long-term leadership succession.',
    subtitle:
      'Designing resilient organizational structures built to sustain multi-year enterprise expansion across dynamic regional markets.',
    benchmark: '12-Month Guarantee',
  },
  {
    id: 'ethiopian-horizon',
    src: '/assets/aistudio/photo_2026-12-06_20-03-43_9c173292.jpg',
    alt: 'Scenic Ethiopian river valley and highland horizon',
    title: 'Connecting regional talent hubs with institutional leadership.',
    subtitle:
      'Supporting national and multinational employers across Ethiopia with compliant executive hiring, onboarding, and talent governance.',
    benchmark: 'East Africa Coverage',
  },
  {
    id: 'precision-vision',
    src: '/assets/aistudio/photo_2026-12-06_20-03-33_9f24a743.jpg',
    alt: 'Carmine bird in soaring flight against golden sunrise',
    title: 'Precision, speed, and enduring organizational alignment.',
    subtitle:
      'Every mandate is led directly by senior advisors from brief definition through day-180 integration—never delegated to junior sourcing desks.',
    benchmark: '100% Partner-Led',
  },
];

export const BENCHMARK_METRICS = [
  {
    value: '42 Days',
    label: 'Median executive search cycle',
    detail: 'From mandate brief to signed offer across VP and C-suite roles',
  },
  {
    value: '94.2%',
    label: '24-month cohort retention',
    detail: 'Verified across 340+ placed leaders and internal promotions',
  },
  {
    value: '+31%',
    label: 'Internal mobility lift',
    detail: 'Average shift in senior vacancies filled by internal talent within 12 months',
  },
  {
    value: '180+',
    label: 'Enterprise mandates delivered',
    detail: 'Across European and North American listed and PE-backed firms',
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'executive-search',
    number: '01.',
    title: 'Retained Executive & Critical Technical Search',
    category: 'hiring',
    categoryLabel: 'Executive Hiring',
    timeline: '6–8 Week Search Horizon',
    summary:
      'Targeted headhunting for C-suite officers, functional vice presidents, and principal technical directors where mis-hires carry multi-quarter operational cost.',
    outcomeMetric: '94.2% candidate retention at 24 months',
    deliverables: [
      'Competency-calibrated role scorecard aligned with 18-month board milestones',
      'Direct market mapping across 120–200 vetted passive candidates',
      'Structured behavioral and case-simulation assessment panels',
      '12-month placement guarantee with quarterly executive check-ins',
    ],
    image: '/src/assets/images/service_executive_search_1796243017288.jpg',
    imageAlt: 'Two senior corporate advisors reviewing candidate dossiers across a stone desk',
    featuredSpan: true,
  },
  {
    id: 'internal-mobility',
    number: '02.',
    title: 'Internal Mobility & Succession Architecture',
    category: 'optimization',
    categoryLabel: 'Internal Optimization',
    timeline: '10–14 Week Advisory Sprint',
    summary:
      'Build transparent career pathways, internal talent marketplaces, and readiness rubrics so high-performing specialists advance inside your enterprise instead of departing.',
    outcomeMetric: '31% reduction in external replacement spend',
    deliverables: [
      'Enterprise skills taxonomy and role-leveling matrix across departments',
      'Successor bench audit for top 40 leadership and technical-lead seats',
      'Internal rotation governance and manager sponsorship playbooks',
    ],
  },
  {
    id: 'org-design',
    number: '03.',
    title: 'Workforce Planning & Compensation Calibration',
    category: 'optimization',
    categoryLabel: 'Internal Optimization',
    timeline: '8–12 Week Diagnostic',
    summary:
      'Restructure reporting spans, incentive bands, and recruitment velocity targets to eliminate redundant layers and stabilize critical attrition.',
    outcomeMetric: '19% improvement in offer acceptance rate',
    deliverables: [
      'Span-of-control and organizational layer compression modeling',
      'Market-benchmarked compensation bands and equity retention triggers',
      'Headcount capacity model tied directly to quarterly revenue targets',
    ],
  },
  {
    id: 'leadership-integration',
    number: '04.',
    title: 'Leadership Assessment & 180-Day Integration',
    category: 'hiring',
    categoryLabel: 'Executive Hiring',
    timeline: 'Ongoing Cohort Support',
    summary:
      'De-risk pivotal leadership transitions and M&A talent retention through structured pre-offer diligence and guided first-two-quarters onboarding.',
    outcomeMetric: '38% faster time-to-full-productivity',
    deliverables: [
      'Pre-acquisition and post-merger executive team capability audits',
      '360-degree stakeholder alignment mapping at day 30, 90, and 180',
      'Executive coaching pairings for newly promoted internal directors',
    ],
    image: '/src/assets/images/service_talent_workshop_1796243017110.jpg',
    imageAlt: 'Corporate leadership strategy and succession planning workshop in a sunlit glass room',
    featuredSpan: true,
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'nordic-fintech',
    sector: 'financial',
    sectorLabel: 'Financial Services',
    clientDescriptor: 'European Payments Infrastructure · 2,400 Employees',
    mandateDuration: '9-Month Transformation',
    headline: 'Rebuilding engineering leadership and internal progression after Series D expansion',
    primaryMetric: '-38% Time-to-Fill',
    metricContext: 'Across 45 senior engineering and risk leadership mandates',
    beforeState:
      'Rapid post-funding expansion left 18 critical VP and Principal seats vacant for over 110 days while annual engineering attrition reached 21%.',
    intervention:
      'Deployed a combined retained search pod alongside an internal career-ladder overhaul, decoupling management progression from principal technical tracks.',
    measuredOutcome:
      'Filled all 45 priority roles within 9 months, raised internal promotion fill rate from 14% to 43%, and lowered voluntary attrition to 9.4%.',
    quote:
      'Before WeDream Consultancy stepped in, our recruiting pipeline and internal promotion criteria worked against each other. Within two quarters we cut open-role backlog by more than half while retaining our strongest principal architects.',
    executiveName: 'Henrik Lindholm',
    executiveRole: 'Chief People Officer',
    executiveCompany: 'KronoPay Group',
    image: '/src/assets/images/case_study_enterprise_1796243017818.jpg',
    imageAlt: 'Modern European corporate headquarters atrium with steel and glass architecture',
  },
  {
    id: 'enterprise-saas',
    sector: 'technology',
    sectorLabel: 'Enterprise Technology',
    clientDescriptor: 'B2B Cloud Security Platform · 1,150 Employees',
    mandateDuration: '6-Month Retained Mandate',
    headline: 'Executive cohort hiring and succession readiness ahead of public market filing',
    primaryMetric: '96% Retention',
    metricContext: 'Across 24 VP and General Manager placements at 24 months',
    beforeState:
      'Regional general managers were leaving within 14 months due to unclear decision rights and inconsistent executive onboarding.',
    intervention:
      'Conducted structural role calibration across North America and EMEA, followed by targeted search and 180-day stakeholder integration.',
    measuredOutcome:
      '23 of 24 placed leaders remain in-seat past 24 months, with 6 internal directors promoted into newly created regional VP roles.',
    quote:
      'Their diligence prevented two high-profile mis-hires during our pre-IPO buildout and gave our board clear visibility into internal succession coverage.',
    executiveName: 'Claire Beauregard',
    executiveRole: 'Chief Operating Officer',
    executiveCompany: 'Vektor Security Systems',
  },
  {
    id: 'precision-industrial',
    sector: 'industrial',
    sectorLabel: 'Industrial & Life Sciences',
    clientDescriptor: 'Global Medical Diagnostics Manufacturer · 4,800 Employees',
    mandateDuration: '12-Month Advisory Program',
    headline: 'Closing critical regulatory and plant-director gaps across six European facilities',
    primaryMetric: '+29% Internal Fill',
    metricContext: 'Senior operations and QA vacancies staffed from internal bench',
    beforeState:
      'Over-reliance on external headhunters for plant leadership inflated recruitment fees and created 6-month onboarding delays.',
    intervention:
      'Mapped competencies across 320 mid-level plant managers, established rotational readiness sprints, and ran targeted search for specialized regulatory VPs.',
    measuredOutcome:
      'Saved $1.9M in annualized agency and vacancy costs while cutting regulatory leadership time-to-fill from 98 days to 44 days.',
    quote:
      'Instead of treating recruitment as a standalone transaction, WeDream Consultancy connected our workforce planning directly to plant succession.',
    executiveName: 'Dr. Lukas Meyer',
    executiveRole: 'SVP Global Operations',
    executiveCompany: 'Helvetia Diagnostics AG',
  },
];

export const MANAGING_PARTNERS: PartnerProfile[] = [
  {
    id: 'claire-vanderbilt',
    name: 'Eleanor Vance',
    role: 'Managing Partner · Executive Search & Board Advisory',
    office: 'Addis Ababa · Arat Killo',
    focus: 'C-Suite Mandates · Financial & Technology Governance',
    tenure: '18 Years Advisory Experience',
    bio: 'Leads cross-border executive search and board succession mandates for FTSE 250 and late-stage technology enterprises across Europe and North America.',
    image: '/src/assets/images/partner_portrait_one_1796243017812.jpg',
    imageAlt: 'Portrait of Eleanor Vance, Managing Partner at WeDream Consultancy',
  },
  {
    id: 'marcus-alder',
    name: 'Julian Alder',
    role: 'Managing Partner · Internal Talent Architecture',
    office: 'Addis Ababa · Arat Killo',
    focus: 'Workforce Economics · Internal Mobility Systems',
    tenure: '16 Years Organizational Consulting',
    bio: 'Advises chief people officers and boards on organizational design, compensation architecture, and retention economics during high-growth and post-merger integration.',
    image: '/src/assets/images/partner_portrait_two_1796243017863.jpg',
    imageAlt: 'Portrait of Julian Alder, Managing Partner at WeDream Consultancy',
  },
];
