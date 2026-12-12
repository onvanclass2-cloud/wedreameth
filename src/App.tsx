import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LeadershipAndBookingSection } from './components/LeadershipAndBookingSection';
import { LookingForEmployerSection } from './components/LookingForEmployerSection';
import { Navbar } from './components/Navbar';
import { NewsAndEventsSection, NewsFilterTab } from './components/NewsAndEventsSection';
import { SignUpSection } from './components/SignUpSection';
import { SiteMapSection } from './components/SiteMapSection';
import { VolunteeringAndInternshipsSection } from './components/VolunteeringAndInternshipsSection';
import { PRACTICE_AREAS } from './data/consultancyData';
import {
  NavView,
  NewsEventSubmenu,
  ServiceTrack,
  VolunteeringSubmenu,
} from './types/navigation';

export default function App() {
  const [activeView, setActiveView] = useState<NavView>('home');
  const [activeSubmenuId, setActiveSubmenuId] = useState<string | null>(null);
  const [selectedPracticeId] = useState<string>(PRACTICE_AREAS[0].id);
  const [activeServiceTrack, setActiveServiceTrack] = useState<ServiceTrack | 'all'>('all');
  const [activeNewsCategory, setActiveNewsCategory] = useState<NewsFilterTab>('all');
  const [activeVolunteeringSubmenu, setActiveVolunteeringSubmenu] =
    useState<VolunteeringSubmenu | null>(null);

  const handleNavigate = (view: NavView, submenuId: string | null = null) => {
    setActiveView(view);
    setActiveSubmenuId(submenuId);

    if (view === 'services') {
      setActiveServiceTrack((submenuId as ServiceTrack | null) ?? 'all');
    } else if (view === 'news-events') {
      setActiveNewsCategory((submenuId as NewsEventSubmenu | null) ?? 'all');
    } else if (view === 'volunteering-internships') {
      setActiveVolunteeringSubmenu((submenuId as VolunteeringSubmenu | null) ?? null);
    }

    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectServiceTrack = (track: ServiceTrack | 'all') => {
    setActiveServiceTrack(track);
    setActiveSubmenuId(track === 'all' ? null : track);
  };

  const handleSelectNewsCategory = (category: NewsFilterTab) => {
    setActiveNewsCategory(category);
    setActiveSubmenuId(category === 'all' ? null : category);
  };

  const handleSelectVolunteeringSubmenu = (submenu: VolunteeringSubmenu | null) => {
    setActiveVolunteeringSubmenu(submenu);
    setActiveSubmenuId(submenu);
  };

  const openContactConsultation = () => {
    handleNavigate('contact-us', 'contact-us');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        activeView={activeView}
        activeSubmenuId={activeSubmenuId}
        onNavigate={handleNavigate}
      />
      <main className="flex-1">
        {activeView === 'home' && (
          <HeroSection
            onScheduleClick={openContactConsultation}
            onExploreServices={() => handleNavigate('services', null)}
          />
        )}

        {activeView === 'about-us' && (
          <AboutSection onBookConsultation={openContactConsultation} />
        )}

        {activeView === 'services' && (
          <CapabilitiesSection
            activeServiceTrack={activeServiceTrack}
            onSelectServiceTrack={handleSelectServiceTrack}
            onRequestConsultation={openContactConsultation}
          />
        )}

        {activeView === 'news-events' && (
          <NewsAndEventsSection
            activeCategory={activeNewsCategory}
            onSelectCategory={handleSelectNewsCategory}
            onRequestConsultation={openContactConsultation}
          />
        )}

        {activeView === 'volunteering-internships' && (
          <VolunteeringAndInternshipsSection
            activeSubmenu={activeVolunteeringSubmenu}
            onSelectSubmenu={handleSelectVolunteeringSubmenu}
          />
        )}

        {activeView === 'looking-for-employer' && <LookingForEmployerSection />}

        {activeView === 'sign-up' && <SignUpSection />}

        {activeView === 'contact-us' && (
          <LeadershipAndBookingSection
            selectedPracticeId={selectedPracticeId}
            attachedDiagnostic={null}
            onClearDiagnostic={() => {}}
          />
        )}

        {activeView === 'site-map' && <SiteMapSection onNavigate={handleNavigate} />}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
