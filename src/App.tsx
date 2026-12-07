import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { CoreValuesSection } from './components/CoreValuesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LeadershipAndBookingSection } from './components/LeadershipAndBookingSection';
import { CoreValuePillar, Navbar, NewsEventSubmenu, ServiceTrack } from './components/Navbar';
import { NewsAndEventsSection, NewsFilterTab } from './components/NewsAndEventsSection';
import { TalentDiagnosticSection } from './components/TalentDiagnosticSection';
import { DiagnosticSnapshot, PRACTICE_AREAS, PracticeArea } from './data/consultancyData';

export default function App() {
  const [selectedPracticeId, setSelectedPracticeId] = useState<string>(PRACTICE_AREAS[0].id);
  const [attachedDiagnostic, setAttachedDiagnostic] = useState<DiagnosticSnapshot | null>(null);
  const [activeCorePillar, setActiveCorePillar] = useState<CoreValuePillar>('mission');
  const [activeServiceTrack, setActiveServiceTrack] = useState<ServiceTrack>(
    'human-resource-consultancy'
  );
  const [activeNewsCategory, setActiveNewsCategory] = useState<NewsFilterTab>('all');

  const scrollToConsultation = () => {
    const target = document.getElementById('consultation');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectPracticeForBooking = (practice: PracticeArea) => {
    setSelectedPracticeId(practice.id);
    scrollToConsultation();
  };

  const handleAttachDiagnostic = (snapshot: DiagnosticSnapshot) => {
    setAttachedDiagnostic(snapshot);
    scrollToConsultation();
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Navbar
        onBookConsultation={scrollToConsultation}
        onSelectCorePillar={setActiveCorePillar}
        onSelectServiceTrack={setActiveServiceTrack}
        onSelectNewsCategory={(cat: NewsEventSubmenu) => setActiveNewsCategory(cat)}
      />
      <main className="flex-1">
        <HeroSection onScheduleClick={scrollToConsultation} />
        <AboutSection onBookConsultation={scrollToConsultation} />
        <CoreValuesSection
          activePillar={activeCorePillar}
          onSelectPillar={setActiveCorePillar}
        />
        <CapabilitiesSection
          selectedPracticeId={selectedPracticeId}
          onSelectPracticeForBooking={handleSelectPracticeForBooking}
          activeServiceTrack={activeServiceTrack}
          onSelectServiceTrack={setActiveServiceTrack}
        />
        <TalentDiagnosticSection onAttachDiagnostic={handleAttachDiagnostic} />
        <CaseStudiesSection />
        <LeadershipAndBookingSection
          selectedPracticeId={selectedPracticeId}
          attachedDiagnostic={attachedDiagnostic}
          onClearDiagnostic={() => setAttachedDiagnostic(null)}
        />
        <NewsAndEventsSection
          activeCategory={activeNewsCategory}
          onSelectCategory={setActiveNewsCategory}
          onRequestConsultation={scrollToConsultation}
        />
      </main>
      <Footer onSelectNewsCategory={(cat: NewsEventSubmenu) => setActiveNewsCategory(cat)} />
    </div>
  );
}
